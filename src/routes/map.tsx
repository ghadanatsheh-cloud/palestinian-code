import { createFileRoute } from "@tanstack/react-router";
import { MuseumShell } from "@/components/MuseumShell";
import { CityMap } from "@/components/CityMap";
import { useLang, ui } from "@/lib/i18n";

export const Route = createFileRoute("/map")({
  validateSearch: (search: Record<string, unknown>): { city?: string } => {
    return { city: typeof search.city === "string" ? search.city : undefined };
  },
  head: () => ({
    meta: [
      { title: "מפה אינטראקטיבית — הצופן הפלסטיני" },
      { name: "description", content: "מפת ערים אינטראקטיבית: סיפורים, חדרים מקושרים וזיכרון." },
    ],
  }),
  component: MapPage,
});

function MapPage() {
  const { lang } = useLang();
  const t = ui[lang].map;
  const { city } = Route.useSearch();

  return (
    <MuseumShell>
      <section className="max-w-5xl mx-auto px-5 py-8">
        <div className="mb-6 text-center">
          <p className="text-xs tracking-[0.3em] text-accent uppercase mb-2">{t.kicker}</p>
          <h1 className="font-serif text-3xl md:text-4xl text-foreground mb-2">{t.title}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto text-sm">{t.sub}</p>
        </div>
        <CityMap initialCity={city} />
      </section>
    </MuseumShell>
  );
}
