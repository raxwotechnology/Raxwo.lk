import React, { useEffect } from 'react';
import {
  Bell, Cookie, CreditCard, Database, FileText, Globe2, Package,
  Pencil, Phone, RotateCcw, Scale, ShieldCheck, Target, Truck, Users,
} from 'lucide-react';
import HeroBadge from './HeroBadge';
import { getTranslation } from '../i18n/translations';
import { isPlainClick, navigate, routePath } from '../routes';
import '../HeroTypography.css';
import './LegalPageLayout.css';

const sectionIcons = {
  bell: Bell, cookie: Cookie, creditCard: CreditCard, database: Database,
  fileText: FileText, globe: Globe2, package: Package, pencil: Pencil,
  phone: Phone, returns: RotateCcw, scale: Scale, shield: ShieldCheck,
  target: Target, truck: Truck, users: Users,
};

function splitLegalHeading(title) {
  const separator = /\s+(?:&|and|සහ)\s+/i;
  const match = separator.exec(title);
  if (match) {
    const splitAt = match.index + match[0].length;
    return [title.slice(0, splitAt).trim(), title.slice(splitAt).trim()];
  }

  const words = title.trim().split(/\s+/);
  const splitAt = Math.ceil(words.length / 2);
  return [words.slice(0, splitAt).join(' '), words.slice(splitAt).join(' ')];
}

function LegalHeading({ title }) {
  const [primary, accent] = splitLegalHeading(title);
  return <>{primary}{accent && <> <span className="reference-accent inline">{accent}</span></>}</>;
}

function LegalBlocks({ blocks }) {
  return blocks.map((block, index) => {
    if (block.type === 'ul') {
      return <ul key={index}>{block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ul>;
    }
    if (block.type === 'ol') {
      return <ol key={index} type="a">{block.items.map((item, itemIndex) => <li key={itemIndex}>{item}</li>)}</ol>;
    }
    return <p key={index}>{block.text}</p>;
  });
}

export default function LegalPageLayout({ content, lang = 'en' }) {
  const t = (key) => getTranslation(lang, key);
  const HeroIcon = sectionIcons[content.heroIcon];

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const previousDescription = description?.content;
    document.title = `${content.title} | Raxwo.lk`;
    if (description) description.content = content.description;
    return () => {
      document.title = previousTitle;
      if (description) description.content = previousDescription;
    };
  }, [content.title, content.description]);

  return (
    <div className="legal-page">
      <section className="legal-hero page-hero-dark" aria-labelledby="legal-page-title">
        <div className="legal-hero-inner">
          <HeroBadge icon={HeroIcon}>{content.badge}</HeroBadge>
          <h1 id="legal-page-title" className="hero-typography-title">
            {content.heading[0]} <span className="hero-typography-accent">{content.heading[1]}</span>
          </h1>
          <p className="hero-typography-copy">{content.description}</p>
          <nav className="legal-breadcrumb" aria-label={lang === 'si' ? 'පිටු මාර්ගය' : 'Breadcrumb'}>
            <a href={routePath('home')} onClick={(event) => {
              if (!isPlainClick(event)) return;
              event.preventDefault();
              navigate('home');
            }}>{t('home')}</a>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{content.title}</span>
          </nav>
        </div>
      </section>

      <div className="legal-content-wrap">
        <article className="legal-content">
          <p className="legal-company"><span>Raxwo</span> <span className="reference-accent inline">(Pvt) Ltd.</span></p>
          <div className="legal-introduction">
            {content.introductionTitle && <h2><span className="legal-heading-text"><LegalHeading title={content.introductionTitle} /></span></h2>}
            <LegalBlocks blocks={content.introduction} />
          </div>
          {content.sections.map((section, index) => {
            const Icon = sectionIcons[section.icon];
            return (
              <section className="legal-section" key={index} aria-labelledby={`legal-section-${index + 1}`}>
                <h2 id={`legal-section-${index + 1}`}><Icon aria-hidden="true" /><span className="legal-heading-text"><LegalHeading title={section.title} /></span></h2>
                <LegalBlocks blocks={section.blocks} />
              </section>
            );
          })}
        </article>
      </div>
    </div>
  );
}
