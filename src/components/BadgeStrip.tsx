import { Award, BookOpen, Heart, MapPin, Lock } from "lucide-react";
import { useFavorites, useVisited } from "@/lib/use-favorites";
import { useLang, ui } from "@/lib/i18n";

export function BadgeStrip({ compact = false }: { compact?: boolean }) {
  const { lang } = useLang();
  const t = ui[lang].badges;
  const { firstVisit, rooms, cities } = useVisited();
  const { items } = useFavorites();

  const list = [
    { key: "start", icon: Award, earned: firstVisit, name: t.start.name, desc: t.start.desc },
    { key: "rooms", icon: BookOpen, earned: rooms.length >= 3, name: t.rooms.name, desc: t.rooms.desc },
    { key: "cities", icon: MapPin, earned: cities.length >= 5, name: t.cities.name, desc: t.cities.desc },
    { key: "keeper", icon: Heart, earned: items.length >= 3, name: t.keeper.name, desc: t.keeper.desc },
  ];

  return (
    <div>
      {!compact && (
        <h3 className="font-serif text-lg text-foreground mb-3">{t.title}</h3>
      )}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {list.map((b) => {
          const Icon = b.earned ? b.icon : Lock;
          return (
            <div
              key={b.key}
              className={
                "paper-card rounded-xl p-3 flex items-center gap-3 transition-all " +
                (b.earned ? "" : "opacity-50")
              }
              title={b.earned ? b.desc : t.locked}
            >
              <div
                className={
                  "shrink-0 w-9 h-9 rounded-full flex items-center justify-center " +
                  (b.earned ? "bg-accent/15 text-accent" : "bg-muted text-muted-foreground")
                }
              >
                <Icon size={18} />
              </div>
              <div className="min-w-0">
                <div className="text-sm font-medium text-foreground truncate">{b.name}</div>
                <div className="text-[11px] text-muted-foreground truncate">{b.desc}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
