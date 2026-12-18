import { Building2 } from 'lucide-react';
import HeroBadge from '../components/HeroBadge';
import { ClientCard } from '../components/ClientLogos';
import useClients from '../hooks/useClients';
import { getTranslation } from '../i18n/translations';
import './ProductsPage.css';
import '../components/OurProducts.css';
import '../HeroTypography.css';
import './ClientsPage.css';

export default function ClientsPage({ lang = 'en' }) {
  const t = (key) => getTranslation(lang, key);
  const { clients, status } = useClients();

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

    <section className="client-logos clients-directory" aria-labelledby="clients-directory-title">
      <div className="our-products-intro">
        <span className="reference-label">{t('clientsDirectoryBadge')}</span>
        <h2 id="clients-directory-title">{t('clientsDirectoryTitleFirst')} <span>{t('clientsDirectoryTitleSecond')}</span></h2>
        <span className="our-products-underline" aria-hidden="true" />
        <p>{t('clientsDirectoryDescription')}</p>
      </div>
      {status === 'loading' ? <p className="clients-directory-status" role="status">{t('clientsLoading')}</p>
        : status === 'error' ? <p className="clients-directory-status" role="alert">{t('clientsLoadError')}</p>
          : clients.length === 0 ? <p className="clients-directory-status" role="status">{t('clientsEmpty')}</p>
            : <ul className="client-logos-grid">
              {clients.map((client) => <ClientCard client={client} key={client.id} />)}
            </ul>}
    </section>
  </div>;
}
