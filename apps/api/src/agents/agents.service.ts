import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import OpenAI from 'openai';
import { PrismaService } from '../prisma.service';

@Injectable()
export class AgentsService {
  private openai: OpenAI;

  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {
    this.openai = new OpenAI({
      apiKey: this.configService.get<string>('OPENAI_API_KEY') || '',
    });
  }

  async planContentCampaign(userId: string, goal: string) {
    console.log(`[AI Agent] Planning campaign for user ${userId}: ${goal}`);

    // Use Free AI API (Pollinations)
    const prompt = `You are an expert Social Media AI Agent for Hudi-Studio. Break down this goal into a specific content plan with video prompts, captions, and scheduling times. Goal: ${goal}. Generate a JSON plan with an array of 'posts', each having 'prompt', 'caption', 'platform', and 'scheduledOffset' (in days). Return ONLY JSON.`;
    
    const response = await fetch(`https://text.pollinations.ai/${encodeURIComponent(prompt)}`);
    const content = await response.text();
    
    if (!content) throw new Error("AI failed to generate a plan");
    
    // Extract JSON if the AI wrapped it in markdown
    const jsonMatch = content.match(/\[[\s\S]*\]|\{[\s\S]*\}/);
    const cleanJson = jsonMatch ? jsonMatch[0] : content;
    const plan = JSON.parse(cleanJson);

    const campaign = await this.prisma.campaign.create({
      data: {
        userId,
        name: `Campaign: ${goal.substring(0, 30)}...`,
        goal,
        status: 'PLANNED',
      },
    });

    return {
      campaignId: campaign.id,
      plan: plan.posts || plan,
    };
  }

  async chat(userId: string, message: string) {
    console.log(`[AI Agent] Chat message from ${userId}: ${message}`);

    const systemPrompt = `You are the Hudi-Studio AI Social Orchestrator. You are a real-world AI that can answer any question like ChatGPT. Answer this user: ${message}`;
    
    const response = await fetch(`https://text.pollinations.ai/${encodeURIComponent(systemPrompt)}`);
    const content = await response.text();

    return {
      content: content,
    };
  }
}

