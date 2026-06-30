import { createFileRoute, Link } from "@tanstack/react-router";
import { MuseumShell } from "@/components/MuseumShell";
import { rooms } from "@/lib/museum-data";
import { useLang, ui } from "@/lib/i18n";
import { useFavorites } from "@/lib/use-favorites";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      { title: "החדרים — הצופן הפלסטיני" },
      { name: "description", content: "שישה חדרים תרבותיים: אדמה, זיכרון, משפחה, כבוד, חינוך והגירה." },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  const { lang, dir } = useLang();
  const fwdArrow = dir === "rtl" ? "←" : "→";
  const t = ui[lang];
  const { has, toggle } = useFavorites();

  return (
    <MuseumShell>
      <section className="max-w-6xl mx-auto px-5 py-10">
        <div className="mb-8 text-center">
          <p className="text-xs tracking-[0.3em] text-accent uppercase mb-3">{t.rooms.kicker}</p>
          <h1 className="font-serif text-4xl text-foreground mb-2">{t.rooms.title}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t.rooms.sub}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {rooms.map((room) => {
            const data = room.i18n[lang];
            const fav = has({ kind: "room", id: room.id });
            return (
              <article
                key={room.id}
                className="paper-card rounded-2xl overflow-hidden flex flex-col group transition-transform hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative">
                  <img
                    src={room.image}
                    alt={data.title}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <button
                    onClick={() => toggle({ kind: "room", id: room.id })}
                    className={
                      "absolute top-3 end-3 w-9 h-9 rounded-full bg-background/85 backdrop-blur flex items-center justify-center transition-colors " +
                      (fav ? "text-accent" : "text-muted-foreground hover:text-accent")
                    }
                    aria-label={fav ? t.room.removeFav : t.room.addFav}
                  >
                    <Heart size={18} fill={fav ? "currentColor" : "none"} />
                  </button>
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <h2 className="font-serif text-2xl text-foreground mb-2">{data.title}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                    {data.shortDesc}
                  </p>
                  <Link
                    to="/room/$roomId"
                    params={{ roomId: room.id }}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90 transition-colors self-start"
                  >
                    {t.rooms.enter} <span aria-hidden>{fwdArrow}</span>
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </MuseumShell>
  );
}
