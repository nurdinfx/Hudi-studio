import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import Replicate from 'replicate';
import { fal } from '@fal-ai/client';

@Injectable()
export class AiProviderService {
  private replicate: Replicate;

  constructor(private configService: ConfigService) {
    this.replicate = new Replicate({
      auth: this.configService.get<string>('REPLICATE_API_TOKEN'),
    });
  }

  async generateVideo(prompt: string, provider: 'fal' | 'replicate' = 'fal') {
    if (provider === 'replicate') {
      return this.generateReplicateVideo(prompt);
    }
    return this.generateFalVideo(prompt);
  }

  private async generateFalVideo(prompt: string) {
    try {
      console.log(`[AI Provider] Triggering Fal.ai (Real Video Engine): ${prompt}`);
      
      // High-End Professional Implementation (Kling v1.5 Pro - Veo3 Equivalent)
      const result = await fal.subscribe("fal-ai/kling-video/v1.5/pro/text-to-video", {
        input: {
          prompt: prompt,
          aspect_ratio: "16:9",
          duration: "5",
        },
        logs: true,
        onQueueUpdate: (update) => {
          console.log(`[Fal Queue] Status: ${update.status}`);
        },
      });

      return {
        provider: 'fal',
        status: 'completed',
        videoUrl: (result as any).video?.url,
        requestId: (result as any).request_id,
      };
    } catch (error) {
      console.error('Fal.ai Error:', error);
      throw new Error(`Generation failed: ${error.message}`);
    }
  }



  private async generateReplicateVideo(prompt: string) {
    try {
      console.log(`[AI Provider] Triggering Replicate: ${prompt}`);
      
      // Real Replicate implementation (Luma Dream Machine)
      const prediction = await this.replicate.predictions.create({
        version: "b6b15949-d75d-4e94-874e-5a5c6d3a95e0", // Example Luma version
        input: { prompt },
      });

      return {
        provider: 'replicate',
        status: 'processing',
        predictionId: prediction.id,
      };
    } catch (error) {
      console.error('Replicate Error:', error);
      throw new Error(`Replicate generation failed: ${error.message}`);
    }
  }
}
