import React from 'react';
import './ClientLogos.css';

// Replace these placeholders with supplied client logo assets as they become available.
const clientLogos = [
  { name: 'Client 01' },
  { name: 'Client 02' },
  { name: 'Client 03' },
  { name: 'Client 04' },
  { name: 'Client 05' },
  { name: 'Client 06' },
];

export default function ClientLogos({ lang = 'en' }) {
  return (
    <section className="client-logos" aria-labelledby="client-logos-title">
      <div className="client-logos-intro">
        <span className="reference-label">{lang === 'si' ? 'අප කෙරෙහි විශ්වාසය තබන' : 'Trusted By'}</span>
        <h2 id="client-logos-title">{lang === 'si' ? <>අපගේ <span>පාරිභෝගිකයන්</span></> : <>Our <span>Clients</span></>}</h2>
        <span className="client-logos-underline" aria-hidden="true" />
        <p>{lang === 'si' ? 'Raxwo සමඟ වර්ධනය වන ව්‍යාපාරවල විශ්වාසය දිනා ඇත.' : 'Trusted by businesses growing with Raxwo.'}</p>
      </div>

      <div className="client-logos-viewport" tabIndex={0} aria-label="Client names; scroll horizontally to see more">
        <div className="client-logos-track">
          {[false, true].map((duplicate) => (
            <div className="client-logos-group" key={String(duplicate)} aria-hidden={duplicate ? 'true' : undefined}>
              {clientLogos.map(({ name }) => (
                <span className="client-logo-placeholder" key={name}>{name}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
