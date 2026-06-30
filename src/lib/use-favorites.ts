import { useCallback, useEffect, useState } from "react";

export type FavoriteKind = "room" | "city" | "dish";
export type FavoriteItem = { kind: FavoriteKind; id: string };

const FAV_KEY = "museum-favorites-v1";
const VISITED_ROOMS_KEY = "museum-visited-rooms-v1";
const VISITED_CITIES_KEY = "museum-visited-cities-v1";
const FIRST_VISIT_KEY = "museum-first-visit-v1";
const EVT = "favorites-changed";

function read<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new Event(EVT));
  } catch {}
}

function key(item: FavoriteItem) {
  return `${item.kind}:${item.id}`;
}

export function useFavorites() {
  const [items, setItems] = useState<FavoriteItem[]>([]);

  useEffect(() => {
    const sync = () => setItems(read<FavoriteItem[]>(FAV_KEY, []));
    sync();
    window.addEventListener("storage", sync);
    window.addEventListener(EVT, sync);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener(EVT, sync);
    };
  }, []);

  const has = useCallback(
    (item: FavoriteItem) => items.some((i) => key(i) === key(item)),
    [items]
  );

  const toggle = useCallback((item: FavoriteItem) => {
    const cur = read<FavoriteItem[]>(FAV_KEY, []);
    const exists = cur.some((i) => key(i) === key(item));
    const next = exists ? cur.filter((i) => key(i) !== key(item)) : [...cur, item];
    write(FAV_KEY, next);
    setItems(next);
  }, []);

  return { items, has, toggle };
}

export function useVisited() {
  const [rooms, setRooms] = useState<string[]>([]);
  const [citiesV, setCitiesV] = useState<string[]>([]);
  const [firstVisit, setFirstVisit] = useState(false);

  useEffect(() => {
    const sync = () => {
      setRooms(read<string[]>(VISITED_ROOMS_KEY, []));
      setCitiesV(read<string[]>(VISITED_CITIES_KEY, []));
      setFirstVisit(read<boolean>(FIRST_VISIT_KEY, false));
    };
    sync();
    // mark first visit
    if (!read<boolean>(FIRST_VISIT_KEY, false)) {
      write(FIRST_VISIT_KEY, true);
      setFirstVisit(true);
    }
    window.addEventListener(EVT, sync);
    return () => window.removeEventListener(EVT, sync);
  }, []);

  const visitRoom = useCallback((id: string) => {
    const cur = read<string[]>(VISITED_ROOMS_KEY, []);
    if (cur.includes(id)) return;
    write(VISITED_ROOMS_KEY, [...cur, id]);
    setRooms([...cur, id]);
  }, []);

  const visitCity = useCallback((id: string) => {
    const cur = read<string[]>(VISITED_CITIES_KEY, []);
    if (cur.includes(id)) return;
    write(VISITED_CITIES_KEY, [...cur, id]);
    setCitiesV([...cur, id]);
  }, []);

  return { rooms, cities: citiesV, firstVisit, visitRoom, visitCity };
}
