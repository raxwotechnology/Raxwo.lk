import React, { useEffect, useState } from 'react';
import { Building2 } from 'lucide-react';
import { fetchClients } from '../data/clients';
import './ClientLogos.css';

function ClientLogo({ logo }) {
  const [failed, setFailed] = useState(false);
  return logo && !failed
    ? <img src={logo} alt="" loading="lazy" onError={() => setFailed(true)} />
    : <Building2 size={24} strokeWidth={1.8} />;
}

export default function ClientLogos({ lang = 'en' }) {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    const controller = new AbortController();
    fetchClients(controller.signal).then(entries => {
      if (!controller.signal.aborted) setClients(entries);
    }).catch(() => {});
    return () => controller.abort();
  }, []);

  if (!clients.length) return null;

  return (
    <section className="client-logos" aria-labelledby="client-logos-title">
      <div className="client-logos-intro">
        <span className="reference-label">{lang === 'si' ? 'අප කෙරෙහි විශ්වාසය තබන' : 'Trusted By'}</span>
        <h2 id="client-logos-title">{lang === 'si' ? <>අපගේ <span>පාරිභෝගිකයන්</span></> : <>Our <span>Clients</span></>}</h2>
        <span className="client-logos-underline" aria-hidden="true" />
        <p>{lang === 'si' ? 'Raxwo සමඟ වර්ධනය වන ව්‍යාපාරවල විශ්වාසය දිනා ඇත.' : 'Trusted by businesses growing with Raxwo.'}</p>
      </div>

      <ul className="client-logos-grid">
        {clients.map(({ id, name, logo }) => (
          <li className="client-logo-card" key={id}>
            <span className="client-logo-card-icon" aria-hidden="true">
              <ClientLogo key={logo} logo={logo} />
            </span>
            <span className="client-logo-card-name">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
