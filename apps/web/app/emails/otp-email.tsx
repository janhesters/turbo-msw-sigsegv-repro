import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Preview,
  Section,
  Text,
} from "@react-email/components";

export function OtpEmail({ otp }: { otp: string }) {
  return (
    <Html>
      <Head />
      <Preview>Your verification code</Preview>
      <Body style={{ backgroundColor: "#f6f9fc", fontFamily: "sans-serif" }}>
        <Container
          style={{
            backgroundColor: "#ffffff",
            borderRadius: "8px",
            margin: "40px auto",
            padding: "40px",
            maxWidth: "480px",
          }}
        >
          <Heading>Sign in</Heading>
          <Text>Your verification code is:</Text>
          <Section style={{ textAlign: "center" as const }}>
            <Text style={{ fontSize: "36px", fontWeight: "700" }}>{otp}</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}
