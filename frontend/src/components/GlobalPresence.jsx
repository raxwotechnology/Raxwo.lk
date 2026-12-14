import React from 'react';
import './OurProducts.css';
import './GlobalPresence.css';

export default function GlobalPresence({ lang = 'en' }) {
  const isSi = lang === 'si';

  return (
    <section className="our-products global-presence" aria-labelledby="global-presence-title">
      <div className="our-products-intro">
        <span className="reference-label">{isSi ? 'අපගේ ජාත්‍යන්තර පැවැත්ම' : 'Our Global Presence'}</span>
        <h2 id="global-presence-title">
          {isSi ? 'අපගේ සේවාවන් ' : 'Where Our Work '}<span>{isSi ? 'ලොව පුරා' : 'Lands'}</span>
        </h2>
        <span className="our-products-underline" aria-hidden="true" />
        <p>{isSi
          ? 'ශ්‍රී ලංකාවේ සිට ලොව පුරා ව්‍යාපාරවල වර්ධනය සඳහා නව්‍ය ඩිජිටල් විසඳුම් අපි ලබා දෙන්නෙමු.'
          : 'From Sri Lanka to the world, we deliver innovative digital solutions that help businesses grow across borders.'}</p>
      </div>
      <img
        className="global-presence-map"
        src="/global-presence-world-map.webp"
        alt={isSi ? 'රටවල ධජ සලකුණු සහිත ලෝක සිතියම' : 'World map with country flag location pins'}
        width="1774"
        height="670"
        loading="lazy"
        decoding="async"
      />
    </section>
  );
}
