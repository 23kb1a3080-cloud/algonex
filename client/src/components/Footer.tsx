import Link from "next/link";
import { Code2, Github, Twitter, Linkedin, Youtube } from "lucide-react";

const links = {
  Platform: [
    { label: "Courses",    href: "/courses" },
    { label: "Challenges", href: "/challenges" },
    { label: "Hackathons", href: "/hackathons" },
    { label: "Certificates", href: "/certificates" },
  ],
  Company: [
    { label: "About Us",  href: "/about" },
    { label: "Careers",   href: "/careers" },
    { label: "Blog",      href: "/blog" },
    { label: "Contact",   href: "/contact" },
  ],
  Resources: [
    { label: "Documentation", href: "/docs" },
    { label: "Community",     href: "/community" },
    { label: "AlgoBot",       href: "/algobot" },
    { label: "Hiring Partners", href: "/hiring" },
  ],
  Legal: [
    { label: "Privacy Policy",  href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Refund Policy",   href: "/refunds" },
  ],
};

const socials = [
  { icon: Github,   href: "https://github.com",   label: "GitHub" },
  { icon: Twitter,  href: "https://twitter.com",  label: "Twitter" },
  { icon: Linkedin, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Youtube,  href: "https://youtube.com",  label: "YouTube" },
];

export default function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-16">

        {/* Top grid */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-12">

          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-primary to-brand-secondary flex items-center justify-center">
                <Code2 className="w-4 h-4 text-white" />
              </div>
              <span className="font-display font-bold text-xl gradient-text">Algonexz</span>
            </Link>
            <p className="text-sm text-gray-500 leading-relaxed mb-5">
              India&apos;s Next Generation Developer Ecosystem.
              Learn, build, compete, and get hired.
            </p>
            <div className="flex gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="w-8 h-8 bg-white border border-gray-200 rounded-lg flex items-center justify-center text-gray-500 hover:text-brand-primary hover:border-brand-primary/50 transition-all"
                >
                  <s.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Nav links */}
          {Object.entries(links).map(([section, items]) => (
            <div key={section}>
              <h4 className="text-sm font-semibold text-gray-800 mb-4">{section}</h4>
              <ul className="space-y-2.5">
                {items.map((item) => (
                  <li key={item.label}>
                    <Link
                      href={item.href}
                      className="text-sm text-gray-500 hover:text-brand-primary transition-colors"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="border-t border-gray-200 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <p>© {new Date().getFullYear()} Algonexz Technologies Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span>All systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
