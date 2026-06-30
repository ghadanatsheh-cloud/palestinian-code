import { useState } from "react";
import type { TimelineEvent } from "@/lib/museum-data";
import { useLang, ui } from "@/lib/i18n";

export function Timeline({
  title,
  events,
  icon,
}: {
  title: string;
  events: TimelineEvent[];
  icon: string;
}) {
  const { lang } = useLang();
  const t = ui[lang].room;
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="paper-card rounded-2xl p-7 mb-6">
      <div className="flex items-baseline justify-between mb-1 gap-3 flex-wrap">
        <h2 className="font-serif text-xl">{title}</h2>
        <span className="text-xs text-muted-foreground">{t.timelineHint}</span>
      </div>

      <div className="relative mt-6 pb-2">
        {/* horizontal thin line */}
        <div
          className="absolute start-0 end-0 top-3 h-px"
          style={{ background: "color-mix(in oklab, var(--accent) 35%, transparent)" }}
          aria-hidden
        />
        <ol className="relative grid gap-4" style={{ gridTemplateColumns: `repeat(${events.length}, minmax(0,1fr))` }}>
          {events.map((ev, i) => {
            const isActive = active === i;
            return (
              <li key={i} className="flex flex-col items-center text-center">
                <button
                  onClick={() => setActive(isActive ? null : i)}
                  className="group flex flex-col items-center gap-2 focus:outline-none"
                  aria-expanded={isActive}
                >
                  <span
                    className={
                      "block w-3 h-3 rounded-full border-2 transition-all " +
                      (isActive
                        ? "scale-125 shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_18%,transparent)]"
                        : "group-hover:scale-110")
                    }
                    style={{
                      background: "var(--accent)",
                      borderColor: "color-mix(in oklab, var(--accent) 70%, var(--ink))",
                    }}
                  />
                  <span className="text-xs font-mono text-accent">{ev.year}</span>
                  <span className="text-xs leading-snug text-foreground/85 max-w-[12ch] sm:max-w-[18ch]">
                    {ev.title}
                  </span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {active !== null && (
        <div className="mt-6 paper-card rounded-xl p-5 border-s-4 animate-in fade-in slide-in-from-bottom-2 duration-300"
             style={{ borderInlineStartColor: "var(--accent)" }}>
          <div className="flex items-start gap-3">
            <div className="text-3xl" aria-hidden>{icon}</div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-mono text-accent">{events[active].year}</span>
                <span className="text-foreground font-serif">{events[active].title}</span>
              </div>
              <p className="text-sm text-foreground/85 leading-relaxed">
                {events[active].explanation}
              </p>
            </div>
            <button
              onClick={() => setActive(null)}
              className="text-xs text-muted-foreground hover:text-foreground"
              aria-label={t.close}
            >
              ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
