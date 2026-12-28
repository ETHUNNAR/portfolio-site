interface FooterProps {
  footerText: string;
}

export function Footer({ footerText }: FooterProps) {
  return (
    <footer className="border-t border-line px-6 py-8">
      <p className="mx-auto max-w-6xl text-sm text-ink-muted">
        © {new Date().getFullYear()} Vi The Ngo. {footerText}
      </p>
    </footer>
  );
}
