import React, { useCallback } from 'react';
import { ArrowLeft, ArrowRight, Banknote, BriefcaseBusiness, CalendarDays, Check, Clock3, MapPin } from 'lucide-react';
import { getTranslation } from '../i18n/translations';
import { getPublicJob } from '../data/publicCompanyData';
import { isPlainClick, jobPath, navigatePath, routePath } from '../routes';
import usePublicResource from '../hooks/usePublicResource';
import Seo from '../components/Seo';
import { pageSeo } from '../seo.mjs';
import './PublicPeoplePages.css';

function dateLabel(value, lang) {
  if (!value) return null;
  const date = new Date(/^\d{4}-\d{2}-\d{2}$/.test(String(value)) ? `${value}T00:00:00` : value);
  return Number.isNaN(date.getTime()) ? null : date.toLocaleDateString(lang === 'si' ? 'si-LK' : 'en-LK', { year: 'numeric', month: 'short', day: 'numeric' });
}

function TwoToneHeading({ text }) {
  const separator = text.lastIndexOf(' ');
  return separator < 0 ? text : <>{text.slice(0, separator)} <span>{text.slice(separator + 1)}</span></>;
}

export default function JobDetailPage({ jobId, lang = 'en', onNavigate }) {
  const t = key => getTranslation(lang, key);
  const go = path => navigatePath(path);
  const careersPath = routePath('careers');
  const loadJob = useCallback(() => jobId ? getPublicJob(jobId) : null, [jobId]);
  const { data: job, status, error } = usePublicResource(loadJob);
  const pending = status === 'loading' && Boolean(jobId);
  const seo = <Seo
    page={pageSeo('career-detail', { job: job && { ...job, status: job.publicStatus }, pending })}
    pendingPath={pending ? jobPath(jobId) : undefined}
  />;
  const backToCareers = event => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    go(careersPath);
  };

  if (pending) return <div className="public-people-page">{seo}<div className="people-status" role="status">{t('loadingJob')}</div></div>;
  if (!job) return <div className="public-people-page">{seo}<section className="people-section"><div className="people-empty"><BriefcaseBusiness size={30} /><h3>{error?.status === 404 ? t('jobNotFound') : t('jobUnavailableTitle')}</h3><p>{error?.status === 404 ? t('jobNotFoundDescription') : t('jobUnavailableDescription')}</p><a href={careersPath} className="people-primary-button" style={{ marginTop: 18 }} onClick={backToCareers}>{t('backToCareers')}</a></div></section></div>;

  const salaryMin = Number(job.salaryRange?.min);
  const salaryMax = Number(job.salaryRange?.max);
  const salary = job.salaryRange?.min != null && Number.isFinite(salaryMin) ? `${job.salaryRange.currency || 'LKR'} ${salaryMin.toLocaleString()}${Number.isFinite(salaryMax) && salaryMax > 0 ? ` – ${salaryMax.toLocaleString()}` : ''} ${t('careerPerMonth')}` : null;
  return (
    <div className="public-people-page people-job-detail-page">
      {seo}
      <section className="people-hero"><div className="people-hero-inner" style={{ textAlign: 'left' }}><div className="people-hero-nav-row"><a href={careersPath} className="people-secondary-button" onClick={backToCareers}><ArrowLeft size={15} /> {t('backToCareers')}</a><span className="hero-typography-badge">{job.department}</span></div><h1><TwoToneHeading text={job.title} /></h1><p className="people-hero-copy" style={{ marginLeft: 0 }}>{t('jobHeroDescription')}</p><div className="people-job-meta" style={{ marginTop: 20, color: 'rgba(255,255,255,.75)' }}><span><MapPin size={14} /> {job.location}</span><span><Clock3 size={14} /> {job.type}</span>{salary && <span className="people-job-salary" style={{ color: 'var(--people-blue)' }}><Banknote size={14} /> {salary}</span>}{job.deadline && dateLabel(job.deadline, lang) && <span><CalendarDays size={14} /> {t('jobApplyBy')} {dateLabel(job.deadline, lang)}</span>}</div></div></section>
      <section className="people-section"><div className="people-container"><div className="people-detail-grid"><div className="people-detail-stack"><article className="people-detail-card"><div className="people-detail-heading"><span className="people-eyebrow">{job.department}</span><h2><TwoToneHeading text={t('jobAboutRole')} /></h2><span className="our-products-underline" aria-hidden="true" /></div><p style={{ whiteSpace: 'pre-wrap' }}>{job.description}</p></article><article className="people-detail-card"><div className="people-detail-heading"><h2><TwoToneHeading text={t('jobRequirements')} /></h2><span className="our-products-underline" aria-hidden="true" /></div><ul className="people-check-list">{job.requirements.map(requirement => <li key={requirement}><Check size={15} /> <span style={{ whiteSpace: 'pre-wrap' }}>{requirement}</span></li>)}</ul></article><article className="people-detail-card"><div className="people-detail-heading"><h2><TwoToneHeading text={t('jobTechnicalSkills')} /></h2><span className="our-products-underline" aria-hidden="true" /></div><div className="people-skill-list">{job.skills.map(skill => <span className="people-skill" key={skill}>{skill}</span>)}</div></article></div><aside className="people-detail-card people-detail-side"><div className="people-detail-heading"><h3><TwoToneHeading text={t('jobInterestedTitle')} /></h3><span className="our-products-underline" aria-hidden="true" /></div><p>{t('jobInterestedDescription')}</p><a className="people-primary-button" href={`/careers/${job.id}/apply`} onClick={event => { event.preventDefault(); go(`/careers/${job.id}/apply`); }}>{t('careerApplyNow')} <ArrowRight size={16} /></a><button type="button" className="people-outline-button" onClick={() => onNavigate?.('contact')}>{t('jobContactHr')}</button><div className="people-fact-list"><div className="people-fact"><span>{t('teamDepartment')}</span><strong>{job.department}</strong></div><div className="people-fact"><span>{t('jobType')}</span><strong>{job.type}</strong></div>{salary && <div className="people-fact"><span>{t('jobSalary')}</span><strong>{salary}</strong></div>}{job.deadline && dateLabel(job.deadline, lang) && <div className="people-fact"><span>{t('jobDeadline')}</span><strong>{dateLabel(job.deadline, lang)}</strong></div>}</div></aside></div></div></section>
    </div>
  );
}
