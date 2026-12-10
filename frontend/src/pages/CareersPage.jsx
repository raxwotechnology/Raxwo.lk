import React from 'react';
import { ArrowRight, BriefcaseBusiness } from 'lucide-react';
import './PageHero.css';
import '../HeroTypography.css';
import HeroBadge from '../components/HeroBadge';

export default function CareersPage({ lang = 'en' }) {
  const isSi = lang === 'si';
  return (
    <div className="bg-white text-brand-ink font-sans">
      <section className="page-hero-dark bg-[var(--brand-purple)] px-6 py-16 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <HeroBadge icon={BriefcaseBusiness}>{isSi ? 'වෘත්තීය අවස්ථා' : 'Career Opportunities'}</HeroBadge>
          <h1 className="page-hero-title page-hero-banner-title hero-typography-title">Careers</h1>
          <nav aria-label="Breadcrumb" className="mt-5 flex items-center gap-2 text-sm text-white/80">
            <a href="/" className="hover:text-[var(--brand-blue)]">Home</a><span aria-hidden="true">/</span><span aria-current="page">Careers</span>
          </nav>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
        <span className="font-semibold uppercase tracking-wider text-[var(--brand-blue)]">Work with Raxwo</span>
        <h2 className="page-hero-title mt-3">Join our work in software and digital solutions</h2>
        <p className="page-hero-copy mt-4 max-w-3xl">Our team works across software development, design, and digital marketing for businesses in Sri Lanka and beyond. Information about current vacancies and how to apply has not been published yet.</p>
        <div className="mt-10 max-w-2xl rounded-2xl border border-brand-border bg-brand-tint p-8 shadow-sm">
          <BriefcaseBusiness size={32} className="text-[var(--brand-blue)]" aria-hidden="true" />
          <h3 className="mt-5 text-xl font-bold">Current opportunities</h3>
          <p className="mt-2 text-brand-muted">There are no roles listed on this page at present. Check back for published opportunities.</p>
        </div>
        <a href="/our-team" className="mt-10 inline-flex items-center gap-2 rounded-xl bg-[var(--brand-purple)] px-5 py-3 font-semibold text-white hover:bg-[#33284d]">Meet our team <ArrowRight size={18} aria-hidden="true" /></a>
      </section>
    </div>
  );
}
