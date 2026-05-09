import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { VideoModule } from './video/video.module';
import { PaymentsModule } from './payments/payments.module';
import { AgentsModule } from './agents/agents.module';
import { SocialModule } from './social/social.module';
import { ConfigModule } from '@nestjs/config';
import { PrismaService } from './prisma.service';
import { MailService } from './mail.service';
import { StorageService } from './storage.service';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    VideoModule,
    PaymentsModule,
    AgentsModule,
    SocialModule,
  ],
  controllers: [AppController],
  providers: [AppService, PrismaService, MailService, StorageService],
})
export class AppModule {}
