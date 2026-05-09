import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Resend } from 'resend';

@Injectable()
export class MailService {
  private resend: Resend;

  constructor(private configService: ConfigService) {
    this.resend = new Resend(this.configService.get<string>('RESEND_API_KEY'));
  }

  async sendVideoReadyEmail(email: string, videoUrl: string) {
    return this.resend.emails.send({
      from: 'Hudi-Studio <notifications@hudi-studio.com>',
      to: email,
      subject: 'Your AI Video is Ready! 🎬',
      html: `
        <div style="font-family: sans-serif; background-color: #000; color: #fff; padding: 40px; border-radius: 20px;">
          <h1 style="color: #8b5cf6;">Hudi-Studio</h1>
          <p>Your futuristic AI video has been generated successfully.</p>
          <a href="${videoUrl}" style="background-color: #8b5cf6; color: #fff; padding: 12px 24px; border-radius: 99px; text-decoration: none; font-weight: bold; display: inline-block; margin-top: 20px;">
            Watch Video
          </a>
        </div>
      `,
    });
  }

  async sendWelcomeEmail(email: string, name: string) {
    return this.resend.emails.send({
      from: 'Hudi-Studio <welcome@hudi-studio.com>',
      to: email,
      subject: 'Welcome to the AI Social OS! 🚀',
      html: `<h1>Welcome, ${name}!</h1><p>You're now equipped with the world's most powerful AI content creation tools.</p>`,
    });
  }
}
