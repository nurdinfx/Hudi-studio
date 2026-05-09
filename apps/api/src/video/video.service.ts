import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { AiProviderService } from '../ai/ai-provider.service';

@Injectable()
export class VideoService {
  constructor(
    private prisma: PrismaService,
    private aiProvider: AiProviderService,
  ) {}

  async generateVideo(userId: string, prompt: string, type: string) {
    // 1. Ensure user exists in local database (Auto-Sync from Clerk)
    await this.prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: {
        id: userId,
        email: `${userId}@clerk.user`, // Temporary email if not provided
        name: 'Hudi Explorer',
        credits: 1250,
      },
    });

    // 2. Create a record in DB
    const video = await this.prisma.video.create({
      data: {
        userId,
        prompt,
        status: 'PENDING',
      },
    });

    // 3. Trigger AI Engine
    try {
      const aiResponse: any = await this.aiProvider.generateVideo(prompt);

      // 4. Update with real URL and Mark as Completed
      if (aiResponse.videoUrl) {
        await this.prisma.video.update({
          where: { id: video.id },
          data: { 
            videoUrl: aiResponse.videoUrl,
            status: 'COMPLETED' 
          },
        });
      }

      return {
        id: video.id,
        status: 'COMPLETED',
        videoUrl: aiResponse.videoUrl,
      };
    } catch (error) {
      await this.prisma.video.update({
        where: { id: video.id },
        data: { status: 'FAILED' },
      });
      throw new Error('Failed to trigger AI Engine');
    }
  }

  async getVideoStatus(videoId: string) {
    return this.prisma.video.findUnique({
      where: { id: videoId },
    });
  }

  async getUserVideos(userId: string) {
    return this.prisma.video.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
    });
  }
}
