import InfoChip from "@/components/shared/InfoChip";
import SocialButton from "@/components/shared/SocialButton";
import Facebook from "@/components/shared/icons/Facebook";
import Linkedin from "@/components/shared/icons/Linkedin";
import XLogo from "@/components/shared/icons/XLogo";
import { contact, mapsUrl, socials } from "@/data/site";

const CONTACT_SOCIAL_IDS = ["facebook", "twitter", "linkedin"];
// On this page the "twitter" social entry is shown as "X" with the XLogo
// icon; the Footer keeps its own Twitter icon unchanged.
const ICONS = { facebook: Facebook, twitter: XLogo, linkedin: Linkedin };
const LABELS = { facebook: "Pinnacle on Facebook", twitter: "Pinnacle on X", linkedin: "Pinnacle on LinkedIn" };

export default function ContactInfo() {
  const contactSocials = CONTACT_SOCIAL_IDS.map((id) => socials.find((s) => s.id === id)).filter(Boolean);

  const getInTouch = (
    <div>
      <h2 className="font-display text-xl font-bold text-white md:text-2xl lg:text-[28px]">Get in Touch</h2>
      <div className="mt-5 flex flex-col items-start gap-3">
        <InfoChip href={`mailto:${contact.email}`}>{contact.email}</InfoChip>
        <InfoChip href={`tel:${contact.phoneTel}`}>{contact.phone}</InfoChip>
      </div>
    </div>
  );

  const ourOffice = (
    <div>
      <h2 id="office" className="scroll-mt-24 font-display text-xl font-bold text-white md:text-2xl lg:text-[28px]">
        Our Office
      </h2>
      <address className="mt-5 text-sm text-white not-italic">Address: {contact.address}</address>
      <InfoChip
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Get directions to our office (opens in a new tab)"
        className="mt-4"
      >
        Get Directions
      </InfoChip>
    </div>
  );

  const connect = (
    <div>
      <h2 className="font-display text-xl font-bold text-white md:text-2xl lg:text-[28px]">Connect with us</h2>
      <ul aria-label="Social media" className="mt-5 flex gap-5">
        {contactSocials.map((social) => (
          <li key={social.id}>
            <SocialButton href={social.href} label={LABELS[social.id]} icon={ICONS[social.id]} />
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <div>
      {/* Desktop + mobile: A, B, C stacked */}
      <div className="flex flex-col gap-8 md:hidden lg:flex lg:gap-10">
        {getInTouch}
        {ourOffice}
        {connect}
      </div>

      {/* Tablet: 2-col grid — col 1 = Get in Touch + Connect, col 2 = Our Office */}
      <div className="hidden md:grid md:grid-cols-2 md:gap-8 lg:hidden">
        <div className="flex flex-col gap-8">
          {getInTouch}
          {connect}
        </div>
        <div>{ourOffice}</div>
      </div>
    </div>
  );
}
