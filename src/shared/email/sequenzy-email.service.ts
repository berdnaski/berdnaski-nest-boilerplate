import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { IEmailService } from './email.service.interface';
import { sendViaSequenzy } from './sequenzy-client';

@Injectable()
export class SequenzyEmailService implements IEmailService {
  private readonly apiKey: string;
  private readonly from: string;
  private readonly apiUrl?: string;

  constructor(private readonly config: ConfigService) {
    const apiKey = this.config.get<string>('SEQUENZY_API_KEY');
    if (!apiKey) throw new Error('SEQUENZY_API_KEY não configurada');
    this.apiKey = apiKey;
    this.from =
      this.config.get<string>('SEQUENZY_FROM') ?? 'onboarding@example.com';
    this.apiUrl = this.config.get<string>('SEQUENZY_API_URL');
  }

  async sendEmail(params: {
    to: string;
    subject: string;
    html: string;
  }): Promise<void> {
    await sendViaSequenzy(
      {
        from: this.from,
        to: params.to,
        subject: params.subject,
        html: params.html,
      },
      {
        apiKey: this.apiKey,
        apiUrl: this.apiUrl,
      },
    );
  }
}
