import { company } from "@/lib/company";
import { footerLinks } from "@/lib/content";

export function Footer() {
  return (
    <footer>
      <div>
        {company.name}. {company.legalStatus}
      </div>
      <nav aria-label="Tautan footer">
        {footerLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>
    </footer>
  );
}
