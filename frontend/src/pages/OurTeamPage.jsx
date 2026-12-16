import React from 'react';
import { ArrowRight, UserRound, Users } from 'lucide-react';
import './PageHero.css';
import '../HeroTypography.css';
import HeroBadge from '../components/HeroBadge';
import useCompanyList from '../hooks/useCompanyList';

export default function OurTeamPage({ lang = 'en' }) {
  const isSi = lang === 'si';
  const { items: members, status } = useCompanyList('team', 'employees');
  return (
    <div className="bg-white text-brand-ink font-sans">
      <section className="page-hero-dark bg-[var(--brand-purple)] px-6 py-16 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <HeroBadge icon={Users}>{isSi ? 'ආයතනික සංවිධානය සහ නායකත්වය' : 'Corporate Organization & Leadership'}</HeroBadge>
          <h1 className="page-hero-title page-hero-banner-title hero-typography-title">Our Team</h1>
          <nav aria-label="Breadcrumb" className="mt-5 flex items-center gap-2 text-sm text-white/80">
            <a href="/" className="hover:text-[var(--brand-blue)]">Home</a><span aria-hidden="true">/</span><span aria-current="page">Our Team</span>
          </nav>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
        <span className="font-semibold uppercase tracking-wider text-[var(--brand-blue)]">The people behind Raxwo</span>
        <h2 className="page-hero-title mt-3">Building software together</h2>
        <p className="page-hero-copy mt-4 max-w-3xl">Our Sri Lankan team brings software engineering, design, and digital marketing together to help businesses grow. We build and maintain our software in house and work directly with customers to understand their needs.</p>
        {status === 'loading' && <p className="mt-10 text-brand-muted" role="status">Loading the team…</p>}
        {status === 'error' && <p className="mt-10 text-brand-muted" role="status">The team directory is temporarily unavailable.</p>}
        {status === 'ready' && members.length === 0 && (
          <p className="mt-10 text-brand-muted" role="status">There are no team profiles to display.</p>
        )}
        {members.length > 0 && (
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {members.map(member => (
              <li key={member.id} className="rounded-2xl border border-brand-border bg-brand-tint p-6 shadow-sm">
                <div className="relative flex h-20 w-20 items-center justify-center overflow-hidden rounded-2xl bg-[var(--brand-purple)] text-[var(--brand-blue)]">
                  <UserRound size={38} aria-hidden="true" />
                  {member.photo && (
                    <img src={member.photo} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover"
                      onError={event => { event.currentTarget.hidden = true; }} />
                  )}
                </div>
                <h3 className="mt-5 text-xl font-bold">{member.name}</h3>
                {member.designation && <p className="mt-1 text-brand-muted">{member.designation}</p>}
                {member.department && <p className="mt-1 text-sm text-brand-muted">{member.department}</p>}
              </li>
            ))}
          </ul>
        )}
        <div className="mt-12 flex items-center gap-3 text-brand-muted"><Users className="text-[var(--brand-blue)]" aria-hidden="true" /><p>Meet the company and learn how we work.</p></div>
        <a href="/about" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--brand-purple)] px-5 py-3 font-semibold text-white hover:bg-[#33284d]">About Raxwo <ArrowRight size={18} aria-hidden="true" /></a>
      </section>
    </div>
  );
}
