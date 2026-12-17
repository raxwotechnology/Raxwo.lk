import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, FileText, UploadCloud } from 'lucide-react';
import { getTranslation } from '../i18n/translations';
import { getPublicJob } from '../data/publicCompanyData';
import { navigatePath } from '../routes';
import './PublicPeoplePages.css';

const initialForm = { name: '', email: '', phone: '', linkedin: '', portfolio: '', coverLetter: '' };

export default function ApplyPage({ jobId, lang = 'en' }) {
  const t = key => getTranslation(lang, key);
  const [job, setJob] = useState(null);
  const [status, setStatus] = useState('loading');
  const [form, setForm] = useState(initialForm);
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [notice, setNotice] = useState('');
  const go = path => navigatePath(path);

  useEffect(() => {
    let active = true;
    getPublicJob(jobId).then(data => { if (active) { setJob(data); setStatus(data ? 'ready' : 'empty'); } }).catch(() => active && setStatus('error'));
    return () => { active = false; };
  }, [jobId]);

  const setField = (field, value) => setForm(current => ({ ...current, [field]: value }));
  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = t('applicationRequired');
    if (!form.email.trim()) next.email = t('applicationRequired');
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) next.email = t('applicationInvalidEmail');
    if (form.linkedin && !/^https?:\/\//i.test(form.linkedin)) next.linkedin = t('applicationInvalidUrl');
    if (form.portfolio && !/^https?:\/\//i.test(form.portfolio)) next.portfolio = t('applicationInvalidUrl');
    if (!file) next.cv = t('applicationCvRequired');
    setErrors(next);
    return Object.keys(next).length === 0;
  };
  const handleFile = event => {
    const selected = event.target.files?.[0];
    if (!selected) return;
    const validType = /\.(pdf|doc|docx)$/i.test(selected.name);
    if (!validType) { setFile(null); setErrors(current => ({ ...current, cv: t('applicationCvType') })); return; }
    if (selected.size > 5 * 1024 * 1024) { setFile(null); setErrors(current => ({ ...current, cv: t('applicationCvSize') })); return; }
    setFile(selected); setErrors(current => ({ ...current, cv: undefined }));
  };
  const submit = event => {
    event.preventDefault();
    if (validate()) setNotice(t('applicationNotAvailable'));
  };

  if (status === 'loading') return <div className="public-people-page"><div className="people-status" role="status">{t('loadingJob')}</div></div>;
  if (!job) return <div className="public-people-page"><section className="people-section"><div className="people-empty"><h3>{t('jobNotFound')}</h3><button type="button" className="people-primary-button" style={{ marginTop: 18 }} onClick={() => go('/careers')}>{t('backToCareers')}</button></div></section></div>;

  return (
    <div className="public-people-page people-job-apply-page">
      <section className="people-hero"><div className="people-hero-inner" style={{ textAlign: 'left' }}><div className="people-hero-nav-row"><button type="button" className="people-secondary-button" onClick={() => go(`/careers/${job.id}`)}><ArrowLeft size={15} /> {t('backToJob')}</button><span className="hero-typography-badge">{job.department}</span></div><h1>{t('applicationTitleBefore')} <span>{job.title}</span></h1><p className="people-hero-copy" style={{ marginLeft: 0 }}>{job.location} · {job.type}</p></div></section>
      <section className="people-section"><div className="people-container"><div className="people-form-card"><div className="people-section-heading" style={{ marginBottom: 24 }}><span className="people-eyebrow">{t('applicationBadge')}</span><h2>{t('applicationFormTitle').split(' ').slice(0, -1).join(' ')} <span>{t('applicationFormTitle').split(' ').at(-1)}</span></h2><span className="our-products-underline" aria-hidden="true" /><p>{t('applicationFormDescription')}</p></div><div className="people-form-notice"><strong>{t('applicationNotAvailableTitle')}</strong> {t('applicationNotAvailableDescription')}</div>{notice && <div className="people-form-notice" role="status"><CheckCircle2 size={15} style={{ verticalAlign: 'middle', marginRight: 6 }} />{notice}</div>}
          <form onSubmit={submit} noValidate><div className="people-form-grid">
            <div className="people-form-field"><label htmlFor="application-name">{t('applicationFullName')} *</label><input id="application-name" className="people-form-input" value={form.name} onChange={event => setField('name', event.target.value)} placeholder={t('applicationFullNamePlaceholder')} />{errors.name && <p className="people-form-error">{errors.name}</p>}</div>
            <div className="people-form-field"><label htmlFor="application-email">{t('applicationEmail')} *</label><input id="application-email" type="email" className="people-form-input" value={form.email} onChange={event => setField('email', event.target.value)} placeholder={t('applicationEmailPlaceholder')} />{errors.email && <p className="people-form-error">{errors.email}</p>}</div>
            <div className="people-form-field"><label htmlFor="application-phone">{t('applicationPhone')}</label><input id="application-phone" className="people-form-input" value={form.phone} onChange={event => setField('phone', event.target.value)} placeholder="+94 77 xxx xxxx" /></div>
            <div className="people-form-field"><label htmlFor="application-linkedin">{t('applicationLinkedIn')}</label><input id="application-linkedin" className="people-form-input" value={form.linkedin} onChange={event => setField('linkedin', event.target.value)} placeholder="https://linkedin.com/in/yourprofile" />{errors.linkedin && <p className="people-form-error">{errors.linkedin}</p>}</div>
            <div className="people-form-field full"><label htmlFor="application-portfolio">{t('applicationPortfolio')}</label><input id="application-portfolio" className="people-form-input" value={form.portfolio} onChange={event => setField('portfolio', event.target.value)} placeholder="https://github.com/username or portfolio URL" />{errors.portfolio && <p className="people-form-error">{errors.portfolio}</p>}</div>
            <div className="people-form-field full"><label htmlFor="application-cover">{t('applicationCoverLetter')}</label><textarea id="application-cover" rows="5" className="people-form-input" value={form.coverLetter} onChange={event => setField('coverLetter', event.target.value)} placeholder={t('applicationCoverLetterPlaceholder')} /></div>
            <div className="people-form-field full"><label htmlFor="application-cv">{t('applicationCv')} *</label><label className={`people-file-label ${file ? 'has-file' : ''}`} htmlFor="application-cv"><input id="application-cv" type="file" accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={handleFile} />{file ? <><FileText size={28} /><strong>{file.name}</strong><span>{(file.size / 1024).toFixed(0)} KB · {t('applicationChangeFile')}</span></> : <><UploadCloud size={28} /><strong>{t('applicationUploadPrompt')}</strong><span>{t('applicationUploadHint')}</span></> }</label>{errors.cv && <p className="people-form-error">{errors.cv}</p>}</div>
          </div><div className="people-form-actions"><a className="people-outline-button" href={`/careers/${job.id}`} onClick={event => { event.preventDefault(); go(`/careers/${job.id}`); }}>{t('cancel')}</a><button className="people-primary-button" type="submit">{t('applicationSubmit')} <ArrowRight size={16} /></button></div></form>
        </div></div></section>
    </div>
  );
}
