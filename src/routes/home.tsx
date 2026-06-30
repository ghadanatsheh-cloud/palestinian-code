import { createFileRoute, Link } from "@tanstack/react-router";
import { MuseumShell } from "@/components/MuseumShell";
import { rooms } from "@/lib/museum-data";
import { useLang, ui } from "@/lib/i18n";
import { BadgeStrip } from "@/components/BadgeStrip";
import { MapIcon, Sparkles, Utensils } from "lucide-react";

export const Route = createFileRoute("/home")({
  head: () => ({
    meta: [
      { title: "הצופן הפלסטיני — מוזיאון דיגיטלי אינטראקטיבי" },
      {
        name: "description",
        content: "מוזיאון דיגיטלי אינטראקטיבי לקריאת הזהות הפלסטינית דרך פרטי החיים היומיומיים.",
      },
      { property: "og:title", content: "הצופן הפלסטיני — מוזיאון דיגיטלי אינטראקטיבי" },
    ],
  }),
  component: Home,
});

function Home() {
  const { lang } = useLang();
  const t = ui[lang];

  return (
    <MuseumShell>
      <section className="max-w-5xl mx-auto px-5 pt-10 pb-12">
        <div className="paper-card rounded-2xl p-8 md:p-14 relative overflow-hidden">
          <div className="absolute -top-10 -start-10 text-[12rem] opacity-[0.06] select-none">🫒</div>
          <div className="absolute -bottom-12 -end-8 text-[10rem] opacity-[0.05] select-none">🔑</div>

          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 rounded-full bg-primary/15 text-primary flex items-center justify-center text-2xl">🫒</div>
            <div>
              <p className="text-[10px] tracking-[0.3em] text-accent uppercase">{t.home.kicker}</p>
              <p className="text-xs text-muted-foreground" dir="rtl" lang="ar">{t.logoTagline}</p>
            </div>
          </div>

          <h1 className="font-serif text-4xl md:text-6xl leading-tight text-foreground mb-4">
            {t.siteTitle}
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 max-w-2xl leading-relaxed mb-3">
            {t.siteSubtitle}
          </p>
          <p className="text-base text-muted-foreground max-w-2xl leading-relaxed mb-8">
            {t.home.intro}
          </p>

          <div className="flex flex-wrap gap-3 mb-4">
            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-3 text-primary-foreground font-medium shadow-sm hover:bg-primary/90 transition-colors"
            >
              <Sparkles size={16} /> {t.home.ctaStart}
            </Link>
            <Link
              to="/dishes"
              className="inline-flex items-center gap-2 rounded-lg bg-secondary px-5 py-3 text-secondary-foreground font-medium shadow-sm hover:bg-secondary/90 transition-colors"
            >
              <Utensils size={16} /> {t.home.ctaDishes}
            </Link>
            <Link
              to="/map"
              className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-3 text-accent-foreground font-medium shadow-sm hover:bg-accent/90 transition-colors"
            >
              <MapIcon size={16} /> {t.home.ctaMap}
            </Link>
          </div>

          <p className="text-sm text-muted-foreground mb-3">{t.home.helper}</p>
          <div className="flex flex-wrap gap-2">
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">{t.home.labels.click}</span>
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">{t.home.labels.begin}</span>
            <span className="text-[11px] px-2.5 py-1 rounded-full bg-secondary text-secondary-foreground">{t.home.labels.continue}</span>
          </div>
        </div>

        {/* Rooms preview */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mt-10 text-center">
          {rooms.map((r) => (
            <Link
              key={r.id}
              to="/room/$roomId"
              params={{ roomId: r.id }}
              className="paper-card rounded-xl p-2 hover:-translate-y-0.5 transition-transform"
            >
              <img
                src={r.image}
                alt={r.i18n[lang].title}
                loading="lazy"
                className="w-full aspect-[4/3] object-cover rounded-lg mb-2"
              />
              <div className="text-sm text-muted-foreground pb-1">{r.i18n[lang].title}</div>
            </Link>
          ))}
        </div>

        {/* Badges */}
        <div className="mt-10">
          <h2 className="font-serif text-2xl text-foreground mb-4">{t.home.badgesTitle}</h2>
          <BadgeStrip compact />
        </div>
      </section>
    </MuseumShell>
  );
}
