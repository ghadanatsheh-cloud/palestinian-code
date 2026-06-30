import { createFileRoute } from "@tanstack/react-router";
import { MuseumShell } from "@/components/MuseumShell";
import { useLang, ui } from "@/lib/i18n";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "عن المشروع — الشيفرة الفلسطينية" },
      { name: "description", content: "خلفية أكاديمية ومنهجية وإلهام نظري للمتحف الرقمي." },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { lang } = useLang();
  const t = ui[lang].about;

  return (
    <MuseumShell>
      <section className="max-w-3xl mx-auto px-5 py-12">
        <p className="text-xs tracking-[0.3em] text-accent uppercase mb-3">{t.kicker}</p>
        <h1 className="font-serif text-4xl mb-6">{t.title}</h1>
        <div className="paper-card rounded-2xl p-8 space-y-4 text-foreground/85 leading-relaxed">
          <p>{t.p1}</p>
          <p>{t.p2}</p>
          <p>{t.p3}</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-4 mt-6">
          <div className="paper-card rounded-xl p-5">
            <h3 className="font-serif text-lg mb-2">{t.h1}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t.h1d}</p>
          </div>
          <div className="paper-card rounded-xl p-5">
            <h3 className="font-serif text-lg mb-2">{t.h2}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{t.h2d}</p>
          </div>
        </div>
      </section>
    </MuseumShell>
  );
}
