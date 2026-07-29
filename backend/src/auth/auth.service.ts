import {
  BadRequestException,
  HttpException,
  HttpStatus,
  Injectable,
  Logger,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { throttlerConfig } from '../config/throttler.config';

/**
 * Per-account in-memory state for failed login tracking.
 * This is intentionally lightweight: it lives in process memory,
 * resets on server restart, and is designed as a secondary defence
 * against credential-stuffing attacks that rotate IPs.
 *
 * For multi-process / multi-instance deployments, replace with a
 * Redis-backed counter (see flagged item in B1 report).
 */
interface AccountAttemptRecord {
  /** Count of consecutive failed attempts */
  failures: number;
  /** Timestamp of the first failure in the current window (ms) */
  windowStart: number;
  /** If set, the account is in backoff until this timestamp (ms) */
  blockedUntil?: number;
}

@Injectable()
export class AuthService {
  private readonly logger = new Logger(AuthService.name);

  /**
   * In-memory store: normalized email → attempt record.
   * Periodically swept to avoid unbounded growth (see sweepInterval).
   */
  private readonly accountAttempts = new Map<string, AccountAttemptRecord>();

  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
  ) {
    // Sweep stale entries every 10 minutes
    setInterval(() => this.sweepStaleLockouts(), 10 * 60_000).unref();
  }

  // ─── Per-account rate limiting ────────────────────────────────────────────

  /**
   * Called before checking the password.
   * Throws TooManyRequestsException with a Retry-After value if the account
   * is in an exponential backoff window.
   */
  private checkAccountRateLimit(email: string): void {
    const key = email.toLowerCase();
    const now = Date.now();
    const cfg = throttlerConfig.account;
    const record = this.accountAttempts.get(key);

    if (!record) return;

    // If in a backoff window, reject immediately
    if (record.blockedUntil && now < record.blockedUntil) {
      const retryAfterSec = Math.ceil((record.blockedUntil - now) / 1_000);
      this.logger.warn({
        message: 'Account temporarily blocked (per-account backoff)',
        email: key,
        retryAfterSec,
      });
      throw new HttpException(
        `Too many failed login attempts. Try again in ${retryAfterSec} seconds.`,
        HttpStatus.TOO_MANY_REQUESTS,
      );
    }

    // If the window has expired, reset
    if (now - record.windowStart > cfg.windowMs) {
      this.accountAttempts.delete(key);
    }
  }

  /**
   * Called after a verified failed login attempt.
   * Increments failure count and sets exponential backoff when threshold is hit.
   *
   * Backoff schedule (doubles each threshold breach, capped at 30 min):
   *   ≥ maxFailures:     30 s
   *   ≥ maxFailures×2:   60 s
   *   ≥ maxFailures×4:   120 s  … capped at 1800 s (30 min)
   */
  private recordFailedAttempt(email: string): void {
    const key = email.toLowerCase();
    const now = Date.now();
    const cfg = throttlerConfig.account;
    const existing = this.accountAttempts.get(key);

    if (!existing || now - existing.windowStart > cfg.windowMs) {
      this.accountAttempts.set(key, { failures: 1, windowStart: now });
      return;
    }

    existing.failures += 1;

    // Exponential backoff: every cfg.maxFailures failures, double the lockout
    if (existing.failures >= cfg.maxFailures) {
      const tier = Math.floor(existing.failures / cfg.maxFailures);
      const backoffMs = Math.min(30_000 * Math.pow(2, tier - 1), 1_800_000);
      existing.blockedUntil = now + backoffMs;

      this.logger.warn({
        message: 'Account entering backoff window',
        email: key,
        failures: existing.failures,
        backoffSeconds: backoffMs / 1_000,
      });
    }
  }

  /**
   * Called after a successful login — clears the failure record.
   */
  private clearFailedAttempts(email: string): void {
    this.accountAttempts.delete(email.toLowerCase());
  }

  /**
   * Remove expired records to prevent unbounded Map growth.
   */
  private sweepStaleLockouts(): void {
    const now = Date.now();
    const cfg = throttlerConfig.account;
    for (const [key, record] of this.accountAttempts) {
      const expired =
        (!record.blockedUntil || now >= record.blockedUntil) &&
        now - record.windowStart > cfg.windowMs;
      if (expired) this.accountAttempts.delete(key);
    }
  }

  // ─── Auth methods ─────────────────────────────────────────────────────────

  async register(dto: RegisterDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new BadRequestException('Email already registered');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        name: dto.name,
        email: dto.email,
        password: hashedPassword,
      },
    });

    return {
      message: 'User created successfully',
      id: user.id,
      email: user.email,
    };
  }

  async login(dto: LoginDto) {
    // 1. Check per-account rate limit (throws 429 if blocked)
    this.checkAccountRateLimit(dto.email);

    // 2. Look up user — intentionally vague error to prevent user enumeration
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (!user) {
      // Still record a failure against the provided email to prevent
      // enumeration-assisted brute-force
      this.recordFailedAttempt(dto.email);
      throw new UnauthorizedException('Invalid email or password');
    }

    // 3. Verify password
    const isPasswordValid = await bcrypt.compare(dto.password, user.password);

    if (!isPasswordValid) {
      this.recordFailedAttempt(dto.email);
      throw new UnauthorizedException('Invalid email or password');
    }

    // 4. Success — clear failure counter
    this.clearFailedAttempts(dto.email);

    const payload = {
      sub: user.id,
      name: user.name,
      email: user.email,
    };

    const token = await this.jwtService.signAsync(payload);

    return {
      message: 'Login successful',
      access_token: token,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
      },
    };
  }
}
