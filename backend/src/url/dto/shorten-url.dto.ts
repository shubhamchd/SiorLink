import {
  IsOptional,
  IsString,
  IsUrl,
  Matches,
  MaxLength,
  MinLength,
} from 'class-validator';
import { Transform } from 'class-transformer';

export class ShortenUrlDto {
  /**
   * The long URL to shorten.
   * Must be a valid HTTP/HTTPS URL.
   */
  @IsUrl(
    {
      protocols: ['http', 'https'],
      require_protocol: true,
    },
    { message: 'url must be a valid HTTP or HTTPS URL' },
  )
  @MaxLength(2048, { message: 'url must not exceed 2048 characters' })
  url: string;

  /**
   * Optional custom slug (alias).
   * 3–50 characters, alphanumeric, hyphens, and underscores only.
   *
   * @Transform normalizes "" to undefined so that @IsOptional()
   * correctly skips the length/pattern validators for empty input.
   * Without this, class-validator runs @MinLength and @Matches on ""
   * because @IsOptional only exempts undefined/null, not empty string.
   */
  @Transform(({ value }: { value: unknown }) => {
    if (typeof value !== 'string') return value;
    const trimmed = value.trim();
    return trimmed === '' ? undefined : trimmed;
  })
  @IsOptional()
  @IsString()
  @MinLength(3, { message: 'customAlias must be at least 3 characters' })
  @MaxLength(50, { message: 'customAlias must not exceed 50 characters' })
  @Matches(/^[a-zA-Z0-9_-]+$/, {
    message:
      'customAlias may only contain letters, numbers, hyphens, and underscores',
  })
  customAlias?: string;
}
