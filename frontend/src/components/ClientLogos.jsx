import React, { useState } from 'react';
import { ArrowRight, Building2 } from 'lucide-react';
import useClients from '../hooks/useClients';
import { getTranslation } from '../i18n/translations';
import { isPlainClick, navigate, routePath } from '../routes';
import './ClientLogos.css';

function ClientLogo({ logoUrl }) {
  const [failed, setFailed] = useState(false);
  return logoUrl && !failed
    ? <img src={logoUrl} alt="" loading="lazy" onError={() => setFailed(true)} />
    : <Building2 size={24} strokeWidth={1.8} />;
}

export function ClientCard({ client: { name, logoUrl } }) {
  return <li className="client-logo-card">
    <span className="client-logo-card-icon" aria-hidden="true">
      <ClientLogo key={logoUrl} logoUrl={logoUrl} />
    </span>
    <span className="client-logo-card-name">{name}</span>
  </li>;
}

export default function ClientLogos({ lang = 'en', onViewAll = () => navigate('clients'), descriptionClassName = '', maxClients, cardLayout = false }) {
  const { clients } = useClients();
  const displayedClients = maxClients == null ? clients : clients.slice(0, maxClients);

  // Preserve main's behavior: omit this promotional section until clients exist.
  if (!clients.length) return null;

  return (
    <section className={`client-logos${cardLayout ? ' client-logos--directory-layout' : ''}`} aria-labelledby="client-logos-title">
      <div className="client-logos-intro">
        <span className="reference-label">{lang === 'si' ? 'අප කෙරෙහි විශ්වාසය තබන' : 'Trusted By'}</span>
        <h2 id="client-logos-title">{lang === 'si' ? <>අපගේ <span>පාරිභෝගිකයන්</span></> : <>Our <span>Clients</span></>}</h2>
        <span className="client-logos-underline" aria-hidden="true" />
        <p className={descriptionClassName}>{lang === 'si' ? 'Raxwo සමඟ වර්ධනය වන ව්‍යාපාරවල විශ්වාසය දිනා ඇත.' : 'Trusted by businesses growing with Raxwo.'}</p>
      </div>

      <ul className="client-logos-grid">
        {displayedClients.map((client) => <ClientCard client={client} key={client.id} />)}
      </ul>
      <div className="client-logos-action"><a href={routePath('clients')} className="client-logos-button" onClick={event => {
        if (!isPlainClick(event)) return;
        event.preventDefault();
        onViewAll();
      }}>{getTranslation(lang, 'viewAllClients')} <ArrowRight size={17} aria-hidden="true" /></a></div>
    </section>
  );
}
