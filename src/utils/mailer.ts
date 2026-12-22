import type { MailerConfig, EmailOptions, SendMailResult } from "../types/mailerConfig.types";

class Mailer {
  // 1. In TS, you must explicitly declare class properties
  private config: MailerConfig;

  // 2. Use 'private' or 'readonly' to encapsulate the config data
  public constructor(mailerConfig: MailerConfig) {
    this.config = mailerConfig;
  }

  // 3. Defined the sendMail method with parameters and proper return type
  //
  // Resolves to { ok: true } on success, or { ok: false, error } on
  // failure, where `error` is the provider's own reason (e.g. "The
  // myapp.com domain is not verified") rather than just a boolean. The
  // failure is still logged here either way, so existing log-based
  // debugging keeps working -- but the caller no longer has to go dig
  // through logs to find out *why* a send failed, since it's right there
  // in the return value to show the user, record, or act on.
  async sendMail(options: EmailOptions): Promise<SendMailResult> {
    const { to, subject, body } = options;

    console.log(`Sending email via ${this.config.smtpProvider}...`);
    console.log(`From: "${this.config.brandName}" <${this.config.fromEmail}>`);
    console.log(`To: ${to}`);
    console.log(`Subject: ${subject}`);
    console.log(`Body: ${body}`);

    try {
      const response = await this.config.smtpProvider.emails.send({
        from: `${this.config.brandName} <${this.config.fromEmail}>`,
        to: [to],
        subject: subject,
        html: body, // or 'text: body' depending on your needs
      });

      console.log("SMTP Response:", response);
      if (response.error) {
        console.error("SMTP API error:", response.error);
        return { ok: false, error: response.error.message || "The mail provider rejected this email." };
      }
      return { ok: true };
    } catch (error) {
      if (error instanceof Error) {
        console.error("SMTP error:", error.message);
        return { ok: false, error: error.message };
      }
      console.error("SMTP error:", error);
      return { ok: false, error: "Could not send the email due to an unexpected mail provider error." };
    }
  }
}


export default Mailer