import { createId } from "@paralleldrive/cuid2";
import { db } from "@workspace/db";
import { sendEmail } from "@workspace/email/send";
import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { emailOTP, organization, testUtils } from "better-auth/plugins";

import { OtpEmail } from "~/emails/otp-email";

export const auth = betterAuth({
  database: drizzleAdapter(db, { provider: "sqlite" }),
  advanced: { database: { generateId: () => createId() } },
  baseURL: "http://localhost:5173",
  secret: "test-secret-at-least-32-characters-long",
  emailAndPassword: { enabled: false },
  plugins: [
    emailOTP({
      async sendVerificationOTP({ email, otp }) {
        await sendEmail({
          to: email,
          subject: otp,
          react: OtpEmail({ otp }),
        });
      },
    }),
    organization(),
    ...(process.env.NODE_ENV !== "production"
      ? [testUtils({ captureOTP: true })]
      : []),
  ],
});
