import { useCallback, useEffect, useRef, useState } from 'react';
import { PUBLIC_DATA_STALE_TIME } from '../services/publicCompanyApi';

export default function usePublicResource(loader) {
  const requestRef = useRef(null);
  const [state, setState] = useState({ loader: null, data: null, status: 'loading', error: null });
  const load = useCallback(async () => {
    if (requestRef.current) return;
    const controller = new AbortController();
    requestRef.current = controller;
    try {
      const data = await loader({ signal: controller.signal });
      setState({ loader, data, status: 'ready', error: null });
    } catch (error) {
      if (error?.name !== 'AbortError') setState({ loader, data: null, status: 'error', error });
    } finally {
      if (requestRef.current === controller) requestRef.current = null;
    }
  }, [loader]);
  useEffect(() => {
    const initialLoad = window.setTimeout(load, 0);
    const refresh = () => { if (document.visibilityState === 'visible') load(); };
    const interval = window.setInterval(refresh, PUBLIC_DATA_STALE_TIME);
    window.addEventListener('focus', refresh);
    document.addEventListener('visibilitychange', refresh);
    return () => {
      window.clearTimeout(initialLoad);
      window.clearInterval(interval);
      window.removeEventListener('focus', refresh);
      document.removeEventListener('visibilitychange', refresh);
      requestRef.current?.abort();
      requestRef.current = null;
    };
  }, [load]);
  return state.loader === loader ? state : { data: null, status: 'loading', error: null };
}
