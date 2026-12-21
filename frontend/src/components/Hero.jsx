import React, { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import heroPosDevices from '../assets/home-hero-pos-devices.webp';
import heroPosDevicesCompact from '../assets/home-hero-pos-devices-768.webp';
import { isPlainClick, navigate, routePath } from '../routes';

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
              {lang === 'si' ? (
                <><span className="block text-[var(--hero-blue)] sm:whitespace-nowrap">නව්‍ය ශ්‍රී ලංකාවේ</span>Software Solutions</>
              ) : (
                <><span className="block text-[var(--hero-blue)]">{lang === 'ta' ? 'புதுமையான' : 'Innovative'}</span>{lang === 'ta' ? 'இலங்கையில் மென்பொருள் தீர்வுகள்' : <>Software Solutions<br />in Sri Lanka</>}</>
              )}
            </h1>
            <p className="hero-description reveal-on-scroll reveal-delay-100">
              {lang === 'si'
                ? 'ඔබේ ව්‍යාපාරය වර්ධනය කරන්න අපි Web සහ Mobile Apps නිර්මාණය කරනවා. Startups සිට විශාල ආයතන දක්වා ගැළපෙන විසඳුම් අපි ලබා දෙනවා.'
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
                {lang === 'si' ? 'Free Quote එකක් ගන්න' : lang === 'ta' ? 'இலவச விலை மதிப்பீடு' : 'Get a Free Quote'}
              </button>
              <a href={routePath('services')} onClick={(event) => {
                if (!isPlainClick(event)) return;
                event.preventDefault();
                navigate('services');
              }}>
                {lang === 'si' ? 'අපේ Services බලන්න' : lang === 'ta' ? 'எங்கள் சேவைகளைப் பாருங்கள்' : 'View Our Services'}
              </a>
            </div>
          </div>
          <img
            className="hero-illustration"
            src={heroPosDevices}
            srcSet={`${heroPosDevicesCompact} 768w, ${heroPosDevices} 1448w`}
            sizes="(max-width: 900px) min(650px, calc(100vw - max(40px, 10.8vw))), 610px"
            alt="POS terminal, receipt printer, barcode scanner, and business dashboards"
            width="1448"
            height="1086"
            loading="eager"
            fetchPriority="high"
          />
        </div>
      </section>

      <section id="about-raxwo" className="reference-section reference-white">
        <div className="reference-container reference-split">
          <video
            ref={videoRef}
            className="reference-media reveal-on-scroll reveal-slide-left"
            src="/homepage/office.mp4"
            autoPlay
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
              {lang === 'si' ? <><span className="sinhala-heading-latin inline">Raxwo</span> ගැන</> : lang === 'ta' ? 'Raxwo பற்றி' : 'About Raxwo'}
              <span className="reference-accent block">
                {lang === 'si' ? 'ගෝලීය මෘදුකාංග සහ ඩිජිටල් විසඳුම්' : lang === 'ta' ? 'உலகளாவிய மென்பொருள் மற்றும் டிஜிட்டல் தீர்வுகள்' : 'Global Software & Digital Solutions'}
              </span>
            </h2>
            <p className="home-copy">
              {lang === 'si' ? (
                <>
                  <strong>Raxwo Pvt Ltd</strong> ව්‍යාපාර සඳහා <strong>Custom Software, Web Solutions සහ Digital Marketing සේවා</strong> සපයයි.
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
