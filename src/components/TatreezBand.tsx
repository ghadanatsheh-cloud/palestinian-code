type Region = { bg: string; t: string[] };

const REGIONS: Record<string, Region> = {
  galilee: { bg: "#15131f", t: ["#c0392b", "#d4a017", "#3f7a34", "#e8e0d0"] },
  bethlehem: { bg: "#1a1320", t: ["#b8862b", "#7a2e2e", "#d4a017", "#c0392b"] },
  haifa: { bg: "#f3ead8", t: ["#3f7a34", "#7a2e2e", "#b8862b"] },
  jenin: { bg: "#f5efe2", t: ["#7a2e2e", "#9c3d2e", "#3f7a34"] },
  nablus: { bg: "#f3ead8", t: ["#2f7a34", "#c0392b", "#1f5a2a"] },
  ramallah: { bg: "#fbf6ec", t: ["#8a1f1f", "#c0392b", "#5a1414"] },
  jaffa: { bg: "#1c130d", t: ["#c0392b", "#d4a017", "#8a4a2b"] },
  hebron: { bg: "#f3ead8", t: ["#a01f1f", "#3f7a34", "#7a2e2e"] },
  gaza: { bg: "#0f1228", t: ["#6b3f6b", "#c0392b", "#d4a017", "#e8e0d0"] },
  jerusalem: { bg: "#f0e6cf", t: ["#7a2e2e", "#b8862b", "#3f5a34"] },
  beersheba: { bg: "#141414", t: ["#c0392b", "#3f7a34", "#d4a017", "#e8e0d0"] },
  default: { bg: "#f3ead8", t: ["#7a2e2e", "#3f7a34", "#b8862b"] },
};

const CITY_REGION: Record<string, string> = {
  safed: "galilee", tiberias: "galilee", akka: "galilee",
  haifa: "haifa", jenin: "jenin", nablus: "nablus", ramallah: "ramallah",
  jerusalem: "jerusalem", bethlehem: "bethlehem", hebron: "hebron",
  jaffa: "jaffa", gaza: "gaza", khanyounis: "gaza", rafah: "gaza", beersheba: "beersheba",
};

function hashId(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
  return h;
}

// Build an 11x11 symmetric cross-stitch motif grid; cell value = thread color index or -1 (empty).
function motifGrid(variant: number): number[][] {
  const N = 11;
  const c = 5;
  const g: number[][] = Array.from({ length: N }, () => Array(N).fill(-1));
  const set = (x: number, y: number, v: number) => {
    if (x >= 0 && x < N && y >= 0 && y < N) {
      g[y][x] = v; g[y][N - 1 - x] = v; g[x][y] = v;
      g[N - 1 - x][y] = v; g[N - 1 - y][N - 1 - x] = v;
    }
  };
  for (let i = -2; i <= 2; i++) { set(c + i, c, 0); set(c, c + i, 0); }
  set(c + 1, c + 1, 1); set(c - 1, c - 1, 1); set(c + 2, c + 2, 1); set(c - 2, c - 2, 1);
  if (variant === 0) {
    for (let i = 0; i <= 4; i++) set(c - i, c - (4 - i), 2);
    set(0, c, 1); set(c, 0, 1);
  } else if (variant === 1) {
    for (let i = 0; i <= 4; i++) { set(c - i, c - (4 - i), 2); set(c - i, c - (3 - i), 1); }
    set(1, 1, 2); set(0, 0, 2);
  } else if (variant === 2) {
    for (let i = 1; i <= 4; i++) set(c - i, c - i, 2);
    set(c - 4, c, 1); set(c, c - 4, 1); set(1, c, 2); set(c, 1, 2);
  } else {
    for (let y = 0; y < N; y++) g[y][c] = 0;
    for (let y = 1; y < N; y += 2) { set(c - 1, y, 1); set(c - 2, y, 2); }
  }
  return g;
}

export function TatreezBand({ id, className = "" }: { id: string; className?: string }) {
  const reg = REGIONS[CITY_REGION[id] || "default"] || REGIONS.default;
  const t = reg.t;
  const col = (i: number) => t[((i % t.length) + t.length) % t.length];
  const seed = hashId(id);
  const variant = seed % 4;
  const g = motifGrid(variant);
  const N = g.length;
  const u = 2;
  const paths: string[] = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const v = g[y][x];
      if (v >= 0) {
        const cc = col(v);
        const x0 = x * u, y0 = y * u;
        paths.push(
          `M${x0 + 0.35} ${y0 + 0.35} L${x0 + u - 0.35} ${y0 + u - 0.35} M${x0 + u - 0.35} ${y0 + 0.35} L${x0 + 0.35} ${y0 + u - 0.35}|${cc}`
        );
      }
    }
  }
  const tile = N * u;
  const pid = `tatreez-${seed}`;
  return (
    <svg
      className={className}
      preserveAspectRatio="xMidYMid"
      viewBox={`0 0 ${tile * 6} ${tile}`}
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <rect width={tile * 6} height={tile} fill={reg.bg} />
      <defs>
        <pattern id={pid} width={tile} height={tile} patternUnits="userSpaceOnUse">
          {paths.map((p, i) => {
            const [d, cc] = p.split("|");
            return <path key={i} d={d} stroke={cc} strokeWidth={0.7} strokeLinecap="round" />;
          })}
        </pattern>
      </defs>
      <rect width={tile * 6} height={tile} fill={`url(#${pid})`} />
    </svg>
  );
}
