import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma.service';
import Stripe from 'stripe';

@Injectable()
export class PaymentsService {
  private stripe: any;

  constructor(
    private configService: ConfigService,
    private prisma: PrismaService,
  ) {
    this.stripe = new Stripe(this.configService.get<string>('STRIPE_SECRET_KEY')!, {
      apiVersion: '2025-01-27' as any,
    });
  }

  async createCheckoutSession(userId: string, plan: 'PRO' | 'ENTERPRISE') {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    
    const priceId = plan === 'PRO' ? 'price_pro_id' : 'price_enterprise_id';

    const session = await this.stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price: priceId,
          quantity: 1,
        },
      ],
      mode: 'subscription',
      success_url: `${process.env.FRONTEND_URL}/dashboard?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.FRONTEND_URL}/billing`,
      customer_email: user?.email || '',
      metadata: {
        userId: userId,
        plan: plan,
      },
    });

    return { url: session.url };
  }

  async handleWebhook(signature: string, payload: any) {
    const event = this.stripe.webhooks.constructEvent(
      payload,
      signature,
      this.configService.get<string>('STRIPE_WEBHOOK_SECRET')!,
    );

    if (event.type === 'checkout.session.completed') {
      const session = event.data.object as any;
      const userId = session.metadata.userId;
      const plan = session.metadata.plan as any;

      await this.prisma.user.update({
        where: { id: userId },
        data: {
          subscription: plan,
          credits: { increment: plan === 'PRO' ? 1000 : 5000 },
        },
      });
    }

    return { received: true };
  }
}
