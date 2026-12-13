import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ResendEmailService } from './resend-email.service';
import { SequenzyEmailService } from './sequenzy-email.service';
import { IEmailService } from './email.service.interface';

@Module({
  imports: [],
  providers: [
    {
      provide: IEmailService,
      inject: [ConfigService],
      useFactory: (config: ConfigService): IEmailService => {
        const provider = config.get<string>('EMAIL_PROVIDER')?.toLowerCase();
        const useSequenzy =
          provider === 'sequenzy' ||
          (provider !== 'resend' &&
            Boolean(
              config.get<string>('SEQUENZY_API_KEY') &&
                !config.get<string>('RESEND_API_KEY'),
            ));

        return useSequenzy
          ? new SequenzyEmailService(config)
          : new ResendEmailService(config);
      },
    },
  ],
  exports: [IEmailService],
})
export class EmailModule {}
