import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arunashree S | ML & AI Portfolio",
  description:
    "Portfolio of Arunashree S – Machine Learning Data Associate specializing in video annotation, ML data quality, and AI workflows.",
};

const navItems = [
  { href: "/", label: "home" },
  { href: "/skills", label: "skills" },
  { href: "/work", label: "experience" },
  { href: "/projects", label: "projects" },
  { href: "/blog", label: "learning log" },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <div className="brand">
            <div className="brand-mark">AS</div>
            <div className="brand-text-wrap">
              <span className="brand-name">arunashree s</span>
              <span className="brand-role">
                machine learning data associate · ai &amp; training
              </span>
            </div>
          </div>
          <nav className="nav">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
            <a
              href="https://github.com/arunashree2002"
              className="nav-link nav-github"
              target="_blank"
            >
              github
            </a>
          </nav>
        </header>
        <main className="main-shell">{children}</main>
        <footer className="site-footer">
          <span>© {new Date().getFullYear()} · arunashree s</span>
          <span>•</span>
          <span>
            <a
              href="https://github.com/arunashree2002"
              target="_blank"
              style={{ textDecoration: "none", color: "#4c1d95" }}
            >
              github
            </a>{" "}
            ·{" "}
            <a
              href="https://www.linkedin.com/in/arunashree-s-ai-mlassociate/"
              target="_blank"
              style={{ textDecoration: "none", color: "#4c1d95" }}
            >
              linkedin
            </a>
          </span>
        </footer>
      </body>
    </html>
  );
}
