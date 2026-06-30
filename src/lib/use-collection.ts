import { useEffect, useState, useCallback } from "react";

const KEY = "palestinian-code-collection-v2";

function read(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const v = localStorage.getItem(KEY);
    return v ? (JSON.parse(v) as string[]) : [];
  } catch {
    return [];
  }
}

export function useCollection() {
  const [items, setItems] = useState<string[]>([]);

  useEffect(() => {
    setItems(read());
    const onStorage = () => setItems(read());
    window.addEventListener("storage", onStorage);
    window.addEventListener("collection-changed", onStorage);
    return () => {
      window.removeEventListener("storage", onStorage);
      window.removeEventListener("collection-changed", onStorage);
    };
  }, []);

  const collect = useCallback((roomId: string) => {
    const current = read();
    if (current.includes(roomId)) return;
    const next = [...current, roomId];
    localStorage.setItem(KEY, JSON.stringify(next));
    setItems(next);
    window.dispatchEvent(new Event("collection-changed"));
  }, []);

  const toggle = useCallback((roomId: string) => {
    const current = read();
    const next = current.includes(roomId)
      ? current.filter((id) => id !== roomId)
      : [...current, roomId];
    localStorage.setItem(KEY, JSON.stringify(next));
    setItems(next);
    window.dispatchEvent(new Event("collection-changed"));
  }, []);

  const has = useCallback((roomId: string) => items.includes(roomId), [items]);

  return { items, collect, toggle, has };
}
