import { useState, useEffect } from 'react';

/**
 * Custom Hook: useDebounce
 * Verzögert einen Wert um eine bestimmte Zeit
 * 
 * @param value - Der zu verzögernde Wert
 * @param delay - Verzögerung in Millisekunden (default: 500ms)
 * @returns Der verzögerte Wert
 * 
 * Beispiel:
 * const [searchQuery, setSearchQuery] = useState('');
 * const debouncedQuery = useDebounce(searchQuery, 500);
 * 
 * // API Call wird nur ausgeführt wenn User 500ms nicht mehr tippt
 * useEffect(() => {
 *   if (debouncedQuery) {
 *     searchAPI(debouncedQuery);
 *   }
 * }, [debouncedQuery]);
 */
export function useDebounce<T>(value: T, delay: number = 500): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);

  useEffect(() => {
    // Timer setzen
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cleanup: Timer löschen wenn value sich ändert
    return () => {
      clearTimeout(timer);
    };
  }, [value, delay]);

  return debouncedValue;
}