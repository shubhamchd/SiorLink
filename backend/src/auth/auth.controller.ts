import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { Request } from 'express';

import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from './jwt-auth.guard';
import { throttlerConfig } from '../config/throttler.config';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  /**
   * POST /auth/register
   * Auth tier: stricter rate limit.
   * Values come from env vars via throttlerConfig — no hardcoded numbers.
   */
  @Post('register')
  @Throttle({
    auth: { ttl: throttlerConfig.auth.ttl, limit: throttlerConfig.auth.limit },
  })
  register(@Body() dto: RegisterDto) {
    return this.authService.register(dto);
  }

  /**
   * POST /auth/login
   * Auth tier: same strict rate limit + additional per-account in-memory tracking
   * handled inside AuthService to guard against rotating-proxy attacks.
   */
  @Post('login')
  @Throttle({
    auth: { ttl: throttlerConfig.auth.ttl, limit: throttlerConfig.auth.limit },
  })
  login(@Body() dto: LoginDto) {
    return this.authService.login(dto);
  }

  /**
   * GET /auth/profile
   * Authenticated only — falls through to the 'user' default tier.
   */
  @UseGuards(JwtAuthGuard)
  @Get('profile')
  getProfile(@Req() req: Request) {
    return req.user;
  }
}
