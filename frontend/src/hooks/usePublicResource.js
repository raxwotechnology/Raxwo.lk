import { useCallback, useEffect, useRef, useState } from 'react';
import { PUBLIC_DATA_STALE_TIME } from '../services/publicCompanyApi';

export default function usePublicResource(loader) {
  const loadedAt = useRef(0);
  const [state, setState] = useState({ data: null, status: 'loading', error: null });
  const load = useCallback(async (initial = false) => {
    if (initial) setState({ data: null, status: 'loading', error: null });
    try {
      const data = await loader();
      loadedAt.current = Date.now();
      setState({ data, status: 'ready', error: null });
    } catch (error) {
      setState(previous => ({ data: initial ? null : previous.data, status: initial || !previous.data ? 'error' : 'ready', error }));
    }
  }, [loader]);
  useEffect(() => {
    load(true);
    const refreshIfStale = () => {
      if (document.visibilityState === 'visible' && Date.now() - loadedAt.current >= PUBLIC_DATA_STALE_TIME) load();
    };
    window.addEventListener('focus', refreshIfStale);
    document.addEventListener('visibilitychange', refreshIfStale);
    return () => { window.removeEventListener('focus', refreshIfStale); document.removeEventListener('visibilitychange', refreshIfStale); };
  }, [load]);
  return state;
}
