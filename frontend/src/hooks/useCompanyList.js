import { useEffect, useState } from 'react';

export default function useCompanyList(page, key) {
  const [state, setState] = useState({ items: [], status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const response = await fetch(`/api/company/${page}`, { signal: controller.signal });
        if (!response.ok) throw new Error('Request failed');

        const data = await response.json();
        if (!Array.isArray(data[key])) throw new Error('Unexpected response');
        if (!controller.signal.aborted) setState({ items: data[key], status: 'ready' });
      } catch {
        if (!controller.signal.aborted) setState({ items: [], status: 'error' });
      }
    }

    load();
    return () => controller.abort();
  }, [page, key]);

  return state;
}
