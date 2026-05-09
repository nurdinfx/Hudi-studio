import { Controller, Post, Body, Headers, Req } from '@nestjs/common';
import { PaymentsService } from './payments.service';

@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post('checkout')
  async checkout(@Body() body: { userId: string; plan: 'PRO' | 'ENTERPRISE' }) {
    return this.paymentsService.createCheckoutSession(body.userId, body.plan);
  }

  @Post('webhook')
  async webhook(
    @Headers('stripe-signature') signature: string,
    @Req() req: any,
  ) {
    return this.paymentsService.handleWebhook(signature, req.rawBody);
  }
}
