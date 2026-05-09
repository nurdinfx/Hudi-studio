import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { SocialService } from './social.service';

@Controller('social')
export class SocialController {
  constructor(private readonly socialService: SocialService) {}

  @Post('link')
  async link(@Body() body: { userId: string; platform: any; accessToken: string; username: string }) {
    return this.socialService.linkAccount(body.userId, body.platform, body.accessToken, body.username);
  }

  @Get('accounts/:userId')
  async getAccounts(@Param('userId') userId: string) {
    return this.socialService.getConnectedAccounts(userId);
  }

  @Get('posts/:userId')
  async getPosts(@Param('userId') userId: string) {
    return this.socialService.getUpcomingPosts(userId);
  }
}
