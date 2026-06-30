import { useEffect, useMemo, useState } from "react";
import { cities, type City, type CityCategory } from "@/lib/cities-data";
import { useLang, ui } from "@/lib/i18n";
import { useFavorites, useVisited } from "@/lib/use-favorites";
import { rooms } from "@/lib/museum-data";
import { Link } from "@tanstack/react-router";
import { Heart, Search, X } from "lucide-react";
import mapImage from "@/assets/mapp.png";
import { useIsMobile } from "@/hooks/use-mobile";
import { TatreezBand } from "@/components/TatreezBand";

export function CityMap({ initialCity }: { initialCity?: string }) {
  const { lang, dir } = useLang();
  const fwdArrow = dir === "rtl" ? "←" : "→";
  const t = ui[lang].map;
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<CityCategory | "all">("all");
  const [openCity, setOpenCity] = useState<City | null>(null);
  const { has, toggle } = useFavorites();
  const { visitCity } = useVisited();
  const [calibrate, setCalibrate] = useState(false);
  const [lastCoord, setLastCoord] = useState<string>("");
  const isMobile = useIsMobile();
  const [activeMarker, setActiveMarker] = useState<string | null>(null);

  const handleMapClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!calibrate) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    const coord = `x: ${x.toFixed(1)}, y: ${y.toFixed(1)}`;
    console.log(coord);
    navigator.clipboard?.writeText(coord).catch(() => {});
    setLastCoord(coord);
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return cities.filter((c) => {
      const matchFilter = filter === "all" || c.categories.includes(filter);
      if (!matchFilter) return false;
      if (!q) return true;
      const fields = [c.arName, ...Object.values(c.i18n).flatMap((x) => [x.name, x.desc])];
      return fields.some((f) => f.toLowerCase().includes(q));
    });
  }, [query, filter]);

  const filterOptions: { key: CityCategory | "all"; label: string }[] = [
    { key: "all", label: t.filterAll },
    { key: "products", label: t.filters.products },
    { key: "sites", label: t.filters.sites },
    { key: "stories", label: t.filters.stories },
    { key: "culture", label: t.filters.culture },
  ];

  const open = (c: City) => {
    setOpenCity(c);
    visitCity(c.id);
  };

  useEffect(() => {
    if (!initialCity) return;
    const c = cities.find((city) => city.id === initialCity);
    if (c) {
      setOpenCity(c);
      visitCity(c.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCity]);

  return (
    <div>
      {/* Search + filters */}
      <div className="paper-card rounded-2xl p-4 mb-5">
        <div className="relative">
          <Search size={16} className="absolute top-1/2 -translate-y-1/2 start-3 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search}
            className="w-full ps-9 pe-3 py-2.5 rounded-lg bg-background border border-border focus:outline-none focus:border-primary text-sm"
            dir="auto"
          />
        </div>
        <div className="flex flex-wrap gap-1.5 mt-3">
          {filterOptions.map((o) => (
            <button
              key={o.key}
              onClick={() => setFilter(o.key)}
              className={
                "px-3 py-1.5 rounded-full text-xs border transition-colors " +
                (filter === o.key
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card text-muted-foreground border-border hover:text-foreground")
              }
            >
              {o.label}
            </button>
          ))}
        </div>
      </div>

      {/* Map canvas */}
      <div className="flex items-center gap-3 mb-2 text-xs">
        <button
          onClick={() => setCalibrate((v) => !v)}
          className={"px-3 py-1 rounded-full border " + (calibrate ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border text-muted-foreground")}
        >
          {calibrate ? "Calibration ON — click the map" : "Calibration OFF"}
        </button>
        {lastCoord && <span className="font-mono text-foreground">{lastCoord} (copied)</span>}
      </div>
      <div className="paper-card rounded-2xl p-3 mb-5">
        <div
          onClick={handleMapClick}
          className={"relative w-full rounded-xl overflow-hidden" + (calibrate ? " cursor-crosshair" : "")}
          style={{ aspectRatio: "1086 / 1448" }}
        >
          <img
            src={mapImage}
            alt="Map of historic Palestine"
            className="absolute inset-0 w-full h-full object-contain select-none"
            draggable={false}
          />

          {/* Markers */}
          {filtered.map((c) => {
            const data = c.i18n[lang];
            const fav = has({ kind: "city", id: c.id });
            return (
              <button
                key={c.id}
                onClick={() => {
                  if (isMobile && activeMarker !== c.id) {
                    setActiveMarker(c.id);
                  } else {
                    open(c);
                  }
                }}
                onMouseEnter={() => setActiveMarker(c.id)}
                onMouseLeave={() => setActiveMarker(null)}
                dir="ltr"
                className={"absolute flex flex-row items-center gap-1.5 group -translate-y-1/2" + (calibrate ? " pointer-events-none" : "")}
                style={{ left: `${c.x}%`, top: `${c.y}%`, transform: "translate(calc(-100% + 6px), -50%)" }}
                aria-label={data.name}
              >
                {(!isMobile || activeMarker === c.id) && (
                  <span className="whitespace-nowrap rounded-md bg-background/90 backdrop-blur px-1.5 py-0.5 text-[10px] text-foreground border border-border/60 shadow-sm">
                    {data.name}
                  </span>
                )}
                <span
                  className={
                    "block rounded-full ring-2 ring-background shadow-md transition-transform group-hover:scale-125 " +
                    (isMobile ? "w-2 h-2 " : "w-3 h-3 ") +
                    (fav ? "bg-accent" : "bg-primary")
                  }
                />
              </button>
            );
          })}
        </div>
        {filtered.length === 0 && (
          <p className="text-center text-sm text-muted-foreground py-6">{t.empty}</p>
        )}
      </div>



      {/* City bottom-sheet dialog */}
      {openCity && (
        <div
          className="fixed inset-0 z-40 bg-ink/40 backdrop-blur-sm flex items-end sm:items-center justify-center p-3"
          onClick={() => setOpenCity(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="paper-card rounded-2xl w-full max-w-lg p-6 animate-in slide-in-from-bottom-4 fade-in duration-300"
          >
            <div className="mb-4">
              <div className="text-center mb-2">
                <div className="text-sm font-serif text-foreground">{t.tatreezTitle}</div>
                <div className="text-[11px] text-muted-foreground">{t.tatreezMeaning}</div>
              </div>
              <TatreezBand id={openCity.id} className="w-full h-12 rounded-lg" />
            </div>
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <p className="text-xs tracking-[0.2em] text-accent uppercase mb-1">{t.kicker}</p>
                <h2 className="font-serif text-2xl text-foreground">{openCity.i18n[lang].name}</h2>
                {lang !== "ar" && (
                  <p className="text-xs text-muted-foreground mt-0.5" dir="rtl" lang="ar">{openCity.arName}</p>
                )}
              </div>
              <button onClick={() => setOpenCity(null)} className="text-muted-foreground hover:text-foreground">
                <X size={20} />
              </button>
            </div>
            <p className="text-sm text-foreground/85 leading-relaxed mb-5">
              {openCity.i18n[lang].desc}
            </p>

            {openCity.localProduct?.[lang] && (
              <div className="rounded-xl bg-secondary/40 border border-border/60 p-3 mb-2">
                <div className="text-[10px] uppercase tracking-widest text-accent mb-1">{t.localProduct}</div>
                <div className="text-sm text-foreground/90">{openCity.localProduct[lang]}</div>
              </div>
            )}
            {openCity.landmark?.[lang] && (
              <div className="rounded-xl bg-secondary/40 border border-border/60 p-3 mb-2">
                <div className="text-[10px] uppercase tracking-widest text-accent mb-1">{t.landmark}</div>
                <div className="text-sm text-foreground/90">{openCity.landmark[lang]}</div>
              </div>
            )}
            {openCity.story?.[lang] && (
              <div className="rounded-xl bg-secondary/40 border border-border/60 p-3 mb-4">
                <div className="text-[10px] uppercase tracking-widest text-accent mb-1">{t.story}</div>
                <div className="text-sm text-foreground/90 leading-relaxed">{openCity.story[lang]}</div>
              </div>
            )}

            {openCity.relatedRooms.length > 0 && (
              <div className="mb-5">
                <div className="text-xs uppercase tracking-widest text-muted-foreground mb-2">
                  {t.relatedRooms}
                </div>
                <div className="flex flex-wrap gap-2">
                  {openCity.relatedRooms.map((rid) => {
                    const r = rooms.find((x) => x.id === rid);
                    if (!r) return null;
                    return (
                      <Link
                        key={rid}
                        to="/room/$roomId"
                        params={{ roomId: rid }}
                        className="px-3 py-1.5 rounded-full text-xs bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
                      >
                        {r.i18n[lang].title}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => toggle({ kind: "city", id: openCity.id })}
                className={
                  "inline-flex items-center gap-2 rounded-lg px-4 py-2 text-sm transition-colors " +
                  (has({ kind: "city", id: openCity.id })
                    ? "bg-accent/15 text-accent border border-accent/40"
                    : "bg-accent text-accent-foreground hover:bg-accent/90")
                }
              >
                <Heart size={16} fill={has({ kind: "city", id: openCity.id }) ? "currentColor" : "none"} />
                {has({ kind: "city", id: openCity.id }) ? t.removeFav : t.addFav}
              </button>
              {openCity.relatedRooms[0] && (
                <Link
                  to="/room/$roomId"
                  params={{ roomId: openCity.relatedRooms[0] }}
                  className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm text-primary-foreground hover:bg-primary/90 transition-colors ms-auto"
                >
                  {t.cityCta} {fwdArrow}
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
