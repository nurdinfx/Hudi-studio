import { Module } from '@nestjs/common';
import { VideoService } from './video.service';
import { VideoController } from './video.controller';
import { PrismaService } from '../prisma.service';
import { AiProviderService } from '../ai/ai-provider.service';

@Module({
  controllers: [VideoController],
  providers: [VideoService, PrismaService, AiProviderService],
})
export class VideoModule {}
