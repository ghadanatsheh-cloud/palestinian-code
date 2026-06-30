import { createFileRoute, Link } from "@tanstack/react-router";
import { MuseumShell } from "@/components/MuseumShell";
import { useFavorites } from "@/lib/use-favorites";
import { rooms } from "@/lib/museum-data";
import { cities } from "@/lib/cities-data";
import { useLang, ui } from "@/lib/i18n";
import { BadgeStrip } from "@/components/BadgeStrip";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/favorites")({
  head: () => ({
    meta: [
      { title: "המועדפים שלי — הצופן הפלסטיני" },
      { name: "description", content: "פריטים, חדרים וערים ששמרת במסע." },
    ],
  }),
  component: FavoritesPage,
});

function FavoritesPage() {
  const { lang } = useLang();
  const t = ui[lang];
  const { items, toggle } = useFavorites();

  const favRooms = rooms.filter((r) => items.some((i) => i.kind === "room" && i.id === r.id));
  const favCities = cities.filter((c) => items.some((i) => i.kind === "city" && i.id === c.id));

  return (
    <MuseumShell>
      <section className="max-w-5xl mx-auto px-5 py-10">
        <div className="mb-8 text-center">
          <p className="text-xs tracking-[0.3em] text-accent uppercase mb-2">{t.favorites.kicker}</p>
          <h1 className="font-serif text-4xl text-foreground">{t.favorites.title}</h1>
        </div>

        <div className="mb-8">
          <BadgeStrip />
        </div>

        {items.length === 0 ? (
          <div className="paper-card rounded-2xl p-10 text-center">
            <Heart className="mx-auto mb-3 text-muted-foreground" size={32} />
            <p className="text-muted-foreground">{t.favorites.empty}</p>
            <div className="mt-5 flex justify-center gap-3">
              <Link to="/rooms" className="rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90">
                {t.nav.rooms}
              </Link>
              <Link to="/map" className="rounded-lg border border-border px-4 py-2 text-sm hover:bg-secondary/60">
                {t.nav.map}
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {favRooms.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl mb-3">{t.favorites.rooms}</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {favRooms.map((r) => (
                    <div key={r.id} className="paper-card rounded-xl overflow-hidden">
                      <img src={r.image} alt={r.i18n[lang].title} className="w-full aspect-[4/3] object-cover" />
                      <div className="p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-serif text-lg">{r.i18n[lang].title}</h3>
                          <button
                            onClick={() => toggle({ kind: "room", id: r.id })}
                            className="text-accent hover:text-accent/70"
                            aria-label={t.favorites.remove}
                          >
                            <Heart size={18} fill="currentColor" />
                          </button>
                        </div>
                        <Link
                          to="/room/$roomId"
                          params={{ roomId: r.id }}
                          className="text-xs text-primary hover:underline"
                        >
                          {t.rooms.enter} →
                        </Link>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {favCities.length > 0 && (
              <div>
                <h2 className="font-serif text-2xl mb-3">{t.favorites.cities}</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {favCities.map((c) => (
                    <div key={c.id} className="paper-card rounded-xl p-4">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="font-serif text-lg">{c.i18n[lang].name}</h3>
                        <button
                          onClick={() => toggle({ kind: "city", id: c.id })}
                          className="text-accent hover:text-accent/70"
                          aria-label={t.favorites.remove}
                        >
                          <Heart size={18} fill="currentColor" />
                        </button>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">{c.i18n[lang].desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </section>
    </MuseumShell>
  );
}
