import { Body, Container, Head, Heading, Html, Preview, Section, Text } from "@react-email/components";

export function InquiryConfirmationEmail({
  name,
  service,
}: {
  name: string;
  service: string;
}) {
  return (
    <Html>
      <Head />
      <Preview>Thank you, we&apos;ll be in touch shortly</Preview>
      <Body style={{ backgroundColor: "#0a0a0a", color: "#ffffff", fontFamily: "sans-serif" }}>
        <Container style={{ padding: "32px 24px" }}>
          <Heading as="h1" style={{ fontSize: "20px" }}>
            Thank you, {name}!
          </Heading>
          <Section>
            <Text>We&apos;ve received your inquiry about {service} and a member of our team will be in touch shortly.</Text>
            <Text style={{ color: "#BFBFBF", fontSize: "12px" }}>— The Pinnacle Team</Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

export default InquiryConfirmationEmail;
