import React, { useEffect, useId, useRef, useState } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { getTranslation } from '../i18n/translations';
import { activeSeasonalCampaign } from '../data/seasonalCampaigns';
import { isPlainClick, navigate, routePath } from '../routes';
import './SeasonalPromotion.css';

const snowflakes = [
  { left: '8%', delay: '-1s', duration: '8s', size: '12px', opacity: 0.72 },
  { left: '17%', delay: '-5s', duration: '11s', size: '10px', opacity: 0.48 },
  { left: '29%', delay: '-3s', duration: '9s', size: '15px', opacity: 0.64 },
  { left: '43%', delay: '-7s', duration: '12s', size: '10px', opacity: 0.52 },
  { left: '56%', delay: '-2s', duration: '10s', size: '18px', opacity: 0.44 },
  { left: '69%', delay: '-6s', duration: '8.5s', size: '11px', opacity: 0.58 },
  { left: '79%', delay: '-4s', duration: '13s', size: '14px', opacity: 0.42 },
  { left: '90%', delay: '-8s', duration: '10.5s', size: '10px', opacity: 0.62 },
];

const lights = ['#f4d38c', '#d94343', '#20b2f5', '#41bf8a', '#f4d38c', '#d94343', '#20b2f5', '#41bf8a', '#f4d38c', '#d94343', '#20b2f5', '#41bf8a'];
const confetti = [
  { left: '9%', top: '18%', color: '#f4d38c', rotate: '-16deg', delay: '-1s' },
  { left: '22%', top: '9%', color: '#20b2f5', rotate: '24deg', delay: '-4s' },
  { left: '35%', top: '22%', color: '#f4d38c', rotate: '62deg', delay: '-2s' },
  { left: '48%', top: '11%', color: '#20b2f5', rotate: '-35deg', delay: '-5s' },
  { left: '62%', top: '25%', color: '#f4d38c', rotate: '11deg', delay: '-3s' },
  { left: '77%', top: '13%', color: '#20b2f5', rotate: '-54deg', delay: '-6s' },
  { left: '89%', top: '28%', color: '#f4d38c', rotate: '36deg', delay: '-2.5s' },
];

function getRemainingTime(endDate) {
  const milliseconds = Math.max(0, Date.parse(endDate) - Date.now()) || 0;
  const totalSeconds = Math.floor(milliseconds / 1000);
  return {
    total: milliseconds,
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60,
  };
}

function formatNumber(value) { return String(value).padStart(2, '0'); }

function isCampaignActive(campaign) {
  const now = Date.now();
  return campaign.enabled && now >= new Date(campaign.startDate).getTime() && now < new Date(campaign.endDate).getTime();
}

function ChristmasLights() {
  return (
    <div className="seasonal-lights" aria-hidden="true">
      <span className="seasonal-lights-wire" />
      {lights.map((color, index) => <i key={`${color}-${index}`} style={{ '--light-color': color, '--light-delay': `${index * 0.16}s` }} />)}
    </div>
  );
}

function SantaSleigh() {
  return (
    <div className="seasonal-santa-flight">
      <img className="seasonal-santa" src="/seasonal/christmas-santa-sleigh.png" alt="Santa in a sleigh pulled by reindeer" width="900" height="300" decoding="async" />
    </div>
  );
}

function ChristmasTree() {
  return (
    <img className="seasonal-tree" src="/seasonal/christmas-tree-gifts.png" alt="Decorated Christmas tree and wrapped gifts" width="600" height="705" decoding="async" />
  );
}

function NewYearDecorations() {
  return (
    <div className="seasonal-new-year-art" aria-hidden="true">
      <div className="seasonal-confetti">{confetti.map((piece, index) => <i key={index} style={{ '--confetti-left': piece.left, '--confetti-top': piece.top, '--confetti-color': piece.color, '--confetti-rotate': piece.rotate, '--confetti-delay': piece.delay }} />)}</div>
      <svg className="seasonal-fireworks" viewBox="0 0 360 190">
        <g fill="none" strokeLinecap="round">
          <g stroke="#f4d38c" strokeWidth="2"><path d="M76 65 76 15M76 65 38 30M76 65l42-32M76 65 45 76M76 65l42 17M76 65l-3 40M76 65l-29 37" /><circle cx="76" cy="65" r="7" /></g>
          <g stroke="#20b2f5" strokeWidth="1.8"><path d="m258 78 0-48m0 48 35-30m-35 30 39 10m-39-10-24 34m24-34-35-2m35 2 15 38" /><circle cx="258" cy="78" r="6" /></g>
        </g>
      </svg>
      <span className="seasonal-balloon balloon-gold" /><span className="seasonal-balloon balloon-blue" />
    </div>
  );
}

function SeasonalDecorations({ theme, animationEnabled }) {
  if (theme === 'new-year') return <NewYearDecorations />;
  if (theme !== 'christmas') return null;
  return <><ChristmasLights /><div className="seasonal-snow" aria-hidden="true">{snowflakes.map((flake, index) => <span key={index} style={{ '--left': flake.left, '--delay': flake.delay, '--duration': flake.duration, '--size': flake.size, '--opacity': flake.opacity }}>❄</span>)}</div>{animationEnabled && <SantaSleigh />}</>;
}

function CountdownBox({ label, value }) {
  return <div className="seasonal-countdown-box"><span key={value} className="seasonal-countdown-value">{formatNumber(value)}</span><span className="seasonal-countdown-label">{label}</span></div>;
}

export default function SeasonalPromotion({ campaign = activeSeasonalCampaign, lang = 'en', preview = false }) {
  const [remaining, setRemaining] = useState(() => getRemainingTime(campaign.endDate));
  const [isVisible, setIsVisible] = useState(() => isCampaignActive(campaign));
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef(null);
  const titleId = useId();
  const shouldRender = preview || isVisible;
  const t = (key, field = key) => campaign.copy?.[field] || getTranslation(lang, key);

  useEffect(() => {
    const updateCountdown = () => {
      const next = getRemainingTime(campaign.endDate);
      setRemaining(next);
      setIsVisible(isCampaignActive(campaign));
    };
    updateCountdown();
    const timer = window.setInterval(updateCountdown, 1000);
    return () => window.clearInterval(timer);
  }, [campaign]);

  useEffect(() => {
    if (!sectionRef.current || !('IntersectionObserver' in window)) return undefined;
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry.isIntersecting), { rootMargin: '120px 0px' });
    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, [shouldRender]);

  if (!shouldRender) return null;

  const handleExplore = (event) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    navigate('products');
  };
  const handleContact = (event) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    navigate('contact');
  };

  return (
    <section ref={sectionRef} className={`seasonal-promotion seasonal-promotion--${campaign.theme} ${isInView ? '' : 'is-paused'} ${campaign.animationEnabled ? '' : 'is-static'}`} aria-labelledby={titleId}>
      <div className="seasonal-promotion-inner">
        <SeasonalDecorations theme={campaign.theme} animationEnabled={campaign.animationEnabled} />
        <div className="seasonal-promotion-grid">
          <div className="seasonal-promotion-copy">
            <span className="seasonal-promotion-badge">{t(campaign.badgeKey, 'badgeKey')}</span>
            <h2 id={titleId}><span>{t(campaign.headingKey, 'headingKey')}</span><span className="seasonal-promotion-accent">{t(campaign.accentHeadingKey, 'accentHeadingKey')}</span></h2>
            <p className={`seasonal-promotion-description${lang === 'si' ? ' site-description' : ''}`}>{t(campaign.descriptionKey, 'descriptionKey')}</p>
            <div className="seasonal-promotion-actions">
              <a href={preview ? undefined : routePath('products')} className="seasonal-button seasonal-button-primary" onClick={preview ? undefined : handleExplore}>{t(campaign.primaryCtaKey, 'primaryCtaKey')} <ArrowRight size={16} aria-hidden="true" /></a>
              <a href={preview ? undefined : routePath('contact')} className="seasonal-button seasonal-button-secondary" onClick={preview ? undefined : handleContact}><Mail size={15} aria-hidden="true" /> {t(campaign.secondaryCtaKey, 'secondaryCtaKey')}</a>
            </div>
          </div>
          <div className="seasonal-promotion-offer">
            <span className="seasonal-promotion-save-label">{t(campaign.discountLabelKey, 'discountLabelKey')}</span>
            <div className="seasonal-promotion-discount"><strong>{campaign.discountPercentage}%</strong><span>{campaign.copy?.discountSuffix || 'OFF'}</span></div>
            <p className={lang === 'si' ? 'site-description' : undefined}>{t(campaign.supportingTextKey, 'supportingTextKey')}</p>
            {campaign.showCountdown !== false && <>
            <span className="seasonal-countdown-heading">{t(campaign.countdownHeadingKey, 'countdownHeadingKey')}</span>
            <div className="seasonal-countdown" aria-label={`${t(campaign.countdownHeadingKey, 'countdownHeadingKey')}: ${remaining.days} days, ${remaining.hours} hours, ${remaining.minutes} minutes, ${remaining.seconds} seconds`}>
              <CountdownBox label={t('seasonalDays')} value={remaining.days} /><CountdownBox label={t('seasonalHours')} value={remaining.hours} /><CountdownBox label={t('seasonalMinutes')} value={remaining.minutes} /><CountdownBox label={t('seasonalSeconds')} value={remaining.seconds} />
            </div>
            </>}
          </div>
        </div>
        <p className="seasonal-promotion-footer">{t(campaign.footerKey, 'footerKey')}{' '}<a href={preview ? undefined : routePath('terms-conditions')} onClick={preview ? undefined : (event) => { if (!isPlainClick(event)) return; event.preventDefault(); navigate('terms-conditions'); }}>{t('seasonalTerms')}</a></p>
      </div>
      {campaign.theme === 'christmas' && <ChristmasTree />}
      {campaign.theme === 'new-year' && <strong className="seasonal-new-year-number" aria-hidden="true">2027</strong>}
    </section>
  );
}
