import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma.service';

@Injectable()
export class SocialService {
  constructor(private prisma: PrismaService) {}

  async linkAccount(userId: string, platform: 'TIKTOK' | 'INSTAGRAM' | 'X', accessToken: string, username: string) {
    // Ensure user exists first
    await this.prisma.user.upsert({
      where: { id: userId },
      update: {},
      create: {
        id: userId,
        email: `${userId}@clerk.user`,
        credits: 1250,
      },
    });

    return this.prisma.socialAccount.create({
      data: {
        userId,
        platform,
        accessToken,
        username,
      },
    });
  }

  async schedulePost(socialAccountId: string, content: string, mediaUrl: string, scheduledAt: Date) {
    return this.prisma.scheduledPost.create({
      data: {
        socialAccountId,
        content,
        mediaUrl,
        scheduledAt,
        status: 'SCHEDULED',
      },
    });
  }

  async getConnectedAccounts(userId: string) {
    return this.prisma.socialAccount.findMany({
      where: { userId },
    });
  }

  async getUpcomingPosts(userId: string) {
    return this.prisma.scheduledPost.findMany({
      where: {
        socialAccount: {
          userId,
        },
        status: 'SCHEDULED',
      },
      orderBy: {
        scheduledAt: 'asc',
      },
    });
  }
}
