import { Link } from "@tanstack/react-router";
import { Home, DoorOpen, Map, Heart, Utensils } from "lucide-react";
import { useLang, ui } from "@/lib/i18n";

export function BottomNav() {
  const { lang } = useLang();

  const t = ui[lang].nav;
  const tabs = [
    { to: "/home", label: t.home, icon: Home, exact: true },
    { to: "/rooms", label: t.rooms, icon: DoorOpen, exact: false },
    { to: "/dishes", label: t.dishes, icon: Utensils, exact: false },
    { to: "/map", label: t.map, icon: Map, exact: false },
    { to: "/favorites", label: t.favorites, icon: Heart, exact: false },
  ];
  return (
    <nav className="fixed bottom-0 inset-x-0 z-30 bg-background/95 backdrop-blur border-t border-border/70 pb-[env(safe-area-inset-bottom)]">
      <ul className="max-w-3xl mx-auto grid grid-cols-5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <li key={tab.to}>
              <Link
                to={tab.to}
                activeOptions={{ exact: tab.exact }}
                className="flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] text-muted-foreground hover:text-foreground transition-colors"
                activeProps={{ className: "flex flex-col items-center justify-center gap-1 py-2.5 text-[11px] text-primary" }}
              >
                <Icon size={20} />
                <span>{tab.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
