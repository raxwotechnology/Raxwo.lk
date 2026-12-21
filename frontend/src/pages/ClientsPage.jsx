import { useState } from 'react';
import { Building2 } from 'lucide-react';
import HeroBadge from '../components/HeroBadge';
import { ClientCard } from '../components/ClientLogos';
import useClients from '../hooks/useClients';
import { clientCountries, clientCountryId } from '../data/clientCountries';
import { getTranslation } from '../i18n/translations';
import './ProductsPage.css';
import '../components/OurProducts.css';
import '../HeroTypography.css';
import './ClientsPage.css';

export default function ClientsPage({ lang = 'en' }) {
  const t = (key) => getTranslation(lang, key);
  const { clients, status } = useClients();
  const [country, setCountry] = useState('all');
  const visibleClients = country === 'all' ? clients : clients.filter(client => clientCountryId(client) === country);
  const filters = [{ id: 'all', name: 'All', nameSi: 'සියල්ල' }, ...clientCountries];

  return <div className="clients-page">
    <section className="software-products-hero page-hero-dark" aria-labelledby="clients-hero-title">
      <div className="software-products-hero-inner">
        <HeroBadge icon={Building2}>{t('clientsHeroBadge')}</HeroBadge>
        <h1 id="clients-hero-title" className="hero-typography-title">
          {t('clientsHeroTitleFirst')}<br /><span className="page-hero-accent hero-typography-accent">{t('clientsHeroTitleSecond')}</span>
        </h1>
        <p className="hero-typography-copy">{t('clientsHeroDescription')}</p>
      </div>
    </section>

    <section className="client-logos clients-directory client-logos--directory-layout" aria-labelledby="clients-directory-title">
      <div className="our-products-intro">
        <span className="reference-label">{t('clientsDirectoryBadge')}</span>
        <h2 id="clients-directory-title">{t('clientsDirectoryTitleFirst')} <span>{t('clientsDirectoryTitleSecond')}</span></h2>
        <span className="our-products-underline" aria-hidden="true" />
        <p>{t('clientsDirectoryDescription')}</p>
      </div>
      <div className="clients-country-filters flex flex-wrap items-center justify-center gap-2" role="group" aria-label={t('clientsCountryFilters')}>
        {filters.map(filter => (
          <button
            key={filter.id}
            type="button"
            aria-pressed={country === filter.id}
            onClick={() => setCountry(filter.id)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all duration-200 ${country === filter.id
              ? 'bg-brand-primary text-white shadow-md shadow-blue-500/25 border border-brand-link scale-[1.02]'
              : 'bg-white text-brand-muted hover:text-brand-ink hover:bg-brand-tint border border-brand-border shadow-sm'}`}
          >
            {lang === 'si' ? filter.nameSi : filter.name}
          </button>
        ))}
      </div>
      {status === 'loading' ? <p className="clients-directory-status" role="status">{t('clientsLoading')}</p>
        : status === 'error' ? <p className="clients-directory-status" role="alert">{t('clientsLoadError')}</p>
          : clients.length === 0 ? <p className="clients-directory-status" role="status">{t('clientsEmpty')}</p>
            : visibleClients.length === 0 ? <p className="clients-directory-status" role="status">{t('clientsCountryEmpty')}</p>
            : <ul className="client-logos-grid">
              {visibleClients.map((client) => <ClientCard client={client} key={client.id} />)}
            </ul>}
    </section>
  </div>;
}
