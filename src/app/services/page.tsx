import Reveal from "@/components/Reveal";
import {
  Globe,
  Briefcase,
  Shield,
  ExternalLink,
  ArrowUpRight,
  LucideIcon,
} from "lucide-react";

export type Metadata = {
  title: string;
  description: string;
  alternates?: { canonical: string };
};

type Product = {
  name: string;
  domain: string;
  status: string;
  accent: string;
  icon: LucideIcon;
  description: string;
  links: { label: string; url: string; icon: LucideIcon }[];
};

const products: Product[] = [
  {
    name: "Hare Krishna Vizag",
    domain: "harekrishnavizag.org",
    status: "Live",
    accent: "var(--color-accent)",
    icon: Globe,
    description:
      "The main public platform — 200K+ peak-day visitors, online donations, event registrations, volunteer QR access, and community outreach on Next.js, PostgreSQL, and Redis.",
    links: [
      { label: "Visit site", url: "https://harekrishnavizag.org", icon: ExternalLink },
      { label: "Contacts", url: "/#contact", icon: ArrowUpRight },
    ],
  },
  {
    name: "MakonisSoft",
    domain: "makonissoft.com",
    status: "Live",
    accent: "#9a7bff",
    icon: Briefcase,
    description:
      "The product business. Open-source-friendly builds, web apps and the other side of the same donor-care infrastructure — support for the people behind the platforms.",
    links: [
      { label: "Visit site", url: "https://makonissoft.com", icon: ExternalLink },
      { label: "Contact", url: "/#contact", icon: ArrowUpRight },
    ],
  },
  {
    name: "Donor Care Cell (DRM)",
    domain: "drm.harekrishnavizag.org",
    status: "Admin & Live",
    accent: "var(--color-accent)",
    icon: Shield,
    description:
      "The internal CRM behind HKM operations — 20,000+ donor records across 4 centers, live donation auditing, and a one-click laptop-to-phone calling system.",
    links: [
      { label: "Admin login", url: "https://drm.harekrishnavizag.org", icon: ExternalLink },
      { label: "Install DRM APK", url: "https://drm.harekrishnavizag.org/drm.apk", icon: ExternalLink },
      { label: "API", url: "https://api.drm.harekrishnavizag.org", icon: ExternalLink },
    ],
  },
  {
    name: "Careers",
    domain: "careers.harekrishnavizag.org",
    status: "Live",
    accent: "var(--color-accent)",
    icon: Briefcase,
    links: [
      { label: "Visit site", url: "https://careers.harekrishnavizag.org", icon: ExternalLink },
      { label: "Apply", url: "https://careers.harekrishnavizag.org/apply", icon: ExternalLink },
    ],
    description:
      "Career portal for positions across technical infrastructure, operations, and platform management.",
  },
];

export default function ServicesPage() {
  return (
    <div className="wrap pb-28 pt-32 sm:pt-36">
      <Reveal>
        <p className="eyebrow">Services</p>
        <h1 className="display mt-5">Services you can use.</h1>
        <p className="lede mt-6">
          Each product below is live in production. The main platform and
          careers portal run on PostgreSQL, the donor CRM handles 20,000+
          records across 4 centers, and Redis keeps 200K+ peak-day visitors
          moving without slowing down.
        </p>
      </Reveal>

      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 pt-10">
        {products.map((product) => {
          const ProductIcon = product.icon;
          return (
            <article key={product.domain} className="card">
              <div
                className="flex items-start justify-between gap-4 px-5 py-4"
                style={{ borderBottom: "1px solid var(--color-line)" }}
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 items-center justify-center rounded-xl"
                    style={{
                      background: product.accent,
                      color:
                        product.accent === "#0a0a0a" ? "#f4f2ec" : "#0a0a0a",
                    }}
                  >
                    <ProductIcon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-[1.35rem] leading-[1.1] tracking-[-0.02em]">
                      {product.name}
                    </h3>
                    <p className="mono mt-0.5">{product.domain}</p>
                  </div>
                </div>
                <span className="tag">{product.status}</span>
              </div>

              <p
                className="px-5 py-3.5 text-[0.92rem] leading-relaxed"
                style={{ color: "var(--color-fog)" }}
              >
                {product.description}
              </p>

              <div className="flex flex-wrap gap-3 px-5 py-3">
                {product.links.map((link) => {
                  const LinkIcon = link.icon;
                  return (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-[13px] no-underline"
                      style={{
                        color: "var(--color-paper)",
                        borderColor: "var(--color-line-strong)",
                      }}
                    >
                      <LinkIcon size={13} aria-hidden="true" />
                      {link.label}
                      <ArrowUpRight size={12} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </article>
          );
        })}
      </div>

      <p className="lede mx-auto mt-12 text-center text-[0.95rem]">
        Need something custom — a donation endpoint, a call-from-laptop flow, a
        careers form? Every product above is a real API you can call.
      </p>
    </div>
  );
}
