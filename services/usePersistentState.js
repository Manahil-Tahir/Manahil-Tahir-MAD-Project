import { useCallback, useEffect, useRef, useState } from 'react';
import { loadJSON, saveJSON } from './storage';

// Shared hook used by every context (cart, wishlist, orders, profile).
// - Loads saved data once, then marks itself hydrated.
// - Nothing is written before loading has finished (no overwriting with defaults).
// - Writes are queued, so they reach storage in the same order they were made.
export function usePersistentState(key, defaultValue, normalize) {
  const [value, setValue] = useState(defaultValue);
  const [hydrated, setHydrated] = useState(false);
  const valueRef = useRef(defaultValue);
  const hydratedRef = useRef(false);
  const queueRef = useRef(Promise.resolve(true));

  useEffect(() => {
    let alive = true;
    loadJSON(key, null).then((saved) => {
      if (!alive) return;
      let next = defaultValue;
      if (saved !== null) {
        try {
          next = normalize ? normalize(saved) : saved;
        } catch (e) {
          next = defaultValue;
        }
      }
      valueRef.current = next;
      hydratedRef.current = true;
      setValue(next);
      setHydrated(true);
    });
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const getValue = useCallback(() => valueRef.current, []);
  const isHydrated = useCallback(() => hydratedRef.current, []);

  // commit(next): updates state immediately and saves in the background.
  // commit(next, { requireSaved: true }): saves first and only updates state
  // when the save succeeded. Resolves to true/false.
  const commit = useCallback(
    (next, options = {}) => {
      if (!hydratedRef.current) return Promise.resolve(false);
      if (!options.requireSaved) {
        valueRef.current = next;
        setValue(next);
      }
      const job = queueRef.current.then(() => saveJSON(key, next));
      queueRef.current = job;
      return job.then((ok) => {
        if (options.requireSaved && ok) {
          valueRef.current = next;
          setValue(next);
        }
        return ok;
      });
    },
    [key]
  );

  return { value, hydrated, getValue, isHydrated, commit };
}
