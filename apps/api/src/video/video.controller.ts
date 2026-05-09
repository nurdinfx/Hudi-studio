import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { VideoService } from './video.service';

@Controller('videos')
export class VideoController {
  constructor(private readonly videoService: VideoService) {}

  @Post('generate')
  async generate(@Body() body: { prompt: string; userId: string; type: string }) {
    return this.videoService.generateVideo(body.userId, body.prompt, body.type);
  }

  @Get(':id')
  async getStatus(@Param('id') id: string) {
    return this.videoService.getVideoStatus(id);
  }

  @Get('user/:userId')
  async getByUser(@Param('userId') userId: string) {
    return this.videoService.getUserVideos(userId);
  }
}
