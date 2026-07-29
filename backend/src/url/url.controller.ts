import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  Post,
  Put,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import { Throttle } from '@nestjs/throttler';
import type { Request, Response } from 'express';

import { UrlService } from './url.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { ShortenUrlDto } from './dto/shorten-url.dto';
import { UpdateUrlDto } from './dto/update-url.dto';
import { throttlerConfig } from '../config/throttler.config';

@Controller('url')
export class UrlController {
  constructor(private readonly urlService: UrlService) {}

  /**
   * POST /url/shorten — authenticated, user tier
   */
  @UseGuards(JwtAuthGuard)
  @Post('shorten')
  async shorten(@Body() dto: ShortenUrlDto, @Req() req: Request) {
    return await this.urlService.shortenUrl(
      dto.url,
      (req.user as { userId: string }).userId,
      dto.customAlias,
    );
  }

  /**
   * POST /url/shorten/public — public tier
   */
  @Post('shorten/public')
  @Throttle({
    public: {
      ttl: throttlerConfig.public.ttl,
      limit: throttlerConfig.public.limit,
    },
  })
  async shortenPublic(@Body() dto: ShortenUrlDto, @Req() req: Request) {
    const anonId = req.headers['x-anon-id'] as string;
    if (!anonId) {
      throw new NotFoundException('Anonymous tracking ID missing');
    }

    return await this.urlService.shortenPublic(dto.url, anonId);
  }

  /**
   * GET /url/my — authenticated, user tier
   */
  @UseGuards(JwtAuthGuard)
  @Get('my')
  async getMyUrls(@Req() req: Request) {
    return await this.urlService.getMyUrls(
      (req.user as { userId: string }).userId,
    );
  }

  /**
   * DELETE /url/:id — authenticated, user tier
   */
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async deleteUrl(@Param('id') id: string, @Req() req: Request) {
    return await this.urlService.deleteUrl(
      id,
      (req.user as { userId: string }).userId,
    );
  }

  /**
   * PUT /url/:id — authenticated, user tier
   */
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async updateUrl(
    @Param('id') id: string,
    @Body() body: UpdateUrlDto,
    @Req() req: Request,
  ) {
    return await this.urlService.updateUrl(
      id,
      (req.user as { userId: string }).userId,
      body.url,
    );
  }

  /**
   * GET /url/:shortCode — public redirect endpoint.
   * Uses the 'public' throttler tier (moderate limit).
   * Threshold values come from throttlerConfig (env vars).
   */
  @Get(':shortCode')
  @Throttle({
    public: {
      ttl: throttlerConfig.public.ttl,
      limit: throttlerConfig.public.limit,
    },
  })
  async redirect(@Param('shortCode') shortCode: string, @Res() res: Response) {
    const originalUrl = await this.urlService.getOriginalUrl(shortCode);

    if (!originalUrl) {
      const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:3000';
      return res.redirect(`${frontendUrl}/not-found`);
    }

    return res.redirect(originalUrl);
  }
}
