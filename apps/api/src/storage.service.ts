import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

@Injectable()
export class StorageService {
  private s3: S3Client;
  private bucket: string;

  constructor(private configService: ConfigService) {
    this.s3 = new S3Client({
      region: 'auto',
      endpoint: this.configService.get<string>('R2_ENDPOINT'),
      credentials: {
        accessKeyId: this.configService.get<string>('R2_ACCESS_KEY_ID')!,
        secretAccessKey: this.configService.get<string>('R2_SECRET_ACCESS_KEY')!,
      },
    });
    this.bucket = this.configService.get<string>('R2_BUCKET_NAME')!;
  }

  async uploadVideo(fileName: string, body: Buffer) {
    const command = new PutObjectCommand({
      Bucket: this.bucket,
      Key: `videos/${fileName}`,
      Body: body,
      ContentType: 'video/mp4',
    });

    await this.s3.send(command);
    return `https://${this.bucket}.r2.dev/videos/${fileName}`;
  }

  async getSignedDownloadUrl(fileName: string) {
    const command = new GetObjectCommand({
      Bucket: this.bucket,
      Key: `videos/${fileName}`,
    });

    return getSignedUrl(this.s3, command, { expiresIn: 3600 });
  }
}
