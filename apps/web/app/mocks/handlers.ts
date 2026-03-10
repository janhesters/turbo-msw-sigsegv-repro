import { http, HttpResponse } from "msw";

export const handlers = [
  http.post("https://api.resend.com/emails", async ({ request }) => {
    const body = await request.json();
    console.info("🔶 MSW intercepted email:", body);
    return HttpResponse.json({
      id: "mock-email-id",
      from: (body as Record<string, string>).from,
      to: (body as Record<string, string>).to,
      created_at: new Date().toISOString(),
    });
  }),
];
