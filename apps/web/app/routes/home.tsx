import { Form, redirect } from "react-router";

import { auth } from "~/lib/auth.server";

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const email = String(formData.get("email"));

  await auth.api.sendVerificationOTP({
    body: { email, type: "sign-in" },
  });

  return redirect("/success");
}

export default function Home() {
  return (
    <main style={{ fontFamily: "system-ui, sans-serif", padding: "2rem" }}>
      <h1>Turbo TUI + MSW SIGSEGV Reproduction</h1>
      <p>Submit the form to trigger a POST action with better-auth + MSW.</p>
      <Form method="POST">
        <label>
          Email:{" "}
          <input
            type="email"
            name="email"
            defaultValue="user@example.com"
            style={{ padding: "0.25rem", marginRight: "0.5rem" }}
          />
        </label>
        <button
          type="submit"
          style={{
            padding: "0.5rem 1rem",
            fontSize: "1rem",
            cursor: "pointer",
          }}
        >
          Send OTP (triggers MSW interception)
        </button>
      </Form>
    </main>
  );
}
