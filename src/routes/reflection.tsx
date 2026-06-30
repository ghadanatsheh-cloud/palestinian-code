import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MuseumShell } from "@/components/MuseumShell";
import { rooms } from "@/lib/museum-data";
import { useLang, ui } from "@/lib/i18n";

export const Route = createFileRoute("/reflection")({
  head: () => ({
    meta: [
      { title: "خلاصة الرحلة — الشيفرة الفلسطينية" },
      { name: "description", content: "تأمل أخير: ما هي الشيفرة الأكثر مركزية بالنسبة لك؟" },
    ],
  }),
  component: ReflectionPage,
});

function ReflectionPage() {
  const { lang } = useLang();
  const t = ui[lang];
  const [pick, setPick] = useState<string | null>(null);

  const options = rooms.map((r) => r.i18n[lang].title);

  return (
    <MuseumShell>
      <section className="max-w-3xl mx-auto px-5 py-12">
        <div className="paper-card rounded-2xl p-10">
          <p className="text-xs tracking-[0.3em] text-accent uppercase mb-3">{t.reflection.kicker}</p>
          <h1 className="font-serif text-4xl text-foreground mb-5">{t.reflection.title}</h1>
          <p className="text-foreground/85 leading-relaxed mb-8">{t.reflection.body}</p>

          <h2 className="font-serif text-xl mb-4">{t.reflection.q}</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-6">
            {options.map((opt) => {
              const selected = pick === opt;
              return (
                <button
                  key={opt}
                  onClick={() => setPick(opt)}
                  className={
                    "px-4 py-3 rounded-lg border transition-all " +
                    (selected
                      ? "border-primary bg-primary/10 text-foreground"
                      : "border-border bg-card hover:border-primary/50 hover:bg-secondary/40")
                  }
                >
                  {opt}
                </button>
              );
            })}
          </div>

          {pick && (
            <div className="rounded-xl border border-accent/40 bg-accent/10 p-5 animate-in fade-in slide-in-from-bottom-2 duration-500">
              <p className="text-foreground/90 leading-relaxed">{t.reflection.thanks(pick)}</p>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/collection" className="rounded-lg border border-border px-4 py-2 hover:bg-secondary/60 transition-colors">
              {t.reflection.toCollection}
            </Link>
            <Link to="/about" className="rounded-lg border border-border px-4 py-2 hover:bg-secondary/60 transition-colors">
              {t.reflection.toAbout}
            </Link>
            <Link to="/map" className="rounded-lg bg-primary text-primary-foreground px-4 py-2 hover:bg-primary/90 transition-colors ms-auto">
              {t.reflection.toMap}
            </Link>
          </div>
        </div>
      </section>
    </MuseumShell>
  );
}
