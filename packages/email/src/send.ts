import { render } from "@react-email/components";
import type { ReactElement } from "react";

async function renderReactEmail(react: ReactElement) {
  const [html, text] = await Promise.all([
    render(react),
    render(react, { plainText: true }),
  ]);
  return { html, text };
}

export async function sendEmail({
  react,
  ...options
}: {
  to: string;
  subject: string;
  react: ReactElement;
}) {
  const from = "noreply@example.com";
  const rendered = await renderReactEmail(react);

  const email = { from, ...options, ...rendered };

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY ?? "re_test_key"}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(email),
  });

  return response.json();
}
