import { Form, redirect } from "react-router";

export async function action() {
  // This fetch is intercepted by MSW — causes SIGSEGV under turbo TUI mode
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "noreply@example.com",
      to: "user@example.com",
      subject: "Test",
      html: "<p>Hello</p>",
    }),
  });
  await response.json();
  return redirect("/success");
}

export default function Home() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <h1>Turbo TUI + MSW SIGSEGV Reproduction</h1>
      <p>Click the button below to trigger a POST action that MSW intercepts.</p>
      <p>
        With <code>&quot;ui&quot;: &quot;tui&quot;</code> in turbo.json, this
        causes a SIGSEGV. With <code>&quot;ui&quot;: &quot;stream&quot;</code>,
        it works fine.
      </p>
      <Form method="POST">
        <button
          type="submit"
          style={{
            padding: "0.5rem 1rem",
            fontSize: "1rem",
            cursor: "pointer",
            marginTop: "1rem",
          }}
        >
          Send email (triggers MSW interception)
        </button>
      </Form>
    </main>
  );
}
