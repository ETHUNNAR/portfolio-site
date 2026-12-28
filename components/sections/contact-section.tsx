import { Github, Linkedin, Mail, Phone } from "lucide-react";
import { Section } from "@/components/sections/section";

interface ContactSectionProps {
  title: string;
  subtitle: string;
}

const links = [
  { icon: Mail, text: "vithe.ngo@gmail.com", href: "mailto:vithe.ngo@gmail.com" },
  { icon: Phone, text: "+45 51 90 17 37", href: "tel:+4551901737" },
  { icon: Linkedin, text: "LinkedIn", href: "https://www.linkedin.com/in/vi-the-ngo/", external: true },
  { icon: Github, text: "GitHub", href: "https://github.com/ETHUNNAR", external: true },
];

export function ContactSection({ title, subtitle }: ContactSectionProps) {
  return (
    <Section id="contact" title={title} subtitle={subtitle}>
      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {links.map(({ icon: Icon, text, href, external }) => (
          <li key={href}>
            <a
              href={href}
              {...(external && { target: "_blank", rel: "noopener noreferrer" })}
              className="flex h-14 items-center gap-3 rounded-lg border border-line bg-surface-light px-4 text-[15px] text-ink transition-colors hover:bg-surface-lighter"
            >
              <Icon size={18} strokeWidth={1.5} className="shrink-0 text-ink-secondary" aria-hidden="true" />
              {text}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
