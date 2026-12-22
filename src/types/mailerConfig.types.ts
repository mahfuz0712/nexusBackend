import { Resend } from "resend";
export interface MailerConfig {
    brandName: string;
    smtpProvider: Resend;
    fromEmail: string;
}

// Interface for the structure of an actual email message
export interface EmailOptions {
    to: string;
    subject: string;
    body: string;
}

// What Mailer.sendMail() resolves to. `error` is the real reason reported
// by the provider (Resend's own error message, a thrown transport error's
// message, or a generic fallback) -- present only when `ok` is false, so a
// caller can surface it instead of guessing from logs.
export interface SendMailResult {
    ok: boolean;
    error?: string;
}