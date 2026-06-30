import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Heart } from "lucide-react";
import { MuseumShell } from "@/components/MuseumShell";
import { Timeline } from "@/components/Timeline";
import { getRoom, rooms } from "@/lib/museum-data";

import { useFavorites, useVisited } from "@/lib/use-favorites";
import { getActivities } from "@/lib/room-activities";
import { useLang, ui } from "@/lib/i18n";

export const Route = createFileRoute("/room/$roomId")({
  head: ({ params }) => {
    const room = getRoom(params.roomId);
    return {
      meta: [
        { title: `${room?.i18n.he.title ?? "חדר"} — הצופן הפלסטיני` },
        { name: "description", content: room?.i18n.he.shortDesc ?? "חדר במוזיאון." },
      ],
    };
  },
  component: RoomPage,
  notFoundComponent: () => <NotFound />,
});

function NotFound() {
  return (
    <MuseumShell>
      <div className="max-w-xl mx-auto px-5 py-20 text-center">
        <h1 className="font-serif text-3xl mb-3">404</h1>
        <Link to="/rooms" className="text-primary underline">→ Rooms</Link>
      </div>
    </MuseumShell>
  );
}

function RoomPage() {
  const { roomId } = Route.useParams();
  const room = getRoom(roomId);
  const { has: hasFav, toggle: toggleFav } = useFavorites();
  const { visitRoom } = useVisited();
  const navigate = useNavigate();
  const { lang, dir } = useLang();
  const t = ui[lang].room;
  const [choice, setChoice] = useState<number | null>(null);
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    if (room) visitRoom(room.id);
    setShowIntro(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [roomId]);

  if (!room) return <NotFound />;

  const data = room.i18n[lang];
  const backArrow = dir === "rtl" ? "→" : "←";
  const fwdArrow = dir === "rtl" ? "←" : "→";
  const fav = hasFav({ kind: "room", id: room.id });
  const idx = rooms.findIndex((r) => r.id === room.id);
  const prev = rooms[idx - 1];
  const next = rooms[idx + 1];
  const activities = getActivities(room.id, lang);

  return (
    <MuseumShell>
      {showIntro && activities.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="paper-card rounded-2xl p-7 max-w-lg w-full max-h-[85vh] overflow-y-auto animate-in zoom-in-95 duration-300">
            <div className="text-5xl text-center mb-3" aria-hidden>{room.icon}</div>
            <h2 className="font-serif text-2xl text-center mb-5">{t.activitiesTitle}</h2>
            <div className="space-y-3 mb-6">
              {activities.map((a, i) => (
                <div key={i} className="rounded-xl border border-border bg-card p-4">
                  <div className="text-[10px] uppercase tracking-widest text-accent mb-1">
                    {String(i + 1).padStart(2, "0")}
                  </div>
                  <div className="text-sm text-foreground/90 leading-relaxed">{a}</div>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowIntro(false)}
              className="w-full rounded-lg bg-primary text-primary-foreground px-5 py-3 hover:bg-primary/90 transition-colors"
            >
              {t.startExploring}
            </button>
          </div>
        </div>
      )}
      <article className="max-w-3xl mx-auto px-5 py-10 animate-in fade-in duration-500">
        <Link to="/rooms" className="text-sm text-muted-foreground hover:text-foreground">
          ← {t.back}
        </Link>

        <header className="mt-4 mb-6">
          <p className="text-xs tracking-[0.3em] text-accent uppercase mb-2">
            {t.of(idx + 1, rooms.length)}
          </p>
          <div className="flex items-start justify-between gap-3">
            <h1 className="font-serif text-4xl md:text-5xl text-foreground mb-2">{data.title}</h1>
            <button
              onClick={() => toggleFav({ kind: "room", id: room.id })}
              className={
                "shrink-0 mt-2 w-10 h-10 rounded-full flex items-center justify-center transition-colors " +
                (fav ? "bg-accent/15 text-accent" : "bg-card border border-border text-muted-foreground hover:text-accent")
              }
              aria-label={fav ? t.removeFav : t.addFav}
              title={fav ? t.removeFav : t.addFav}
            >
              <Heart size={18} fill={fav ? "currentColor" : "none"} />
            </button>
          </div>
        </header>

        <div className="paper-card rounded-2xl overflow-hidden mb-6">
          <img
            src={room.image}
            alt={data.title}
            width={1024}
            height={768}
            loading="lazy"
            className="w-full h-auto block"
          />
        </div>

        <div className="paper-card rounded-2xl p-6 flex items-center gap-5 mb-6">
          <div className="text-5xl" aria-hidden>{room.icon}</div>
          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground mb-1">
              {t.object}
            </div>
            <div className="font-serif text-2xl">{data.object}</div>
          </div>
        </div>

        <section className="paper-card rounded-2xl p-7 mb-6">
          <h2 className="font-serif text-xl mb-3">{t.explanation}</h2>
          {data.explanation.split("\n\n").map((p, i) => (
            <p key={i} className="text-foreground/85 leading-relaxed mb-3 last:mb-0">{p}</p>
          ))}
        </section>



        <Timeline title={data.timelineTitle} events={data.timeline} icon={room.icon} />

        {room.quran && (
          <section className="paper-card rounded-2xl p-7 mb-6">
            <h2 className="font-serif text-xl mb-4">{t.quran}</h2>
            <div className="space-y-4" dir="rtl" lang="ar">
              {room.quran.map((q, i) => (
                <div key={i} className="border-s-2 ps-4" style={{ borderInlineStartColor: "var(--accent)" }}>
                  <div className="text-xs text-muted-foreground mb-1">{q.intro}</div>
                  <p className="font-serif text-lg leading-loose text-foreground">{q.verse}</p>
                  <div className="text-xs text-accent mt-1">{q.ref}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        <section className="paper-card rounded-2xl p-7 mb-6">
          <h2 className="font-serif text-xl mb-4">{data.question}</h2>
          <div className="grid sm:grid-cols-2 gap-2">
            {data.options.map((opt, i) => {
              const selected = choice === i;
              return (
                <button
                  key={i}
                  onClick={() => setChoice(i)}
                  className={
                    "text-start px-4 py-3 rounded-lg border transition-all " +
                    (selected
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-card hover:border-primary/50 hover:bg-secondary/40")
                  }
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </section>

        {choice !== null && (
          <section
            className="paper-card rounded-2xl p-7 mb-6 animate-in fade-in slide-in-from-bottom-2 duration-500 border-s-4"
            style={{ borderInlineStartColor: "var(--accent)" }}
          >
            <h2 className="font-serif text-xl mb-3">{t.feedback}</h2>
            <p className="text-foreground/85 leading-relaxed">{data.options[choice].feedback}</p>
          </section>
        )}

        <div className="flex flex-wrap items-center gap-3 mt-8">
          <button
            onClick={() => toggleFav({ kind: "room", id: room.id })}
            className={
              "inline-flex items-center gap-2 rounded-lg px-5 py-2.5 transition-colors " +
              (fav
                ? "bg-accent/15 text-accent border border-accent/40"
                : "bg-accent text-accent-foreground hover:bg-accent/90")
            }
          >
            <Heart size={16} fill={fav ? "currentColor" : "none"} />
            {fav ? t.removeFav : t.addFav}
          </button>

          <div className="flex gap-3 ms-auto">
            {prev && (
              <button
                onClick={() => navigate({ to: "/room/$roomId", params: { roomId: prev.id } })}
                className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-5 py-2.5 hover:bg-secondary/60 transition-colors"
              >
                <span aria-hidden>{backArrow}</span> {t.prev}: {prev.i18n[lang].title}
              </button>
            )}
            {next && (
              <button
                onClick={() => navigate({ to: "/room/$roomId", params: { roomId: next.id } })}
                className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-5 py-2.5 hover:bg-primary/90 transition-colors"
              >
                {t.next}: {next.i18n[lang].title} <span aria-hidden>{fwdArrow}</span>
              </button>
            )}
          </div>
        </div>
      </article>
    </MuseumShell>
  );
}
