import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { useCollection } from "@/lib/use-collection";
import { rooms } from "@/lib/museum-data";
import { useLang, ui } from "@/lib/i18n";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { BottomNav } from "./BottomNav";

export function MuseumShell({ children }: { children: ReactNode }) {
  const { items } = useCollection();
  const { lang } = useLang();
  const t = ui[lang];
  const total = rooms.length;
  const progress = Math.min(100, Math.round((items.length / total) * 100));

  return (
    <div className="min-h-screen bg-tatreez pb-20">
      <header className="border-b border-border/70 bg-background/85 backdrop-blur sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-5 py-3 flex items-center gap-4 flex-wrap">
          <Link to="/" className="flex items-center gap-2 group">
            <span className="text-2xl">🫒</span>
            <span className="font-serif text-lg leading-tight text-foreground group-hover:text-primary transition-colors">
              {t.siteTitle}
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-1 text-sm me-auto">
            <NavLink to="/home">{t.nav.home}</NavLink>
            <NavLink to="/rooms">{t.nav.rooms}</NavLink>
            <NavLink to="/map">{t.nav.map}</NavLink>
            <NavLink to="/favorites">{t.nav.favorites}</NavLink>
            <NavLink to="/about">{t.nav.about}</NavLink>
          </nav>
          <div className="md:hidden me-auto" />
          <LanguageSwitcher />
          <div className="hidden sm:flex items-center gap-3 text-xs text-muted-foreground">
            <span>{t.progress(items.length, total)}</span>
            <div className="w-20 h-1.5 rounded-full bg-muted overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </header>
      <main>{children}</main>
      <BottomNav />
    </div>
  );
}

function NavLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link
      to={to}
      className="px-3 py-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/60 transition-colors"
      activeProps={{ className: "px-3 py-1.5 rounded-md text-primary bg-secondary" }}
    >
      {children}
    </Link>
  );
}
