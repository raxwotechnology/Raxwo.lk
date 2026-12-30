import React, { useMemo, useState } from 'react';
import { ArrowRight, Banknote, BriefcaseBusiness, Clock3, MapPin, Search, Users } from 'lucide-react';
import { getTranslation } from '../i18n/translations';
import { getPublicJobs } from '../data/publicCompanyData';
import { navigatePath } from '../routes';
import usePublicResource from '../hooks/usePublicResource';
import { getPublicFilterFieldClasses } from '../styles/publicFilterStyles';
import './PublicPeoplePages.css';
import '../HeroTypography.css';

const benefits = [
  { emoji: '💼', title: 'careerBenefitProjects', description: 'careerBenefitProjectsDescription' },
  { emoji: '📈', title: 'careerBenefitGrowth', description: 'careerBenefitGrowthDescription' },
  { emoji: '💰', title: 'careerBenefitPay', description: 'careerBenefitPayDescription' },
];
const EMPTY_LIST = [];

function salaryLabel(job, t) {
  if (!job.salaryRange?.min) return null;
  const max = job.salaryRange.max ? ` – ${job.salaryRange.max.toLocaleString()}` : '';
  return `${job.salaryRange.currency || 'LKR'} ${job.salaryRange.min.toLocaleString()}${max} ${t('careerPerMonth')}`;
}

export default function CareersPage({ lang = 'en' }) {
  const t = key => getTranslation(lang, key);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('all');
  const go = path => navigatePath(path);
  const ctaAccent = lang === 'si' ? 'නොපෙනේද?' : 'right role?';
  const ctaLead = t('careerCtaTitle').slice(0, -ctaAccent.length).trimEnd();
  const filterField = getPublicFilterFieldClasses();

  const { data: jobData, status, error } = usePublicResource(getPublicJobs);
  const jobs = jobData?.jobs || EMPTY_LIST;

  const departments = useMemo(() => [...new Set(jobs.map(job => job.department).filter(Boolean))], [jobs]);
  const filteredJobs = useMemo(() => {
    const term = search.trim().toLowerCase();
    return jobs.filter(job => {
      const matchesSearch = !term || [job.title, job.department, job.location, job.type].some(value => String(value || '').toLowerCase().includes(term));
      return matchesSearch && (department === 'all' || job.department === department);
    });
  }, [department, jobs, search]);

  return (
    <div className="public-people-page people-careers-page">
      <section className="people-hero"><div className="people-hero-inner"><span className="hero-typography-badge"><BriefcaseBusiness size={14} /> {t('careerHeroBadge')}</span><h1 className="hero-typography-title">{t('careerHeroTitleBefore')} <span className="hero-typography-accent">{t('careerHeroTitleAccent')}</span></h1><p className="people-hero-copy">{t('careerHeroDescription')}</p><div className="career-benefits">{benefits.map(({ emoji, title, description }) => <div className="career-benefit" key={title}><div className="career-benefit-icon" aria-hidden="true">{emoji}</div><h3>{t(title)}</h3><p>{t(description)}</p></div>)}</div></div></section>

      <section className="people-section"><div className="people-container"><div className="people-section-heading"><span className="people-eyebrow reference-label">{t('careerJobsBadge')}</span><h2>{t('careerJobsTitleBefore')} <span>{t('careerJobsTitleAccent')}</span></h2><p>{t('careerJobsDescription')}</p></div><div className="career-toolbar"><div className="people-search-wrap"><Search size={17} aria-hidden="true" /><input className={`career-search ${filterField}`} value={search} onChange={event => setSearch(event.target.value)} placeholder={t('careerSearchPlaceholder')} aria-label={t('careerSearchLabel')} /></div><select className={`career-department ${filterField}`} value={department} onChange={event => setDepartment(event.target.value)} aria-label={t('careerDepartmentLabel')}><option value="all">{t('allDepartments')}</option>{departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}</select></div>
        {status === 'loading' && <div className="people-status" role="status">{t('loadingJobs')}</div>}
        {status === 'error' && <div className="people-empty" role="status"><BriefcaseBusiness size={30} /><h3>{error?.code === 'CONFIG_MISSING' ? t('careerConfigTitle') : t('careerErrorTitle')}</h3><p>{error?.code === 'CONFIG_MISSING' ? t('careerConfigDescription') : t('careerErrorDescription')}</p></div>}
        {status === 'ready' && filteredJobs.length === 0 && <div className="people-empty"><BriefcaseBusiness size={30} /><h3>{t('careerEmptyTitle')}</h3><p>{t('careerEmptyDescription')}</p></div>}
        {status === 'ready' && filteredJobs.length > 0 && <div className="career-list">{filteredJobs.map(job => <article className="people-job-card" key={job.id}><div className="people-job-icon"><BriefcaseBusiness size={21} /></div><div className="people-job-main"><h3>{job.title}</h3><div className="people-job-meta"><span className="people-job-meta-tag"><BriefcaseBusiness size={13} /> {job.department}</span><span className="people-job-meta-tag"><MapPin size={13} /> {job.location}</span><span className="people-job-meta-tag people-job-type"><Clock3 size={13} /> {job.type}</span>{salaryLabel(job, t) && <span className="people-job-salary"><Banknote size={13} /> {salaryLabel(job, t)}</span>}</div></div><div className="people-job-actions"><a className="people-outline-button" href={`/careers/${job.id}`} onClick={event => { event.preventDefault(); go(`/careers/${job.id}`); }}>{t('careerViewDetails')}</a><a className="people-primary-button" href={`/careers/${job.id}/apply`} onClick={event => { event.preventDefault(); go(`/careers/${job.id}/apply`); }}>{t('careerApplyNow')} <ArrowRight size={14} /></a></div></article>)}</div>}
      </div></section>
      <section className="people-section" style={{ paddingTop: 0 }}><div className="people-container"><div className="people-cta"><div><span className="hero-typography-badge" style={{ marginBottom: 0 }}><Users size={14} /> {t('careerCtaBadge')}</span><h2 className="career-cta-title"><span className="career-cta-ink">{ctaLead}</span>{' '}<span className="career-cta-accent">{ctaAccent}</span></h2><p>{t('careerCtaDescription')}</p></div><a className="people-secondary-button" href="/our-team" onClick={event => { event.preventDefault(); go('/our-team'); }}>{t('careerMeetTeam')} <ArrowRight size={16} /></a></div></div></section>
    </div>
  );
}
