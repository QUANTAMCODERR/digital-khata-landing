
import Link from "next/link";

const APP_URL = "https://apna-digital-khata.vercel.app";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "The Problem", href: "#problem" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Features", href: "#features" },
  { label: "Product Demo", href: "#product-video" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-200 bg-white px-6 pt-14 pb-8 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 border-b border-gray-100 pb-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-xl font-bold text-white">
                K
              </div>
              <div>
                <span className="text-lg font-bold text-gray-950">
                  Digital Khata
                </span>
                <p className="text-[10px] font-medium tracking-wider text-gray-500">
                  SMARTER BUSINESS MANAGEMENT
                </p>
              </div>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-gray-500">
              Bringing customer records, credit tracking, payments, and
              AI-powered assistance together for smarter business management.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold text-gray-950">
              Explore
            </h3>

            <ul className="mt-5 space-y-3">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-gray-500 transition hover:text-emerald-600"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Account Links */}
          <div>
            <h3 className="text-sm font-bold text-gray-950">
              Your Account
            </h3>

            <ul className="mt-5 space-y-3">
              <li>
                <a
                  href={`${APP_URL}/register`}
                  className="text-sm text-gray-500 transition hover:text-emerald-600"
                >
                  Create Account
                </a>
              </li>

              <li>
                <a
                  href={`${APP_URL}/login`}
                  className="text-sm text-gray-500 transition hover:text-emerald-600"
                >
                  Sign In
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-4 pt-7 text-center sm:flex-row sm:text-left">
          <p className="text-xs text-gray-500">
            © 2026 Digital Khata. All rights reserved.
          </p>

          <p className="text-xs text-gray-500">
            Built to make everyday business management smarter.
          </p>
        </div>
      </div>
    </footer>
  );
}
