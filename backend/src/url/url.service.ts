import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import * as QRCode from 'qrcode';
import { join } from 'path';
import * as fs from 'fs';

@Injectable()
export class UrlService {
  private anonUsage = new Map<string, number>();
  private readonly baseUrl: string;

  constructor(private prisma: PrismaService) {
    this.baseUrl = (process.env.BASE_URL || 'http://localhost:5000').replace(
      /\/$/,
      '',
    );
  }

  private generateShortCode(length = 6): string {
    const chars =
      'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

    let result = '';

    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    return result;
  }

  async shortenUrl(url: string, userId: string, customAlias?: string) {
    let shortCode = customAlias || this.generateShortCode();

    const existing = await this.prisma.url.findFirst({
      where: {
        OR: [{ shortCode }, { customAlias: shortCode }],
      },
    });

    if (existing) {
      throw new BadRequestException('Custom alias already exists');
    }

    while (!customAlias) {
      const duplicate = await this.prisma.url.findUnique({
        where: {
          shortCode,
        },
      });

      if (!duplicate) break;

      shortCode = this.generateShortCode();
    }

    const newUrl = await this.prisma.url.create({
      data: {
        originalUrl: url,
        shortCode,
        customAlias,
        userId,
      },
    });

    const alias = newUrl.customAlias ?? newUrl.shortCode;

    const shortUrl = `${this.baseUrl}/url/${alias}`;

    // Create folder if it doesn't exist
    const qrFolder = join(process.cwd(), 'public', 'qrcodes');

    if (!fs.existsSync(qrFolder)) {
      fs.mkdirSync(qrFolder, { recursive: true });
    }

    // Save QR code as PNG
    const qrFilePath = join(qrFolder, `${alias}.png`);

    await QRCode.toFile(qrFilePath, shortUrl);

    return {
      originalUrl: newUrl.originalUrl,
      shortCode: newUrl.shortCode,
      customAlias: newUrl.customAlias,
      shortUrl,
      qrCode: `${this.baseUrl}/qrcodes/${alias}.png`,
    };
  }

  async shortenPublic(url: string, anonId: string) {
    const count = this.anonUsage.get(anonId) || 0;

    if (count >= 2) {
      throw new ForbiddenException(
        "You've used your 2 free links — sign up to create more",
      );
    }

    let shortCode = this.generateShortCode();
    while (true) {
      const duplicate = await this.prisma.url.findUnique({
        where: { shortCode },
      });
      if (!duplicate) break;
      shortCode = this.generateShortCode();
    }

    const newUrl = await this.prisma.url.create({
      data: {
        originalUrl: url,
        shortCode,
        // No customAlias for public links
        // userId is omitted (null)
      },
    });

    const shortUrl = `${this.baseUrl}/url/${newUrl.shortCode}`;

    this.anonUsage.set(anonId, count + 1);

    return {
      originalUrl: newUrl.originalUrl,
      shortCode: newUrl.shortCode,
      shortUrl,
    };
  }

  async getMyUrls(userId: string) {
    return await this.prisma.url.findMany({
      where: {
        userId,
      },
      orderBy: {
        createdAt: 'desc',
      },
      select: {
        id: true,
        originalUrl: true,
        shortCode: true,
        customAlias: true,
        createdAt: true,
        clicks: true,
        lastVisited: true,
      },
    });
  }

  async deleteUrl(id: string, userId: string) {
    const url = await this.prisma.url.findUnique({
      where: {
        id,
      },
    });

    if (!url) {
      throw new NotFoundException('URL not found');
    }

    if (url.userId !== userId) {
      throw new ForbiddenException('You cannot delete this URL');
    }

    await this.prisma.url.delete({
      where: {
        id,
      },
    });

    return {
      message: 'URL deleted successfully',
    };
  }

  async updateUrl(id: string, userId: string, originalUrl: string) {
    const url = await this.prisma.url.findFirst({
      where: {
        id,
        userId,
      },
    });

    if (!url) {
      throw new NotFoundException('URL not found');
    }

    const updatedUrl = await this.prisma.url.update({
      where: {
        id,
      },
      data: {
        originalUrl,
      },
    });

    return {
      message: 'URL updated successfully',
      url: updatedUrl,
    };
  }

  async getOriginalUrl(shortCode: string) {
    const url = await this.prisma.url.findFirst({
      where: {
        OR: [{ shortCode }, { customAlias: shortCode }],
      },
    });

    if (!url) {
      return null;
    }

    await this.prisma.url.update({
      where: {
        id: url.id,
      },
      data: {
        clicks: {
          increment: 1,
        },
        lastVisited: new Date(),
      },
    });

    return url.originalUrl;
  }
}
