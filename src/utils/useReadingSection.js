import { useState } from 'react';
import { useLocation } from 'react-router-dom';

export function useReadingSection(initial, available) {
  const { pathname } = useLocation();
  const key = `structure-hub:section:${pathname}`;
  const [value, setValue] = useState(() => {
    const stored = sessionStorage.getItem(key);
    return available.find(item => String(item) === stored) ?? initial;
  });

  function choose(next) {
    setValue(next);
    sessionStorage.setItem(key, String(next));
  }
  return [value, choose];
}
