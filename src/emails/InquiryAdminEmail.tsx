import { Body, Container, Head, Heading, Html, Link, Preview, Section, Text } from "@react-email/components";

export function InquiryAdminEmail({
  id,
  name,
  email,
  phone,
  budget,
  location,
  service,
  message,
  source,
  siteUrl,
}: {
  id: string;
  name: string;
  email: string;
  phone: string;
  budget?: string;
  location?: string;
  service: string;
  message?: string;
  source: string;
  siteUrl: string;
}) {
  return (
    <Html>
      <Head />
      <Preview>New inquiry: {service} — {name}</Preview>
      <Body style={{ backgroundColor: "#0a0a0a", color: "#ffffff", fontFamily: "sans-serif" }}>
        <Container style={{ padding: "32px 24px" }}>
          <Heading as="h1" style={{ fontSize: "20px" }}>
            New inquiry: {service}
          </Heading>
          <Section>
            <Text>Name: {name}</Text>
            <Text>Email: {email}</Text>
            <Text>Phone: {phone}</Text>
            {budget && <Text>Budget: {budget}</Text>}
            {location && <Text>Preferred location: {location}</Text>}
            <Text>Service: {service}</Text>
            {message && <Text>Message: {message}</Text>}
            <Text>Source: {source}</Text>
          </Section>
          <Link href={`${siteUrl}/admin/collections/inquiries/${id}`} style={{ color: "#FF5A00" }}>
            View in admin
          </Link>
        </Container>
      </Body>
    </Html>
  );
}

export default InquiryAdminEmail;
