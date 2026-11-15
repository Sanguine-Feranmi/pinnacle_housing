export default function SocialButton({ href, label, icon: Icon }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="flex h-12 w-14 items-center justify-center rounded-md border border-[#2A2A2A] bg-[#1A1A1A] text-white transition-colors duration-150 hover:bg-[#262626] hover:text-brand focus-visible:ring-2 focus-visible:ring-brand focus-visible:outline-none md:h-11"
    >
      <Icon className="size-[18px]" aria-hidden="true" />
    </a>
  );
}
