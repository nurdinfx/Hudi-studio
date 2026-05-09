import { Controller, Post, Body } from '@nestjs/common';
import { AgentsService } from './agents.service';

@Controller('agents')
export class AgentsController {
  constructor(private readonly agentsService: AgentsService) {}

  @Post('plan')
  async plan(@Body() body: { userId: string; goal: string }) {
    return this.agentsService.planContentCampaign(body.userId, body.goal);
  }

  @Post('chat')
  async chat(@Body() body: { userId: string; message: string }) {
    return this.agentsService.chat(body.userId, body.message);
  }
}
