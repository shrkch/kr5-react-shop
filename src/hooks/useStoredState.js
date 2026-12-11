import { useEffect, useState } from 'react';

export function useStoredState(key, initialValue, restore) {
  const [value, setValue] = useState(() => {
    try {
      return restore(JSON.parse(localStorage.getItem(key)));
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      if (JSON.stringify(value) === JSON.stringify(initialValue)) {
        localStorage.removeItem(key);
      } else {
        localStorage.setItem(key, JSON.stringify(value));
      }
    } catch {
      // При недоступном хранилище состояние остаётся в памяти приложения.
    }
  }, [key, value, initialValue]);

  return [value, setValue];
}
