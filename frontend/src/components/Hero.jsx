import React, { useEffect, useRef } from 'react';

export default function Hero({ lang = 'en' }) {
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
        <div className="reference-heading">
          <span className="reference-label reveal-on-scroll reveal-fade">
            {lang === 'si' ? 'ඩිජිටල් ලෝකයට පිවිසෙන්න' : lang === 'ta' ? 'டிஜிட்டல் உலகிற்குள் நுழையுங்கள்' : 'Enter the digital world'}
          </span>
          <h1 className="hero-title font-extrabold">
            {lang === 'si' ? 'විශේෂිත මෘදුකාංග සංවර්ධනය' : lang === 'ta' ? 'தனிப்பயன் மென்பொருள் உருவாக்கம்' : 'Custom Software Development in Sri Lanka & Worldwide'}
          </h1>
          <p className="home-heading font-extrabold reference-accent">Raxwo</p>
          <p className="home-copy">
            {lang === 'si' ? (
              <>
                Raxwo සමාගම ඔබගේ ව්‍යාපාරික ක්‍රියාවලීන්ට ගැළපෙන පරිදි විශේෂිත මෘදුකාංග සංවර්ධන සේවාවන් සපයයි. ව්‍යාපාර කළමනාකරණ පද්ධති සහ ERP විසඳුම්වල සිට වෙබ් හා ජංගම දුරකථන යෙදුම් දක්වා, ව්‍යාපාර වඩාත් කාර්යක්ෂමව මෙහෙයවීමට සහ වර්ධනය වීමට අවශ්‍ය විශ්වාසනීය විසඳුම් අප නිර්මාණය කරමු.
              </>
            ) : lang === 'ta' ? (
              <>
                Raxwo உங்கள் வணிக நடைமுறைகளுக்கு ஏற்ப தனிப்பயன் மென்பொருள் மேம்பாட்டு சேவைகளை வழங்குகிறது. வணிக மேலாண்மை அமைப்புகள் மற்றும் ERP தீர்வுகள் முதல் இணைய பயன்பாடுகள் மற்றும் மொபைல் ஆப்ஸ் வரை, வணிகங்கள் சிறப்பாக இயங்கவும் வளரவும் உதவும் தீர்வுகளை நாங்கள் உருவாக்குகிறோம்.
              </>
            ) : (
              <>
                Raxwo provides custom software development services designed around your business processes. From business management systems and ERP solutions to web applications and mobile apps, we build scalable solutions that help businesses work smarter and grow.
              </>
            )}
          </p>

          <button
            type="button"
            className="reference-button reference-button-light reveal-on-scroll reveal-fade reveal-delay-200"
            onClick={() => document.getElementById('solutions')?.scrollIntoView()}
          >
            {lang === 'si' ? 'අපගේ සේවාවන් !' : lang === 'ta' ? 'எங்கள் சேவைகள் !' : 'What We Do !'}
          </button>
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
