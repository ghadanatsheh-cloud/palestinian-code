import { createFileRoute, Link } from "@tanstack/react-router";
import { MuseumShell } from "@/components/MuseumShell";
import { rooms } from "@/lib/museum-data";
import { useCollection } from "@/lib/use-collection";
import { useLang, ui } from "@/lib/i18n";

export const Route = createFileRoute("/collection")({
  head: () => ({
    meta: [
      { title: "مجموعتي — الشيفرة الفلسطينية" },
      { name: "description", content: "الرموز الثقافية الستة التي جمعتها في رحلتك بالمتحف." },
    ],
  }),
  component: CollectionPage,
});

function CollectionPage() {
  const { has, items } = useCollection();
  const { lang } = useLang();
  const t = ui[lang];

  return (
    <MuseumShell>
      <section className="max-w-5xl mx-auto px-5 py-12">
        <div className="mb-10 text-center">
          <p className="text-xs tracking-[0.3em] text-accent uppercase mb-3">{t.collection.kicker}</p>
          <h1 className="font-serif text-4xl text-foreground mb-3">{t.collection.title}</h1>
          <p className="text-muted-foreground">{t.collection.count(items.length, rooms.length)}</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4">
          {rooms.map((room) => {
            const data = room.i18n[lang];
            const owned = has(room.id);
            return (
              <Link
                key={room.id}
                to="/room/$roomId"
                params={{ roomId: room.id }}
                className={
                  "paper-card rounded-xl p-5 text-center transition-all " +
                  (owned ? "" : "opacity-40 grayscale")
                }
              >
                <div className="text-5xl mb-3" aria-hidden>
                  {owned ? room.icon : "🔒"}
                </div>
                <div className="font-serif text-lg text-foreground">{data.object}</div>
                <div className="text-xs text-muted-foreground mt-1">{data.title}</div>
              </Link>
            );
          })}
        </div>

        {items.length === rooms.length && (
          <div className="mt-10 text-center">
            <Link
              to="/reflection"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-6 py-3 text-primary-foreground hover:bg-primary/90 transition-colors"
            >
              {t.collection.toReflection} <span aria-hidden>→</span>
            </Link>
          </div>
        )}
      </section>
    </MuseumShell>
  );
}
