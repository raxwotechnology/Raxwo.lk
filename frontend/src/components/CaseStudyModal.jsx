import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, BarChart3, Building2, Check, Code2, ExternalLink, Layers3, MapPin, Quote, Settings2, Star, Target, TrendingUp, X } from 'lucide-react';
import ClientAvatar from './ClientAvatar';
import { portfolioText } from '../i18n/portfolio';

const validWebsite = (url) => {
  try { return ['https:', 'http:'].includes(new URL(url).protocol); } catch { return false; }
};

export default function CaseStudyModal({ project, onClose, onContact, lang = 'en' }) {
  const t = (text) => portfolioText(lang, text);
  const dialogRef = useRef(null);
  const closeRef = useRef(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [logoFailed, setLogoFailed] = useState(false);
  const study = project?.caseStudy;
  const gallery = study?.gallery || [];

  useEffect(() => {
    if (!project) return undefined;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKeyDown = (event) => {
      if (event.key === 'Escape') { event.preventDefault(); onClose(); }
      if (event.key !== 'Tab' || !dialogRef.current) return;
      const focusables = [...dialogRef.current.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')];
      if (!focusables.length) return;
      const first = focusables[0]; const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener('keydown', onKeyDown); previousFocus?.focus?.(); };
  }, [project, onClose]);

  if (!project || !study) return null;
  const selected = gallery[galleryIndex];
  const detailsUrl = project.detailsUrl ?? project.websiteUrl;
  const changeImage = (step) => setGalleryIndex((index) => (index + step + gallery.length) % gallery.length);

  return createPortal(
    <div className="case-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section ref={dialogRef} className="case-modal" role="dialog" aria-modal="true" aria-labelledby="case-title" tabIndex={-1}>
        <header className="case-header">
          <span className="case-project-icon">{project.company.logo && !logoFailed ? <img src={project.company.logo} alt={`${project.company.name} ${lang === 'si' ? 'ලාංඡනය' : 'logo'}`} onError={() => setLogoFailed(true)} /> : project.company.name.replace(/^Demo\s+/i, '').split(' ').slice(0, 2).map((word) => word[0]).join('').toUpperCase()}</span>
          <div className="case-title-group"><h2 id="case-title">{project.title}</h2><span>{project.subtitle}</span></div>
          <div className="case-header-info"><Building2 size={17} /><span>{project.company.name}</span></div>
          <div className="case-header-info"><MapPin size={17} /><span>{project.company.location}</span></div>
          <button ref={closeRef} className="case-close" onClick={onClose} aria-label={t('Close case study')}><X size={21} /></button>
        </header>
        <div className="case-content">
          <div className="case-two-columns">
            <section className="case-panel">
              <h3><span className="case-heading-icon"><Layers3 size={19} /></span>{t('Project Overview')}</h3>
              <p className="site-description">{study.overview}</p>
              {validWebsite(detailsUrl) && (
                <p className="case-details">
                  <strong>{t('More Details')}</strong>
                  <a href={detailsUrl} target="_blank" rel="noopener noreferrer">
                    {detailsUrl.replace(/^https?:\/\//i, '').replace(/\/$/, '')}
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </p>
              )}
            </section>
            <section className="case-panel case-result"><h3><span className="case-heading-icon"><Target size={19} /></span>{t('The Result')}</h3><p className="site-description">{study.result}</p><div className="case-growth-bars" aria-hidden="true"><i /><i /><i /><i /><TrendingUp size={55} /></div></section>
          </div>
          <div className="case-three-columns">
            <section><h3><span className="case-heading-icon"><Target size={19} /></span>{t('Client Requirements')}</h3><ul className="case-checks">{study.requirements.map((item) => <li key={item}><Check size={17} />{item}</li>)}</ul></section>
            <section><h3><span className="case-heading-icon"><Settings2 size={19} /></span>{t('Our Solution')}</h3><p className="site-description">{study.solution}</p></section>
            <section><h3><span className="case-heading-icon"><Code2 size={19} /></span>{t('Services Provided')}</h3><div className="portfolio-tags">{study.services.map((item) => <span key={item}>{item}</span>)}</div></section>
          </div>
          <div className="case-gallery-grid">
            <section aria-label={t('Project gallery')}>{selected && <div className="case-gallery-preview"><img src={selected.src} alt={selected.alt} />{gallery.length > 1 && <><button onClick={() => changeImage(-1)} aria-label={t('Previous gallery image')}><ArrowLeft size={18} /></button><button onClick={() => changeImage(1)} aria-label={t('Next gallery image')}><ArrowRight size={18} /></button></>}</div>}{gallery.length > 1 && <div className="case-thumbnails">{gallery.map((image, index) => <button key={`${image.src}-${index}`} className={index === galleryIndex ? 'active' : ''} onClick={() => setGalleryIndex(index)} aria-label={lang === 'si' ? `රූපය ${index + 1} පෙන්වන්න` : `Show gallery image ${index + 1}`} aria-current={index === galleryIndex ? 'true' : undefined}><img src={image.src} alt="" /></button>)}</div>}</section>
            <section><h3><span className="case-heading-icon"><Star size={19} /></span>{t('Key Features')}</h3><ul className="case-checks case-feature-list">{study.keyFeatures.map((item) => <li key={item}><span className="case-filled-check"><Check size={12} strokeWidth={3} /></span>{item}</li>)}</ul></section>
          </div>
          {project.testimonial && <section className="case-testimonial"><div className="case-testimonial-title"><small>{t('CLIENT FEEDBACK')}</small><h3>{t('What the')} <span>{t('Client Says')}</span></h3></div><blockquote><Quote size={22} />{project.testimonial.quote}</blockquote><div className="case-testimonial-person"><ClientAvatar src={project.testimonial.avatar} name={project.testimonial.clientName} /><div><strong>{project.testimonial.clientName}</strong><small>{project.testimonial.designation}</small><span className="portfolio-stars" aria-label={lang === 'si' ? `තරු ${project.testimonial.rating || 5}න් 5ක්` : `${project.testimonial.rating || 5} out of 5 stars`}>{'★'.repeat(project.testimonial.rating || 5)}</span></div></div></section>}
          <div className="case-bottom"><div className="case-impact-intro"><span className="case-heading-icon"><BarChart3 size={19} /></span><div><h3>{t('Project Impact')}</h3><p>{t('Illustrative project indicators')}</p></div></div><div className="case-impact">{study.impact.map((metric) => <div key={metric.label}><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div><div className="case-actions"><button onClick={() => { onClose(); onContact(); }} className="portfolio-button portfolio-button-outline">{t('Get a Similar Solution')} <ArrowRight size={16} /></button></div></div>
        </div>
      </section>
    </div>,
    document.body
  );
}
