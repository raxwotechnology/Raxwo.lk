import React from 'react';
import { ArrowRight, UserRound, Users } from 'lucide-react';
import './PageHero.css';

export default function OurTeamPage() {
  return (
    <div className="bg-white text-slate-900 font-sans">
      <section className="page-hero-dark bg-[var(--brand-purple)] px-6 py-16 text-white sm:px-10 lg:px-16">
        <div className="mx-auto max-w-7xl">
          <h1 className="page-hero-title page-hero-banner-title">Our Team</h1>
          <nav aria-label="Breadcrumb" className="mt-5 flex items-center gap-2 text-sm text-white/80">
            <a href="/" className="hover:text-[var(--brand-blue)]">Home</a><span aria-hidden="true">/</span><span aria-current="page">Our Team</span>
          </nav>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-6 py-16 sm:px-10 lg:px-16">
        <span className="font-semibold uppercase tracking-wider text-[var(--brand-blue)]">The people behind Raxwo</span>
        <h2 className="page-hero-title page-hero-accent mt-3">Building software together</h2>
        <p className="page-hero-copy mt-4 max-w-3xl">Our Sri Lankan team brings software engineering, design, and digital marketing together to help businesses grow. We build and maintain our software in house and work directly with customers to understand their needs.</p>
        <article className="mt-10 max-w-sm rounded-2xl border border-slate-200 bg-slate-50 p-8 shadow-sm">
          <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-[var(--brand-purple)] text-[var(--brand-blue)]"><UserRound size={38} aria-hidden="true" /></div>
          <h3 className="mt-6 text-xl font-bold">H R Sheheran</h3>
          <p className="mt-1 text-slate-600">CEO &amp; Founder</p>
        </article>
        <div className="mt-12 flex items-center gap-3 text-slate-600"><Users className="text-[var(--brand-blue)]" aria-hidden="true" /><p>Meet the company and learn how we work.</p></div>
        <a href="/about" className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[var(--brand-purple)] px-5 py-3 font-semibold text-white hover:bg-[#33284d]">About Raxwo <ArrowRight size={18} aria-hidden="true" /></a>
      </section>
    </div>
  );
}
