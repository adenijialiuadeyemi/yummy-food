import Link from "next/link";
import { FiFacebook, FiInstagram, FiTwitter } from "react-icons/fi";

const socials = [
  { Icon: FiFacebook, href: "#", label: "Facebook" },
  { Icon: FiInstagram, href: "#", label: "Instagram" },
  { Icon: FiTwitter, href: "#", label: "Twitter" },
];

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/restaurants", label: "Restaurants" },
  { href: "/menu", label: "Menu" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-border bg-white">
      <div className="px-6 py-10 md:px-16 lg:px-24 xl:px-32">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          {/* logo & description */}
          <div>
            <Link href="/" className="text-xl font-bold tracking-tight text-text">
              Yummy<span className="text-primary">Food</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted">
              Delicious food from your favorite restaurants, delivered straight
              to your door.
            </p>
          </div>

          {/* footer links */}
          <div className="flex flex-wrap gap-6 text-sm text-muted">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition hover:text-primary"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* socials */}
          <div className="flex items-center gap-3">
            {socials.map(({ Icon, href, label }) => (
              <Link
                key={label}
                href={href}
                aria-label={label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted transition hover:border-primary hover:text-primary"
              >
                <Icon size={16} />
              </Link>
            ))}
          </div>
        </div>

        {/* bottom bar */}
        <div className="mt-10 border-t border-border pt-6 text-center text-sm text-muted">
          &copy; {new Date().getFullYear()} YummyFood. All rights reserved.
        </div>
      </div>
    </footer>
  );
}