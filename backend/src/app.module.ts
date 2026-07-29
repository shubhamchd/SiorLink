import { Module } from '@nestjs/common';
import { APP_GUARD } from '@nestjs/core';
import { ThrottlerModule } from '@nestjs/throttler';

import { AppController } from './app.controller';
import { AppService } from './app.service';

import { UrlModule } from './url/url.module';
import { AuthModule } from './auth/auth.module';
import { UserModule } from './user/user.module';

import { PrismaService } from './prisma/prisma.service';
import { TieredThrottlerGuard } from './common/guards/tiered-throttler.guard';
import { throttlerConfig } from './config/throttler.config';

@Module({
  imports: [
    /**
     * Three named throttler tiers — all thresholds come from throttlerConfig
     * which reads them from environment variables. No hardcoded numbers here.
     *
     * auth   → strictest; applied to POST /auth/login and POST /auth/register
     * public → moderate;  applied to GET  /url/:shortCode (redirect)
     * user   → default;   applied to all other authenticated actions
     */
    ThrottlerModule.forRoot([
      {
        name: 'auth',
        ttl: throttlerConfig.auth.ttl,
        limit: throttlerConfig.auth.limit,
      },
      {
        name: 'public',
        ttl: throttlerConfig.public.ttl,
        limit: throttlerConfig.public.limit,
      },
      {
        name: 'user',
        ttl: throttlerConfig.user.ttl,
        limit: throttlerConfig.user.limit,
      },
    ]),

    UrlModule,
    AuthModule,
    UserModule,
  ],

  controllers: [AppController],

  providers: [
    AppService,
    PrismaService,

    {
      provide: APP_GUARD,
      useClass: TieredThrottlerGuard,
    },
  ],
})
export class AppModule {}
