import { ReactNode, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useHeaderScroll } from "@/hooks/useHeaderScroll";
import { SITE_DATA } from "@/constants/site";
import { Phone, MapPin, Menu, X } from "lucide-react";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const scrolled = useHeaderScroll();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/servizi", label: "Servizi" },
    { to: "/contatti", label: "Contatti" },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen flex flex-col">
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out ${
          scrolled
            ? "bg-background/95 backdrop-blur-sm shadow-sm border-b border-border"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <Link to="/" className="flex flex-col">
              <span className="text-lg font-semibold text-foreground font-serif">
                {SITE_DATA.headerName}
              </span>
              <span className="text-xs text-muted-foreground hidden sm:block">
                Psicologa Psicoterapeuta
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`link-animated text-sm tracking-wide transition-colors duration-200 ${
                    isActive(link.to)
                      ? "text-foreground font-medium"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={SITE_DATA.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg cta-gradient text-primary-foreground transition-opacity duration-200 hover:opacity-90"
              >
                <Phone className="w-3.5 h-3.5" />
                Chiama ora
              </a>
            </nav>

            <button
              className="md:hidden p-2 text-foreground"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Apri menu di navigazione"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {mobileOpen && (
            <nav className="md:hidden pb-6 flex flex-col gap-4 border-t border-border pt-4 bg-background/95 backdrop-blur-sm">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMobileOpen(false)}
                  className={`text-sm ${
                    isActive(link.to) ? "text-foreground font-medium" : "text-muted-foreground"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
              <a
                href={SITE_DATA.phoneHref}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg cta-gradient text-primary-foreground w-fit"
              >
                <Phone className="w-3.5 h-3.5" />
                Chiama ora
              </a>
            </nav>
          )}
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="bg-secondary/50 py-16">
        <div className="container mx-auto px-6 lg:px-8 flex justify-center">
          <div className="bg-card rounded-2xl shadow-lg border border-border p-8 lg:p-10 max-w-lg w-full text-center">
            <h3 className="font-serif text-lg font-semibold text-foreground mb-1">
              {SITE_DATA.title}
            </h3>
            <p className="text-sm text-muted-foreground mb-4">Psicologa Psicoterapeuta</p>
            <div className="space-y-2 text-sm text-muted-foreground mb-6">
              <p className="flex items-center justify-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                <span>{SITE_DATA.address}</span>
              </p>
              <p className="flex items-center justify-center gap-2">
                <Phone className="w-3.5 h-3.5 text-accent flex-shrink-0" />
                <a href={SITE_DATA.phoneHref} className="link-animated hover:text-foreground">
                  {SITE_DATA.phone}
                </a>
              </p>
              <p className="text-xs">P.IVA: {SITE_DATA.piva}</p>
            </div>
            <div className="flex justify-center gap-4 text-xs text-muted-foreground">
              <Link to="/privacy" className="link-animated hover:text-foreground">
                Privacy Policy
              </Link>
              <span aria-hidden="true">·</span>
              <Link to="/cookie" className="link-animated hover:text-foreground">
                Cookie Policy
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
