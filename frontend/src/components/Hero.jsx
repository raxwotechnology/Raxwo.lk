import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import heroPosDevices from '../assets/hero-pos-devices.png';

export default function Hero({ lang = 'en', onQuote }) {
  const videoRef = useRef(null);

  useEffect(() => {
    const video = videoRef.current;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updatePlayback = () => {
      if (motion.matches) video.pause();
      else video.play().catch(() => {});
    };
    updatePlayback();
    motion.addEventListener('change', updatePlayback);
    return () => motion.removeEventListener('change', updatePlayback);
  }, []);

  return (
    <>
      <section className="reference-hero">
        <div className="hero-layout">
          <div>
            <p className="hero-location reveal-on-scroll reveal-fade">
              <span aria-hidden="true" className="size-2 rounded-full bg-current" />
              <strong>{lang === 'si' ? 'ශ්‍රී ලංකාව පදනම් කරගෙන' : lang === 'ta' ? 'இலங்கையைத் தளமாகக் கொண்டு' : 'Based in Sri Lanka'}</strong>
              <span className="text-white/80">— {lang === 'si' ? 'ලොව පුරා සේවය' : lang === 'ta' ? 'உலகளாவிய சேவை' : 'Serving Globally'}</span>
            </p>
            <h1 className="hero-title reveal-on-scroll">
              <span className="block text-[var(--hero-blue)]">{lang === 'si' ? 'නව්‍ය' : lang === 'ta' ? 'புதுமையான' : 'Innovative'}</span>
              {lang === 'si' ? 'ශ්‍රී ලංකාවේ මෘදුකාංග විසඳුම්' : lang === 'ta' ? 'இலங்கையில் மென்பொருள் தீர்வுகள்' : <>Software Solutions<br />in Sri Lanka</>}
            </h1>
            <p className="hero-description reveal-on-scroll reveal-delay-100">
              {lang === 'si'
                ? 'ව්‍යාපාරවලට වර්ධනය වීමට උපකාර කරන වෙබ් සහ ජංගම යෙදුම් අපි නිර්මාණය කරමු. ආරම්භක ව්‍යාපාරවල සිට විශාල ආයතන දක්වා අපගේ විසඳුම් ගැළපේ.'
                : lang === 'ta'
                ? 'வணிகங்கள் வளர உதவும் இணைய மற்றும் மொபைல் செயலிகளை உருவாக்குகிறோம். தொடக்க நிறுவனங்கள் முதல் பெரிய நிறுவனங்கள் வரை எங்கள் தீர்வுகள் பொருந்தும்.'
                : 'We build powerful, scalable web & mobile applications that transform businesses. From startups to enterprise — we deliver results that matter.'}
            </p>
            <div className="hero-actions reveal-on-scroll reveal-delay-200">
              <a href="#contact" onClick={(event) => {
                event.preventDefault();
                document.getElementById('contact')?.scrollIntoView();
              }}>
                {lang === 'si' ? 'සේවාවක් වෙන්කරන්න' : lang === 'ta' ? 'சேவையை முன்பதிவு செய்க' : 'Book a Service'}
                <ArrowRight size={16} aria-hidden="true" />
              </a>
              <button type="button" onClick={onQuote}>
                {lang === 'si' ? 'නොමිලේ මිල ඇස්තමේන්තුවක්' : lang === 'ta' ? 'இலவச விலை மதிப்பீடு' : 'Get a Free Quote'}
              </button>
              <a href="#solutions" onClick={(event) => {
                event.preventDefault();
                document.getElementById('solutions')?.scrollIntoView();
              }}>
                {lang === 'si' ? 'අපගේ සේවා බලන්න' : lang === 'ta' ? 'எங்கள் சேவைகளைப் பாருங்கள்' : 'View Our Services'}
              </a>
            </div>
          </div>
          <img
            className="hero-illustration"
            src={heroPosDevices}
            alt="POS terminal, receipt printer, barcode scanner, and business dashboards"
            width="1448"
            height="1086"
          />
        </div>
      </section>

      <section id="about-raxwo" className="reference-section reference-white">
        <div className="reference-container reference-split">
          <video
            ref={videoRef}
            className="reference-media reveal-on-scroll reveal-slide-left"
            src="/homepage/office.mp4"
            muted
            loop
            playsInline
            controls
            preload="metadata"
            aria-label="Office team at work"
          />
          <div className="reveal-on-scroll reveal-delay-100">
            <span className="reference-label">
              {lang === 'si' ? 'අපගේ සමාගම' : lang === 'ta' ? 'எங்கள் நிறுவனம்' : 'Our company'}
            </span>
            <h2 className="reference-title">
              {lang === 'si' ? 'Raxwo ගැන' : lang === 'ta' ? 'Raxwo பற்றி' : 'About Raxwo'}
              <span className="reference-accent block">
                {lang === 'si' ? 'ගෝලීය මෘදුකාංග සහ ඩිජිටල් විසඳුම්' : lang === 'ta' ? 'உலகளாவிய மென்பொருள் மற்றும் டிஜிட்டல் தீர்வுகள்' : 'Global Software & Digital Solutions'}
              </span>
            </h2>
            <p className="home-copy">
              {lang === 'si' ? (
                <>
                  <strong>Raxwo Pvt Ltd</strong> ව්‍යාපාර සඳහා <strong>විශේෂිත මෘදුකාංග, වෙබ් විසඳුම් සහ ඩිජිටල් අලෙවිකරණ සේවා</strong> සපයයි.
                </>
              ) : lang === 'ta' ? (
                <>
                  <strong>Raxwo Pvt Ltd</strong> வணிகங்களுக்குத் <strong>தனிப்பயன் மென்பொருள், இணையத் தீர்வுகள் மற்றும் டிஜிட்டல் சந்தைப்படுத்தல் சேவைகளை</strong> வழங்குகிறது.
                </>
              ) : (
                <>
                  <strong>Raxwo Pvt Ltd</strong> builds <strong>custom software and web solutions</strong> and provides{' '}
                  <strong>digital marketing services</strong> for businesses in Sri Lanka and around the world.
                </>
              )}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
