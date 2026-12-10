import { useEffect, useState } from 'react';

export default function useApiList(url) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(false);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) throw new Error('Ошибка загрузки.');
        const data = await response.json();
        if (!Array.isArray(data)) throw new Error('Ожидался список.');
        if (!controller.signal.aborted) setItems(data);
      } catch {
        if (!controller.signal.aborted) setError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [url, attempt]);

  return { items, loading, error, retry: () => setAttempt(current => current + 1) };
}
