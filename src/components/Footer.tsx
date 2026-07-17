import { FaLeaf, FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa6";
import Container from "./Container";

const footerLinks = [
  { href: "#services", label: "Services" },
  { href: "#gallery", label: "Our Work" },
  { href: "#why-us", label: "Why Us" },
  { href: "#contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://facebook.com", label: "Facebook", icon: FaFacebook },
  { href: "https://instagram.com", label: "Instagram", icon: FaInstagram },
  { href: "https://linkedin.com", label: "LinkedIn", icon: FaLinkedin },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-forest-950 text-forest-200">
      <Container className="flex flex-col gap-10 py-16">
        <div className="flex flex-col gap-10 sm:flex-row sm:justify-between">
          <div className="max-w-sm">
            <a href="#top" className="flex items-center gap-2 text-lg font-semibold text-white">
              <FaLeaf className="h-5 w-5 text-forest-400" aria-hidden="true" />
              Evergreen Landscaping
            </a>
            <p className="mt-4 text-sm text-forest-300">
              Licensed, insured, and family-owned since 2008. Premium residential landscape design,
              construction, and maintenance for the Greater Metro Area.
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-col gap-3 sm:items-end">
            <span className="text-sm font-semibold uppercase tracking-wide text-forest-400">
              Quick Links
            </span>
            <ul className="flex flex-col gap-2 sm:items-end">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-forest-200 hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="flex flex-col-reverse items-center gap-6 border-t border-forest-800 pt-8 sm:flex-row sm:justify-between">
          <p className="text-sm text-forest-400">
            &copy; {year} Evergreen Landscaping. All rights reserved.
          </p>
          <ul className="flex items-center gap-4">
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Evergreen Landscaping on ${label}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-forest-900 text-forest-200 transition-colors hover:bg-forest-800 hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </footer>
  );
}
