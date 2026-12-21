import React from 'react';
import { ArrowRight } from 'lucide-react';
import AnimatedWorldMap from './AnimatedWorldMap';
import './OurProducts.css';
import './GlobalPresence.css';

export default function GlobalPresence({ lang = 'en', descriptionClassName = '', immediateLand = false }) {
  const isSi = lang === 'si';

  return (
    <section className="our-products global-presence" aria-labelledby="global-presence-title">
      <div className="our-products-intro">
        <span className="reference-label">{isSi ? 'අපගේ ජාත්‍යන්තර පැවැත්ම' : 'Our Global Presence'}</span>
        <h2 id="global-presence-title">
          {isSi ? 'අපගේ සේවාවන් ' : 'Where Our '}<span>{isSi ? 'ලොව පුරා' : 'Work Lands'}</span>
        </h2>
        <span className="our-products-underline" aria-hidden="true" />
        <p className={descriptionClassName}>{isSi
          ? 'ශ්‍රී ලංකාවේ සිට ලොව පුරා ව්‍යාපාරවල වර්ධනය සඳහා නව්‍ය ඩිජිටල් විසඳුම් අපි ලබා දෙන්නෙමු.'
          : 'From Sri Lanka to the world, we deliver innovative digital solutions that help businesses grow across borders.'}</p>
      </div>
      <div className="global-presence-map-container">
        <AnimatedWorldMap className="global-presence-map" lang={lang} immediateLand={immediateLand} />
        <aside className="global-presence-office" aria-label={isSi ? 'ප්‍රධාන කාර්යාලය' : 'Head Office'}>
          <span className="global-presence-office-label">{isSi ? 'ප්‍රධාන කාර්යාලය' : 'Head Office'}</span>
          <h3>{isSi ? 'ශ්‍රී ලංකාව' : 'Sri Lanka'}</h3>
          <a className="global-presence-office-phone" href="tel:+94743573333">+94 74 357 3333</a>
          <a className="global-presence-office-phone" href="tel:+94783573333">+94 78 357 3333</a>
          <a className="global-presence-office-directions" href="https://www.google.com/maps/place/?q=place_id:ChIJsYkM3zr_4joRR7-Gq67e8rc" target="_blank" rel="noopener noreferrer">
            {isSi ? 'ලිපිනය සහ මාර්ග උපදෙස්' : 'Address and Directions'} <ArrowRight size={15} aria-hidden="true" />
          </a>
        </aside>
      </div>
    </section>
  );
}
