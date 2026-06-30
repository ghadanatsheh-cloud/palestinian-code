import { createFileRoute, Link } from "@tanstack/react-router";
import { MuseumShell } from "@/components/MuseumShell";
import { dishes } from "@/lib/dishes-data";
import { cities } from "@/lib/cities-data";
import { useLang, ui } from "@/lib/i18n";
import { useFavorites } from "@/lib/use-favorites";
import { Heart } from "lucide-react";

export const Route = createFileRoute("/dishes")({
  head: () => ({
    meta: [
      { title: "המטבח הפלסטיני" },
      { name: "description", content: "מנות וטעמים." },
    ],
  }),
  component: DishesPage,
});

function DishesPage() {
  const { lang, dir } = useLang();
  const fwdArrow = dir === "rtl" ? "←" : "→";
  const t = ui[lang];
  const { has, toggle } = useFavorites();

  return (
    <MuseumShell>
      <section className="max-w-6xl mx-auto px-5 py-10">
        <div className="mb-8 text-center">
          <p className="text-xs tracking-[0.3em] text-accent uppercase mb-3">{t.dishes.kicker}</p>
          <h1 className="font-serif text-4xl text-foreground mb-2">{t.dishes.title}</h1>
          <p className="text-muted-foreground max-w-2xl mx-auto">{t.dishes.sub}</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {dishes.map((dish) => {
            const fav = has({ kind: "dish", id: dish.id });
            const city = cities.find((c) => c.id === dish.citySlug);
            const cityName = city ? city.i18n[lang].name : "";
            
            return (
              <article
                key={dish.id}
                className="paper-card rounded-2xl overflow-hidden flex flex-col group transition-transform hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative">
                  <img
                    src={dish.image}
                    alt={dish.name[lang]}
                    loading="lazy"
                    className="w-full aspect-[4/3] object-cover"
                  />
                  <button
                    onClick={() => toggle({ kind: "dish", id: dish.id })}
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
                  <h2 className="font-serif text-2xl text-foreground mb-2">{dish.name[lang]}</h2>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-1">
                    {dish.desc[lang]}
                  </p>
                  <Link
                    to="/map"
                    search={{ city: dish.citySlug }}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90 transition-colors self-start"
                  >
                    {t.dishes.from} {cityName} <span aria-hidden>{fwdArrow}</span>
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
