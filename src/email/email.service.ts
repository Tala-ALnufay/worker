import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import sgMail from '@sendgrid/mail';

@Injectable()
export class EmailService {
  private readonly logger = new Logger(EmailService.name); // لوجر لعرض الرسائل

  constructor(private readonly config: ConfigService) { //  عشان ال api-key
    const apiKey = this.config.get<string>('SENDGRID_API_KEY');
    if (!apiKey) throw new Error('SENDGRID_API_KEY is missing');
    sgMail.setApiKey(apiKey);
  }

  // دالة اختبار الإرسال
  async sendTest(to: string = this.config.get<string>('EMAIL_TO')!) {
    const recipient = to || this.config.get<string>('EMAIL_TO')!;
    const msg = {
      to: recipient,
      from: this.config.get<string>('SENDGRID_FROM')!,
      subject: 'Test Email',
      text: 'Hello from your worker',
    };

    try {
      await sgMail.send(msg);
      this.logger.log(`Email sent to ${recipient}`); //   اذا نجح يرل في ال terminal
      return { ok: true };
    } catch (error: any) {
      let errorMessage;
      if (error && error.response && error.response.body) {
        errorMessage = error.response.body;
      } else {
        errorMessage = error;
      }
      this.logger.error('SendGrid error', errorMessage);
      throw error;
    }
  }

  // دالة إرسال الترحيب
  async sendWelcome(to: string, name: string) {
    const from = this.config.get<string>('SENDGRID_FROM')!;
    const replyTo = this.config.get<string>('EMAIL_TO') || from;

    const msg = { 
      to,  
      from,
      replyTo,
      subject: `Welcome, ${name}!`,
      html: `<h3>Hi ${name},</h3><p>Welcome to our app!</p>`,
    };

    try {
      await sgMail.send(msg);
      this.logger.log(`Welcome email sent to ${to}`);
      return { ok: true };
    } catch (error: any) {
      let errorMessage;
      if (error && error.response && error.response.body) {
        errorMessage = error.response.body;
      } else {
        errorMessage = error;
      }
      this.logger.error('SendGrid error in sendWelcome', errorMessage);
      return { ok: false, error: errorMessage };
    }
  }
}
