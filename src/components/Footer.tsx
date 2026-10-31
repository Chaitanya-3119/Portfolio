import Link from "next/link";
import { ArrowUp, ArrowUpRight, MapPin } from "lucide-react";
import { Github, Linkedin, Twitter } from "@/components/Icons";
import FooterYear from "@/components/FooterYear";
import type { NavLink } from "@/lib/nav";

type FooterProps = {
  name: string;
  email: string;
  availability?: string;
  location?: string;
  links: NavLink[];
  socialLinks: { github?: string; linkedin?: string; twitter?: string };
};

export default function Footer({
  name,
  email,
  availability,
  location,
  links,
  socialLinks,
}: FooterProps) {
  const socials = [
    { label: "GitHub", href: socialLinks.github, Icon: Github },
    { label: "LinkedIn", href: socialLinks.linkedin, Icon: Linkedin },
    { label: "Twitter", href: socialLinks.twitter, Icon: Twitter },
  ].filter(
    (social): social is {
      label: string;
      href: string;
      Icon: typeof Github;
    } => Boolean(social.href)
  );

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="grid gap-10 py-14 md:grid-cols-[1.5fr_0.85fr_0.85fr] md:gap-12">
          <div>
            <p className="eyebrow">Say hello</p>
            <a href={`mailto:${email}`} className="footer-email mt-4">
              {email}
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <p className="lede mt-5 max-w-[36ch] text-[0.95rem]">
              Full stack developer building web products end to end.
            </p>
            {availability && (
              <p className="footer-status mt-6">
                <span className="status-dot" aria-hidden="true" />
                {availability}
              </p>
            )}
          </div>

          <nav aria-label="Footer">
            <p className="mono uppercase tracking-[0.16em]">Sitemap</p>
            <ul className="footer-list">
              {links.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="footer-row">
                    <span>{link.name}</span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="footer-row-arrow"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="mono uppercase tracking-[0.16em]">Elsewhere</p>
            <ul className="footer-list">
              {socials.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-row"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon size={14} aria-hidden="true" />
                      {label}
                    </span>
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="footer-row-arrow"
                    />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div
          className="flex flex-wrap items-center justify-between gap-4 py-6"
          style={{ borderTop: "1px solid var(--color-line)" }}
        >
          <p className="mono">
            © <FooterYear /> {name}
          </p>
          {location && (
            <p className="mono hidden items-center gap-1.5 sm:flex">
              <MapPin size={12} aria-hidden="true" />
              {location}
            </p>
          )}
          <Link href="/#top" className="footer-top" aria-label="Back to top">
            <span>Back to top</span>
            <span className="footer-top-icon" aria-hidden="true">
              <ArrowUp size={14} />
            </span>
          </Link>
        </div>

        <Link
          href="/"
          className="footer-wordmark"
          aria-label={`${name} — home`}
        >
          {name}
          <span aria-hidden="true">.</span>
        </Link>
      </div>
    </footer>
  );
}
