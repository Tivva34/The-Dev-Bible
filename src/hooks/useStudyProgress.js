import { useCallback, useMemo, useState } from "react";

const STORAGE_KEY = "dev-bible-studied-ids";

function readStoredIds() {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return [];
    }

    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return [...new Set(parsed.filter((item) => typeof item === "string" && item.length > 0))];
  } catch {
    return [];
  }
}

function writeStoredIds(ids) {
  try {
    if (typeof window === "undefined" || !window.localStorage) {
      return;
    }

    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids));
  } catch {
    return;
  }
}

export function useStudyProgress() {
  const [studiedIds, setStudiedIds] = useState(readStoredIds);

  const studiedSet = useMemo(() => new Set(studiedIds), [studiedIds]);

  const isStudied = useCallback(
    (id) => Boolean(id && studiedSet.has(id)),
    [studiedSet],
  );

  const toggleStudied = useCallback((id) => {
    if (!id) return;

    setStudiedIds((current) => {
      const next = current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id];

      writeStoredIds(next);
      return next;
    });
  }, []);

  return {
    studiedIds,
    isStudied,
    toggleStudied,
    studiedCount: studiedIds.length,
  };
}
