import { useEffect, useState } from 'react';
import { ArrowRight, Check, CheckCircle2, Minus, Plus } from 'lucide-react';
import devices from '../assets/hero-pos-devices.png';
import { servicePages } from '../data/servicePages';
import { serviceFaqs } from '../data/serviceFaqs';
import { isPlainClick, routePath } from '../routes';
import './PageHero.css';
import './ServicesPage.css';
import '../HeroTypography.css';
import '../components/OurProducts.css';

const serviceCards = [{ route: 'services', label: 'All Services', image: devices }, ...servicePages];
const serviceOfferingAnchorIds = {
  'development-hub': {
    'Business websites': 'service-development-web-mobile',
    'Custom ERP systems': 'service-development-custom-software',
    'POS systems': 'service-development-erp-pos',
  },
  'creative-design-studio': {
    'Brand identity': 'service-creative-brand-identity',
    'Web & app design': 'service-creative-ui-ux',
    'Graphic design & digital media': 'service-creative-graphic-design',
  },
  'marketing-lab': {
    'Digital advertising': 'service-marketing-advertising',
    'SEO & content marketing': 'service-marketing-seo',
    'Social media management': 'service-marketing-social',
  },
};

function ServiceLink({ route, onNavigate, children, ...props }) {
  return (
    <a
      {...props}
      href={routePath(route)}
      onClick={(event) => {
        if (!isPlainClick(event)) return;
        event.preventDefault();
        onNavigate(route);
      }}
    >
      {children}
    </a>
  );
}

function ServiceNavigation({ route, lang, onNavigate }) {
  return (
    <div className="bg-[var(--brand-purple)] px-5 pt-5 pb-6 sm:px-8 lg:px-10">
      <nav
        aria-label={lang === 'si' ? 'සේවාවක් තෝරන්න' : 'Services'}
        className="service-navigation mx-auto grid max-w-7xl grid-cols-2 gap-3 lg:grid-cols-4"
      >
        {serviceCards.map((card) => (
          <ServiceLink
            key={card.route}
            route={card.route}
            onNavigate={onNavigate}
            aria-current={card.route === route ? 'page' : undefined}
            className={`service-navigation-card ${card.route === 'services' ? 'service-navigation-card-all' : ''} flex min-w-0 flex-col items-center justify-between gap-3 rounded-2xl px-3 py-4 text-center text-xs font-semibold sm:gap-4 sm:px-5 sm:py-6 sm:text-sm`}
          >
            {card.route === 'services' && card.route === route && (
              <span className="service-navigation-check" aria-label={lang === 'si' ? 'තෝරා ඇත' : 'Selected'}>
                <Check aria-hidden="true" />
              </span>
            )}
            <span className="flex h-22 w-full max-w-44 items-center justify-center sm:h-32 lg:h-36">
              {card.route === 'services' ? (
                <img src={card.image} alt="" className="h-full w-full object-contain" />
              ) : (
                <span className="w-full max-w-[9.5rem] sm:max-w-[11.75rem]">
                  <span className="block overflow-hidden rounded-t-lg border-[5px] border-neutral-900 bg-neutral-900">
                    <img src={card.image} alt="" className="aspect-video w-full object-cover" />
                  </span>
                  <span className="-mx-1.5 block h-1.5 rounded-b-full bg-linear-to-b from-slate-200 to-slate-400" />
                </span>
              )}
            </span>
            <span className="flex items-center justify-center gap-1.5">
              {card.route === 'services' ? (lang === 'si' ? 'සියලු Services' : card.label) : card.label}
              <ArrowRight aria-hidden="true" className="hidden h-3.5 w-3.5 shrink-0 text-brand-accent sm:block" />
            </span>
          </ServiceLink>
        ))}
      </nav>
    </div>
  );
}

function ServiceSectionHeading({ id, badge, badgeSi, title, titleSi, description, descriptionSi, lang }) {
  const isSinhala = lang === 'si';
  const heading = isSinhala ? titleSi : title;
  return (
    <div className="our-products-intro text-[#14243c]">
      <span className="reference-label">{isSinhala ? badgeSi : badge}</span>
      <h2 id={id}>{heading[0]} <span>{heading[1]}</span></h2>
      <span className="our-products-underline" aria-hidden="true" />
      <p>{isSinhala ? descriptionSi : description}</p>
    </div>
  );
}

function ServiceOfferCard({ name, description, image, lang, id }) {
  return (
    <li id={id} className="service-offer-card overflow-hidden rounded-xl border border-brand-border bg-white">
      <img
        src={`/services/${image}`}
        alt={name}
        width="2048"
        height="1152"
        loading="lazy"
        decoding="async"
        className="aspect-video w-full object-cover"
      />
      <div className="p-5">
        <h3 className="flex items-start gap-2 font-semibold text-brand-ink">
          <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
          <span>{name}</span>
        </h3>
        <p className="type-light-copy mt-2">{description[lang === 'si' ? 1 : 0]}</p>
      </div>
    </li>
  );
}

function ServiceFAQ({ route, lang }) {
  const [openIndex, setOpenIndex] = useState(null);
  const isSinhala = lang === 'si';
  return (
    <section className="service-faq-section px-5 py-14 sm:px-8 sm:py-20" aria-labelledby="service-faq-heading">
      <div className="mx-auto max-w-7xl">
        <ServiceSectionHeading
          id="service-faq-heading"
          lang={lang}
          badge="Why Choose Us"
          badgeSi="අපව තෝරාගන්නේ ඇයි"
          title={['Why Choose Our', 'Services?']}
          titleSi={['අපගේ සේවා', 'තෝරාගන්නේ ඇයි?']}
          description="Find answers to common questions and discover how our solutions can support your business."
          descriptionSi="පොදු ප්‍රශ්නවලට පිළිතුරු සොයාගෙන අපගේ විසඳුම් ඔබේ ව්‍යාපාරයට සහාය වන ආකාරය දැනගන්න."
        />
        <div className="service-faq-list mx-auto mt-10 max-w-3xl">
          {serviceFaqs[route].map(([question, answer, questionSi, answerSi], index) => {
            const isOpen = openIndex === index;
            const questionId = `service-faq-${route}-question-${index}`;
            const answerId = `service-faq-${route}-answer-${index}`;
            return (
              <div className="service-faq-item" key={question}>
                <h3>
                  <button
                    id={questionId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                    className="service-faq-question"
                  >
                    <span>{isSinhala ? questionSi : question}</span>
                    {isOpen ? <Minus aria-hidden="true" /> : <Plus aria-hidden="true" />}
                  </button>
                </h3>
                <div
                  id={answerId}
                  role="region"
                  aria-labelledby={questionId}
                  aria-hidden={!isOpen}
                  className={`service-faq-answer ${isOpen ? 'service-faq-answer-open' : ''}`}
                >
                  <div><p>{isSinhala ? answerSi : answer}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage({ route, lang, onNavigate }) {
  const service = servicePages.find((page) => page.route === route);
  const isSinhala = lang === 'si';
  const copy = (en, si) => isSinhala ? si : en;
  const title = service?.label ?? 'All Services';

  useEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | Raxwo.lk`;
    return () => { document.title = previousTitle; };
  }, [title]);

  const heading = service
    ? copy(service.heading, service.headingSi)
    : copy(['Build, Design &', 'Grow With Raxwo'], ['ඔබේ ව්‍යාපාරය', 'Raxwo සමඟ වර්ධනය කරන්න']);
  const description = service
    ? copy(service.description, service.descriptionSi)
    : copy(
      'Explore custom software development, creative design and digital marketing. Choose a service to see what we can build for your business.',
      'Custom Software Development, Creative Design සහ Digital Marketing සේවා බලන්න. ඔබේ ව්‍යාපාරයට ගැළපෙන සේවාව තෝරන්න.',
    );

  return (
    <div className="bg-white">
      <ServiceNavigation route={route} lang={lang} onNavigate={onNavigate} />

      <section className={`service-hero ${service ? 'service-detail-intro ' : ''}mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 ${service ? 'grid items-center gap-8 md:grid-cols-2 lg:gap-14' : 'text-center'}`}>
        <div className="our-products-intro text-[#14243c]">
          <span className="reference-label">{copy('Our Services', 'අපගේ සේවා')}</span>
          <h2>{heading[0]} <span>{heading[1]}</span></h2>
          <span className="our-products-underline" aria-hidden="true" />
          <p>{description}</p>
          <ServiceLink route="contact" onNavigate={onNavigate} className="reference-button mt-6 gap-2">
            {copy('Talk With Us', 'අප සමඟ කතා කරන්න')}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </ServiceLink>
        </div>
        {service && (
          <img src={service.image} alt="" className="aspect-[3/2] w-full rounded-2xl object-cover" />
        )}
      </section>

      <section className="bg-brand-tint px-5 py-11 sm:px-8 sm:py-14" aria-labelledby="service-offerings">
        <div className="mx-auto max-w-7xl">
          {service ? (
            <ServiceSectionHeading
              id="service-offerings"
              lang={lang}
              badge="Our Solutions"
              badgeSi="අපගේ විසඳුම්"
              title={['What We', 'Offer']}
              titleSi={['අපි පිරිනමන', 'සේවා']}
              description={service.offerIntro}
              descriptionSi={service.offerIntroSi}
            />
          ) : (
            <ServiceSectionHeading
              id="service-offerings"
              lang={lang}
              badge="Our Expertise"
              badgeSi="අපගේ විශේෂඥතාව"
              title={['Explore Our', 'Services']}
              titleSi={['අපගේ', 'සේවා']}
              description="Discover tailored technology and digital solutions designed to help your business grow."
              descriptionSi="ඔබේ ව්‍යාපාරය වර්ධනය කිරීමට සැලසුම් කළ තාක්ෂණික සහ ඩිජිටල් විසඳුම් සොයාගන්න."
            />
          )}
          {service ? (
            <ul className="service-offers-grid mt-10">
              {service.offerings.map(([name, text, textSi], index) => (
                <ServiceOfferCard
                  key={name}
                  name={name}
                  description={[text, textSi]}
                  image={service.offerImages[index]}
                  id={serviceOfferingAnchorIds[service.route]?.[name]}
                  lang={lang}
                />
              ))}
            </ul>
          ) : (
            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {servicePages.map((page) => (
                <article key={page.route} className="overflow-hidden rounded-xl border border-brand-border bg-white">
                  <img src={page.image} alt="" loading="lazy" className="aspect-video w-full object-cover" />
                  <div className="p-5">
                    <h3 className="font-semibold text-brand-ink">{page.label}</h3>
                    <p className="type-light-copy mt-2">{copy(page.description, page.descriptionSi)}</p>
                    <ServiceLink route={page.route} onNavigate={onNavigate} className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-brand-ink hover:underline">
                      {copy('Explore', 'බලන්න')} {page.label} <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-brand-accent" />
                    </ServiceLink>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ServiceFAQ key={route} route={route} lang={lang} />
    </div>
  );
}
