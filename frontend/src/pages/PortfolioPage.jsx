import { useCallback, useEffect, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ExternalLink, Globe2, Layers3, MapPin, Quote, ShieldCheck, Users } from 'lucide-react';
import CaseStudyModal from '../components/CaseStudyModal';
import ClientLogos from '../components/ClientLogos';
import ClientAvatar from '../components/ClientAvatar';
import { fetchPortfolioLinks, getPortfolioProjects, getPortfolioTestimonials, portfolioCategories, portfolioStats } from '../data/portfolio';
import { localizePortfolioProject, portfolioText } from '../i18n/portfolio';
import './PortfolioPage.css';
import '../HeroTypography.css';
import '../components/OurProducts.css';
import usePublishedEntries from '../hooks/usePublishedEntries';
import HeroBadge from '../components/HeroBadge';
import heroShowcase from '../assets/portfolio-hero-showcase.webp';
import heroShowcaseCompact from '../assets/portfolio-hero-showcase-768.webp';

const defaultProjects = getPortfolioProjects();
const statIcons = [Layers3, Users, Globe2, ShieldCheck];
const validWebsite = (url) => { try { return ['http:', 'https:'].includes(new URL(url).protocol); } catch { return false; } };

function CompanyMark({ company, lang }) {
  const [failed, setFailed] = useState(false);
  const initials = company.name.replace(/^Demo\s+/i, '').split(' ').slice(0, 2).map((word) => word[0]).join('').toUpperCase();
  if (company.logo && !failed) return <img className="portfolio-company-logo" src={company.logo} alt={`${company.name} ${lang === 'si' ? 'ලාංඡනය' : 'logo'}`} loading="lazy" onError={() => setFailed(true)} />;
  return <span className="portfolio-company-logo portfolio-company-initial" aria-hidden="true">{initials}</span>;
}

export function ProjectCard({ project, onView, lang = 'en' }) {
  const t = (text) => portfolioText(lang, text);
  const category = portfolioCategories.find((item) => item.id === project.categoryId);
  const websiteUrl = validWebsite(project.websiteUrl) ? project.websiteUrl : null;
  return <article className="portfolio-card">
    <div className="portfolio-card-media">
      <img src={project.coverImage} alt={project.coverImageAlt} loading="lazy" />
      <span className="portfolio-category-badge">{t(category?.name)}</span>
      <div className="portfolio-image-title"><h3>{project.title}</h3><p>{project.subtitle}</p></div>
    </div>
    <div className="portfolio-card-inner">
      <div className="portfolio-company"><CompanyMark company={project.company} lang={lang} /><div><strong>{project.company.name}</strong><span><MapPin size={14} />{project.company.location}</span></div></div>
      <div className="portfolio-tags">{project.features.map((feature) => <span key={feature}>{feature}</span>)}</div>
      {project.testimonial && <div className="portfolio-card-review"><Quote size={20} className="portfolio-quote" /><p>“{project.testimonial.quote}”</p><div className="portfolio-review-person"><ClientAvatar src={project.testimonial.avatar} name={project.testimonial.clientName} /><div><strong>{project.testimonial.clientName}</strong><small>{project.testimonial.designation}</small></div><span className="portfolio-stars" aria-label={lang === 'si' ? `තරු ${project.testimonial.rating || 5}න් 5ක්` : `${project.testimonial.rating || 5} out of 5 stars`}>{'★'.repeat(project.testimonial.rating || 5)}</span></div></div>}
      <div className="portfolio-card-actions">
        <button type="button" onClick={() => onView(project.id)}>{t('View Case Study')} <ArrowRight size={16} /></button>
        {websiteUrl ? (
          <a className="portfolio-website-button" href={websiteUrl} target="_blank" rel="noopener noreferrer"><Globe2 size={14} aria-hidden="true" />{t('View Website')}<ExternalLink size={14} aria-hidden="true" /></a>
        ) : (
          <button className="portfolio-website-button" type="button" aria-disabled="true"><Globe2 size={14} aria-hidden="true" />{t('View Website')}<ExternalLink size={14} aria-hidden="true" /></button>
        )}
      </div>
    </div>
  </article>;
}

export default function PortfolioPage({ onContact, onViewAllClients, projects = defaultProjects, lang = 'en' }) {
  const t = (text) => portfolioText(lang, text);
  const [portfolioLinks, setPortfolioLinks] = useState({});
  useEffect(() => {
    const controller = new AbortController();
    fetchPortfolioLinks(controller.signal)
      .then(setPortfolioLinks)
      .catch(() => {}); // Keep the catalog links available if the API is offline.
    return () => controller.abort();
  }, []);
  const [categoryId, setCategoryId] = useState('all');
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const closeCaseStudy = useCallback(() => setSelectedProjectId(null), []);
  const [feedbackIndex, setFeedbackIndex] = useState(0);
  const published = usePublishedEntries('/api/portfolio-projects');
  const localizedProjects = [...projects, ...published].map((project) => localizePortfolioProject(project, lang));
  const project = localizedProjects.find((item) => item.id === selectedProjectId);
  const selectedProject = project ? {
    ...project,
    detailsUrl: portfolioLinks?.[project.id] ?? project.detailsUrl,
  } : null;
  const testimonials = getPortfolioTestimonials(localizedProjects);
  const filtered = categoryId === 'all' ? localizedProjects : localizedProjects.filter((project) => project.categoryId === categoryId);
  const activeFeedback = testimonials.length ? testimonials[feedbackIndex % testimonials.length] : null;
  const moveFeedback = (step) => setFeedbackIndex((index) => (index + step + testimonials.length) % testimonials.length);
  const scrollToWork = () => document.getElementById('featured-projects')?.scrollIntoView({ behavior: 'smooth' });

  return <><div className="portfolio-page">
    <section className="portfolio-hero"><div className="portfolio-container portfolio-hero-grid"><div className="portfolio-hero-copy"><HeroBadge icon={Layers3}>{lang === 'si' ? 'අපගේ ව්‍යාපෘති' : lang === 'ta' ? 'எங்கள் போர்ட்ஃபோலியோ' : 'Our Portfolio'}</HeroBadge><h1 className="hero-typography-title">{t('Digital Solutions')} <span className="hero-typography-accent">{t('Built for Growth')}</span></h1><p className="hero-typography-copy">{t('We design and build practical ERP, POS, and business systems that make everyday work clearer and more efficient.')}</p><p className="hero-typography-copy">{t('Explore selected projects across retail, distribution, and service businesses.')}</p><div className="portfolio-hero-actions"><button className="portfolio-button portfolio-button-primary" onClick={scrollToWork}>{t('View Our Work')} <ArrowDown size={17} /></button><button className="portfolio-button portfolio-button-hero-outline" onClick={onContact}>{t('Start a Project')}</button></div></div><div className="portfolio-hero-art"><img
      src={heroShowcase}
      srcSet={`${heroShowcaseCompact} 768w, ${heroShowcase} 1536w`}
      sizes="(max-width: 700px) min(390px, calc(100vw - 32px)), (max-width: 1050px) calc((100vw - 68px) / 2), 620px"
      alt={lang === 'si' ? 'ලැප්ටොප් සහ ජංගම උපාංගවල Raxwo ඩිජිටල් විසඳුම්' : 'Raxwo digital solutions shown on laptop and mobile devices'}
      loading="eager"
      fetchPriority="high"
    /></div></div></section>

    <div className="portfolio-container"><section className="portfolio-stats" aria-label={t('Portfolio statistics')}>{portfolioStats.map((stat, index) => { const Icon = statIcons[index]; const suffix = /[+%]$/.exec(stat.value)?.[0]; return <div key={stat.label}><span className="portfolio-stat-icon"><Icon size={28} /></span><div><strong>{suffix ? <>{stat.value.slice(0, -1)}<span className="portfolio-stat-plus">{suffix}</span></> : stat.value}</strong><span>{t(stat.label)}</span></div></div>; })}</section></div>

    <section className="portfolio-container portfolio-work" id="featured-projects"><div className="reference-heading"><span className="reference-label">{lang === 'si' ? t('OUR PORTFOLIO') : lang === 'ta' ? 'எங்கள் போர்ட்ஃபோலியோ' : 'Our Portfolio'}</span><h2 className="reference-title">{t('Featured')} <span className="reference-accent inline">{t('Projects')}</span></h2><span className="our-products-underline" aria-hidden="true" /><p className="home-copy">{t('Explore selected solutions built around real business workflows.')}</p></div><div className="portfolio-filters" role="group" aria-label={t('Project categories')}>{portfolioCategories.map((category) => <button key={category.id} className={categoryId === category.id ? 'active' : ''} aria-pressed={categoryId === category.id} onClick={() => setCategoryId(category.id)}>{t(category.name)}</button>)}</div>{filtered.length ? <div className="portfolio-grid">{filtered.map((project) => <ProjectCard key={project.id} project={project} onView={setSelectedProjectId} lang={lang} />)}</div> : <div className="portfolio-empty"><Layers3 size={32} /><h3>{t('No projects in this category yet')}</h3><p>{t('Projects added later will appear here automatically.')}</p></div>}</section>

    {activeFeedback && <section className="portfolio-container portfolio-feedback"><div className="portfolio-feedback-heading"><span className="reference-label">{t('CLIENT FEEDBACK')}</span><h2 className="reference-title">{t('What Our')} <span className="reference-accent">{t('Clients Say')}</span></h2><p>{t('Feedback from the demonstration projects.')}</p></div><div className="portfolio-feedback-card"><Quote size={30} className="portfolio-quote" /><blockquote>“{activeFeedback.quote}”</blockquote><div className="portfolio-feedback-person"><ClientAvatar src={activeFeedback.avatar} name={activeFeedback.clientName} /><div><strong>{activeFeedback.clientName}</strong><small>{activeFeedback.designation} · {activeFeedback.projectTitle}</small></div><span className="portfolio-stars" aria-label={lang === 'si' ? `තරු ${activeFeedback.rating || 5}න් 5ක්` : `${activeFeedback.rating || 5} out of 5 stars`}>{'★'.repeat(activeFeedback.rating || 5)}</span></div></div><div className="portfolio-feedback-controls"><button onClick={() => moveFeedback(-1)} aria-label={t('Previous testimonial')}><ArrowLeft size={18} /></button><div className="portfolio-dots">{testimonials.map((feedback, index) => <button key={`${feedback.projectTitle}-${index}`} className={index === feedbackIndex ? 'active' : ''} aria-label={lang === 'si' ? `අදහස ${index + 1} පෙන්වන්න` : `Show testimonial ${index + 1}`} aria-current={index === feedbackIndex ? 'true' : undefined} onClick={() => setFeedbackIndex(index)} />)}</div><button onClick={() => moveFeedback(1)} aria-label={t('Next testimonial')}><ArrowRight size={18} /></button></div></section>}

    <section className="portfolio-container portfolio-cta"><div><h2 className="reference-title">{t('Start Your')} <span className="reference-accent inline">{t('Next Project')}</span></h2><p>{t("Let's build a digital solution that creates real results for your business.")}</p></div><div><button className="portfolio-button portfolio-button-white" onClick={onContact}>{t('Get a Free Quote')} <ArrowRight size={17} /></button><button className="portfolio-button portfolio-button-hero-outline" onClick={onContact}>{t('Contact Us')}</button></div></section>
    <CaseStudyModal key={selectedProject?.id || 'closed'} project={selectedProject} onClose={closeCaseStudy} onContact={onContact} lang={lang} />
  </div><ClientLogos lang={lang} onViewAll={onViewAllClients} maxClients={30} cardLayout /></>;
}
