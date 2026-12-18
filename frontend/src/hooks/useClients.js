import { useEffect, useState } from 'react';
import { fetchClients } from '../data/clients';

export default function useClients() {
  const [state, setState] = useState({ clients: [], status: 'loading' });

  useEffect(() => {
    const controller = new AbortController();
    fetchClients(controller.signal).then(clients => {
      if (!controller.signal.aborted) setState({ clients, status: 'ready' });
    }).catch(() => {
      if (!controller.signal.aborted) setState({ clients: [], status: 'error' });
    });
    return () => controller.abort();
  }, []);

  return state;
}
