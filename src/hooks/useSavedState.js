import { useEffect, useState } from 'react';

export function useSavedState(key, empty, normalize) {
  const [value, setValue] = useState(() => {
    try {
      return normalize(JSON.parse(localStorage.getItem(key)));
    } catch {
      return empty;
    }
  });

  useEffect(() => {
    try {
      const serialized = JSON.stringify(value);
      if (serialized === JSON.stringify(empty)) localStorage.removeItem(key);
      else localStorage.setItem(key, serialized);
    } catch {
      // Приложение сохраняет состояние в памяти, если хранилище недоступно.
    }
  }, [key, empty, value]);

  return [value, setValue];
}
