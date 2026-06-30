import { createFileRoute, Link } from "@tanstack/react-router";
import { MuseumShell } from "@/components/MuseumShell";
import { useLang, ui } from "@/lib/i18n";
import { DoorOpen, MapIcon, Utensils } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "הצופן הפלסטיני — מוזיאון דיגיטלי אינטראקטיבי" },
      { name: "description", content: "מוזיאון דיגיטלי אינטראקטיבי לקריאת הזהות הפלסטינית." },
    ],
  }),
  component: Welcome,
});

function Welcome() {
  const { lang, dir } = useLang();
  const fwdArrow = dir === "rtl" ? "←" : "→";
  const t = ui[lang];
  const w = t.welcome;

  return (
    <MuseumShell>
      <section className="max-w-5xl mx-auto px-5 pt-12 pb-16 text-center">
        <div className="w-16 h-16 rounded-full bg-primary/15 text-primary flex items-center justify-center text-3xl mx-auto mb-5">🫒</div>
        <p className="text-[11px] tracking-[0.3em] text-accent uppercase mb-3">{t.home.kicker}</p>
        <h1 className="font-serif text-4xl md:text-6xl leading-tight text-foreground mb-5">
          {t.siteTitle}
        </h1>
        <p className="text-lg md:text-xl text-foreground/80 max-w-2xl mx-auto leading-relaxed mb-4">
          {t.siteSubtitle}
        </p>
        <p className="text-base text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-10">
          {w.guide}
        </p>

        <div className="grid sm:grid-cols-3 gap-5 max-w-5xl mx-auto">
          <Link
            to="/rooms"
            className="paper-card rounded-2xl p-8 group hover:-translate-y-1 transition-transform text-start"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/15 text-primary flex items-center justify-center mb-4">
              <DoorOpen size={24} />
            </div>
            <h2 className="font-serif text-2xl text-foreground mb-2">{w.roomsTitle}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{w.roomsDesc}</p>
            <span className="text-sm text-primary font-medium group-hover:underline">{w.enter} {fwdArrow}</span>
          </Link>

          <Link
            to="/map"
            className="paper-card rounded-2xl p-8 group hover:-translate-y-1 transition-transform text-start"
          >
            <div className="w-12 h-12 rounded-xl bg-accent/15 text-accent flex items-center justify-center mb-4">
              <MapIcon size={24} />
            </div>
            <h2 className="font-serif text-2xl text-foreground mb-2">{w.mapTitle}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{w.mapDesc}</p>
            <span className="text-sm text-accent font-medium group-hover:underline">{w.enter} {fwdArrow}</span>
          </Link>

          <Link
            to="/dishes"
            className="paper-card rounded-2xl p-8 group hover:-translate-y-1 transition-transform text-start"
          >
            <div className="w-12 h-12 rounded-xl bg-secondary/15 text-secondary-foreground flex items-center justify-center mb-4">
              <Utensils size={24} />
            </div>
            <h2 className="font-serif text-2xl text-foreground mb-2">{w.dishesTitle}</h2>
            <p className="text-sm text-muted-foreground leading-relaxed mb-4">{w.dishesDesc}</p>
            <span className="text-sm text-secondary-foreground font-medium group-hover:underline">{w.enter} {fwdArrow}</span>
          </Link>
        </div>

        <div className="mt-8">
          <Link to="/home" className="text-sm text-muted-foreground hover:text-foreground underline">
            {w.skip}
          </Link>
        </div>
      </section>
    </MuseumShell>
  );
}
