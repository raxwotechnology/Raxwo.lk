import React from 'react';
import { Building2 } from 'lucide-react';
import { clients } from '../data/clients';
import './ClientLogos.css';

export default function ClientLogos({ lang = 'en' }) {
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
              {logo ? <img src={logo} alt="" /> : <Building2 size={24} strokeWidth={1.8} />}
            </span>
            <span className="client-logo-card-name">{name}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
