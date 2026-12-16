import { useEffect, useState } from 'react';

export default function usePublishedEntries(endpoint) {
  const [entries, setEntries] = useState([]);
  useEffect(() => {
    const controller = new AbortController();
    fetch(endpoint, { signal: controller.signal })
      .then(response => response.ok ? response.json() : null)
      .then(result => {
        if (!controller.signal.aborted && Array.isArray(result?.data)) setEntries(result.data);
      })
      .catch(() => {});
    return () => controller.abort();
  }, [endpoint]);
  return entries;
}
