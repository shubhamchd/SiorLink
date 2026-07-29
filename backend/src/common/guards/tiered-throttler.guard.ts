import { ExecutionContext, Injectable, Logger } from '@nestjs/common';
import {
  ThrottlerGuard,
  ThrottlerLimitDetail,
  ThrottlerRequest,
} from '@nestjs/throttler';

/**
 * Tiered throttler guard.
 *
 * Routes decorated with `@Throttle({ auth: ... })` use the auth tier (strictest).
 * Routes decorated with `@Throttle({ public: ... })` use the public tier (moderate).
 * All other routes fall back to the 'user' tier from ThrottlerModule config.
 *
 * On a rate-limit hit this guard:
 *   1. Logs the violation (IP, route, tier) for server-side monitoring
 *   2. Sets a `Retry-After` header based on the tier's TTL
 *   3. Lets ThrottlerGuard throw the standard 429 TooManyRequestsException
 */
@Injectable()
export class TieredThrottlerGuard extends ThrottlerGuard {
  private readonly logger = new Logger(TieredThrottlerGuard.name);

  /**
   * Override `throwThrottlingException` to:
   * - Add a `Retry-After` response header
   * - Log the violation with IP, route, and limit context
   *
   * Signature matches @nestjs/throttler v6:
   * throwThrottlingException(context: ExecutionContext, throttlerDetail: ThrottlerLimitDetail)
   */
  protected override async throwThrottlingException(
    context: ExecutionContext,
    throttlerLimitDetail: ThrottlerLimitDetail,
  ): Promise<void> {
    const req = context.switchToHttp().getRequest<{
      ip: string;
      method: string;
      url: string;
      user?: { id: string };
    }>();
    const res = context
      .switchToHttp()
      .getResponse<{ setHeader(k: string, v: string): void }>();

    const retryAfterSec = Math.ceil(throttlerLimitDetail.timeToExpire ?? 60);
    res.setHeader('Retry-After', String(retryAfterSec));

    this.logger.warn({
      message: 'Rate limit exceeded',
      ip: req.ip,
      user: req.user?.id,
      method: req.method,
      url: req.url,
      limit: throttlerLimitDetail.limit,
      totalHits: throttlerLimitDetail.totalHits,
      retryAfterSec,
    });

    return super.throwThrottlingException(context, throttlerLimitDetail);
  }

  /**
   * Ensure that only the appropriate tier runs for a given route.
   * If a route explicitly defines a tier via `@Throttle({ tierName: ... })`,
   * ONLY that tier runs.
   * If no decorator is present, ONLY the 'user' tier runs.
   * This prevents multiple throttlers from running simultaneously on the same route.
   */
  protected override async handleRequest(
    requestProps: ThrottlerRequest,
  ): Promise<boolean> {
    const { context, throttler } = requestProps;

    const routeOrClassLimit = this.reflector.getAllAndOverride<
      Record<string, unknown>
    >('THROTTLER:LIMIT', [context.getHandler(), context.getClass()]);

    if (routeOrClassLimit) {
      // If decorated, skip this throttler if its name isn't explicitly listed in the decorator
      const name = throttler.name;
      if (!name || !routeOrClassLimit[name]) {
        return true;
      }
    } else {
      // If not decorated, skip unless it is the 'user' tier
      if (throttler.name !== 'user') {
        return true;
      }
    }

    return super.handleRequest(requestProps);
  }

  /**
   * Override `getTracker` to scope rate limiting to the authenticated user's ID
   * if they are logged in. This prevents users sharing an IP (NAT, corporate network)
   * from impacting each other. Public routes fall back to IP.
   */
  protected override getTracker(req: {
    user?: { userId?: string };
    ip: string;
  }): Promise<string> {
    if (req.user && typeof req.user.userId === 'string') {
      return Promise.resolve(req.user.userId);
    }
    return Promise.resolve(req.ip);
  }
}
