import React, { useMemo, useState } from 'react';
import {
  ArrowRight, Grid2X2, Layers3, Search, Users, X,
} from 'lucide-react';
import { getTranslation } from '../i18n/translations';
import { classifyEmployee, getPublicEmployees } from '../data/publicCompanyData';
import usePublicResource from '../hooks/usePublicResource';
import { navigatePath } from '../routes';
import './PublicPeoplePages.css';
import '../HeroTypography.css';

const levelLabels = {
  director: { title: 'teamLeadershipTitle', description: 'teamLeadershipDescription', badge: 'teamExecutiveBadge' },
  manager: { title: 'teamManagersTitle', description: 'teamManagersDescription', badge: 'teamLeadBadge' },
  employee: { title: 'teamSpecialistsTitle', description: 'teamSpecialistsDescription', badge: 'teamSpecialistBadge' },
};

const cultureItems = [
  { emoji: '💡', title: 'teamCultureInnovation', description: 'teamCultureInnovationDescription' },
  { emoji: '🤝', title: 'teamCultureCollaboration', description: 'teamCultureCollaborationDescription' },
  { emoji: '📈', title: 'teamCultureGrowth', description: 'teamCultureGrowthDescription' },
  { emoji: '🛡️', title: 'teamCultureQuality', description: 'teamCultureQualityDescription' },
];
const EMPTY_LIST = [];

function TwoToneHeading({ text }) {
  const separator = text.lastIndexOf(' ');
  return separator < 0 ? text : <>{text.slice(0, separator)} <span>{text.slice(separator + 1)}</span></>;
}

function TeamCard({ member, level, onSelect, t }) {
  const [imageFailed, setImageFailed] = useState(false);
  const displayName = member.name || 'Team Member';
  return (
    <button type="button" className="people-card" onClick={() => onSelect(member)}>
      <div className="people-card-top">
        <div className="people-avatar">
          {member.profilePhoto && !imageFailed ? <img src={member.profilePhoto} alt={displayName} loading="lazy" onError={() => setImageFailed(true)} /> : displayName.charAt(0).toUpperCase()}
        </div>
        <div style={{ minWidth: 0 }}>
          <h3>{displayName}</h3>
          <p className="people-designation">{member.designation || t('teamSpecialistBadge')}</p>
          <p className="people-department">{member.department || 'Raxwo Technology'}</p>
        </div>
      </div>
      <div className="people-card-footer"><span className="people-level">{t(levelLabels[level].badge)}</span><span>{t('teamViewProfile')} <ArrowRight size={13} style={{ display: 'inline', verticalAlign: 'middle' }} /></span></div>
    </button>
  );
}

function TeamModal({ member, onClose, t }) {
  const [imageFailed, setImageFailed] = useState(false);
  if (!member) return null;
  const level = classifyEmployee(member);
  return (
    <div className="people-modal-backdrop" role="presentation" onClick={onClose}>
      <div className="people-modal" role="dialog" aria-modal="true" aria-labelledby="team-profile-title" onClick={event => event.stopPropagation()}>
        <div className="people-modal-header">
          <button type="button" className="people-modal-close" aria-label={t('close')} onClick={onClose}><X size={17} /></button>
          <div className="people-modal-profile"><div className="people-avatar">{member.profilePhoto && !imageFailed ? <img src={member.profilePhoto} alt={member.name || 'Team Member'} onError={() => setImageFailed(true)} /> : (member.name || 'T').charAt(0).toUpperCase()}</div><div style={{ minWidth: 0 }}><h3 id="team-profile-title">{member.name}</h3><p className="people-designation">{member.designation}</p><p className="people-department" style={{ color: 'rgba(255,255,255,.7)' }}>{member.department}</p></div></div>
        </div>
        <div className="people-modal-body">
          {[[t('teamDepartment'), member.department], [t('teamEmploymentType'), member.employmentType], [t('teamRoleLevel'), member.roleLevel || t(levelLabels[level].badge)], [t('teamStatus'), member.activeMemberStatus]].filter(([, value]) => value !== undefined && value !== null && value !== '').map(([label, value]) => <div className="people-modal-row" key={label}><span>{label}</span><span>{typeof value === 'boolean' ? (value ? t('teamActiveMember') : t('teamInactiveMember')) : value}</span></div>)}
          {member.bio && <p className="people-modal-bio">{member.bio}</p>}
          <button type="button" className="people-primary-button" style={{ width: '100%', marginTop: 20 }} onClick={onClose}>{t('close')}</button>
        </div>
      </div>
    </div>
  );
}

export default function OurTeamPage({ lang = 'en' }) {
  const t = key => getTranslation(lang, key);
  const [search, setSearch] = useState('');
  const [department, setDepartment] = useState('all');
  const [viewMode, setViewMode] = useState('hierarchy');
  const [selectedMember, setSelectedMember] = useState(null);

  const { data: employeeData, status, error } = usePublicResource(getPublicEmployees);
  const employees = employeeData?.employees || EMPTY_LIST;

  const departments = useMemo(() => [...new Set(employees.map(member => member.department).filter(Boolean))], [employees]);
  const filteredEmployees = useMemo(() => {
    const term = search.trim().toLowerCase();
    return employees.filter(member => {
      const matchesSearch = !term || [member.name, member.designation, member.department].some(value => String(value || '').toLowerCase().includes(term));
      return matchesSearch && (department === 'all' || member.department === department);
    });
  }, [department, employees, search]);
  const groups = useMemo(() => ({
    director: filteredEmployees.filter(member => classifyEmployee(member) === 'director'),
    manager: filteredEmployees.filter(member => classifyEmployee(member) === 'manager'),
    employee: filteredEmployees.filter(member => classifyEmployee(member) === 'employee'),
  }), [filteredEmployees]);
  const go = path => navigatePath(path);
  const clearFilters = () => { setSearch(''); setDepartment('all'); };

  return (
    <div className="public-people-page people-team-page">
      <section className="people-hero"><div className="people-hero-inner"><span className="hero-typography-badge"><Users size={14} /> {t('teamHeroBadge')}</span><h1 className="hero-typography-title">{t('teamHeroTitleBefore')} <span className="hero-typography-accent">{t('teamHeroTitleAccent')}</span></h1><p className="people-hero-copy">{t('teamHeroDescription')}</p></div></section>
      {status === 'ready' && <div className="people-stats" aria-label={t('teamStatistics')}>{[['director', 'teamLeadershipShort'], ['manager', 'teamManagersShort'], ['employee', 'teamSpecialistsShort']].map(([level, label]) => <div className="people-stat" key={level}><strong>{employees.filter(member => classifyEmployee(member) === level).length}</strong><span>{t(label)}</span></div>)}</div>}

      <section className="people-section"><div className="people-container">
        <div className="people-section-heading"><span className="people-eyebrow reference-label">{t('teamSectionBadge')}</span><h2>{t('teamSectionTitleBefore')} <span>{t('teamSectionTitleAccent')}</span></h2><span className="our-products-underline" aria-hidden="true" /><p>{t('teamSectionDescription')}</p></div>
        <div className="people-filter"><div className="people-filter-row"><div className="people-search-wrap"><Search size={17} aria-hidden="true" /><input className="people-search" value={search} onChange={event => setSearch(event.target.value)} placeholder={t('teamSearchPlaceholder')} aria-label={t('teamSearchLabel')} />{search && <button type="button" aria-label={t('clear')} onClick={() => setSearch('')} style={{ position: 'absolute', right: 12, top: '50%', border: 0, background: 'transparent', color: '#8990a3', cursor: 'pointer', transform: 'translateY(-50%)' }}><X size={15} /></button>}</div><div className="people-view-toggle" aria-label={t('teamViewLabel')}><button type="button" className={viewMode === 'hierarchy' ? 'active' : ''} onClick={() => setViewMode('hierarchy')}><Layers3 size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> {t('teamHierarchyView')}</button><button type="button" className={viewMode === 'grid' ? 'active' : ''} onClick={() => setViewMode('grid')}><Grid2X2 size={14} style={{ display: 'inline', verticalAlign: 'middle' }} /> {t('teamGridView')}</button></div></div><div className="people-pills"><button type="button" className={`people-pill ${department === 'all' ? 'active' : ''}`} onClick={() => setDepartment('all')}>{t('allDepartments')} ({employees.length})</button>{departments.map(dept => <button type="button" className={`people-pill ${department === dept ? 'department-active' : ''}`} key={dept} onClick={() => setDepartment(dept)}>{dept} ({employees.filter(member => member.department === dept).length})</button>)}</div></div>
        {status === 'loading' && <div className="people-status" role="status">{t('loadingTeam')}</div>}
        {status === 'error' && <div className="people-empty" role="status"><Users size={30} /><h3>{error?.code === 'CONFIG_MISSING' ? t('teamConfigTitle') : t('teamErrorTitle')}</h3><p>{error?.code === 'CONFIG_MISSING' ? t('teamConfigDescription') : t('teamErrorDescription')}</p></div>}
        {status === 'ready' && filteredEmployees.length === 0 && <div className="people-empty"><Users size={30} /><h3>{t('teamEmptyTitle')}</h3><p>{t('teamEmptyDescription')}</p><button type="button" className="people-clear-button" onClick={clearFilters}>{t('clearFilters')}</button></div>}
        {status === 'ready' && filteredEmployees.length > 0 && (viewMode === 'hierarchy' ? <div>{['director', 'manager', 'employee'].map(level => groups[level].length > 0 && <div className="people-group" key={level}><div className="people-group-header"><div><h2><TwoToneHeading text={t(levelLabels[level].title)} /></h2><p>{t(levelLabels[level].description)}</p></div><span className="people-count">{groups[level].length} {t(groups[level].length === 1 ? 'teamMember' : 'teamMembers')}</span></div><div className={`people-team-grid ${level === 'employee' ? 'specialists' : ''}`}>{groups[level].map(member => <TeamCard key={member.id} member={member} level={level} onSelect={setSelectedMember} t={t} />)}</div></div>)}</div> : <div className="people-group"><div className="people-group-header"><div><h2><TwoToneHeading text={t('teamAllMembers')} /></h2></div><span className="people-count">{filteredEmployees.length} {t(filteredEmployees.length === 1 ? 'teamMember' : 'teamMembers')}</span></div><div className="people-team-grid all-members">{filteredEmployees.map(member => <TeamCard key={member.id} member={member} level={classifyEmployee(member)} onSelect={setSelectedMember} t={t} />)}</div></div>)}
      </div></section>

      <section className="people-culture people-dot-pattern"><div className="people-container"><div className="people-section-heading"><span className="people-eyebrow reference-label">{t('teamCultureBadge')}</span><h2>{t('teamCultureTitleBefore')} <span>{t('teamCultureTitleAccent')}</span></h2><span className="our-products-underline" aria-hidden="true" /><p>{t('teamCultureDescription')}</p></div><div className="people-value-grid">{cultureItems.map(({ emoji, title, description }) => <div className="people-value-card" key={title}><div className="people-value-icon" aria-hidden="true">{emoji}</div><h3>{t(title)}</h3><p>{t(description)}</p></div>)}</div><div className="people-cta"><div><span className="hero-typography-badge" style={{ marginBottom: 0 }}>{t('teamCtaBadge')}</span><h2 className="reference-title"><TwoToneHeading text={t('teamCtaTitle')} /></h2><p>{t('teamCtaDescription')}</p></div><div className="people-cta-actions"><a className="people-primary-button" href="/careers" onClick={event => { event.preventDefault(); go('/careers'); }}>{t('teamExploreCareers')} <ArrowRight size={16} /></a><a className="people-secondary-button" href="/contact" onClick={event => { event.preventDefault(); go('/contact'); }}>{t('teamContactUs')}</a></div></div></div></section>
      <TeamModal key={selectedMember?.id || 'closed'} member={selectedMember} onClose={() => setSelectedMember(null)} t={t} />
    </div>
  );
}
