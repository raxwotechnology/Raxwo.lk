import { useEffect } from 'react';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import devices from '../assets/hero-pos-devices.png';
import { servicePages } from '../data/servicePages';
import { isPlainClick, routePath } from '../routes';
import './PageHero.css';
import '../HeroTypography.css';
import '../components/OurProducts.css';

const serviceCards = [{ route: 'services', label: 'All Services', image: devices }, ...servicePages];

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
      <div className="bg-[var(--brand-purple)] px-5 pt-5 pb-6 sm:px-8 lg:px-10">
        <nav
          aria-label={copy('Services', 'Services තෝරන්න')}
          className="mx-auto grid max-w-7xl grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/20 bg-slate-200 lg:grid-cols-4"
        >
          {serviceCards.map((card) => (
            <ServiceLink
              key={card.route}
              route={card.route}
              onNavigate={onNavigate}
              aria-current={card.route === route ? 'page' : undefined}
              className={`flex min-w-0 flex-col items-center justify-between gap-3 px-3 py-4 text-center text-xs font-semibold text-brand-ink transition-colors hover:bg-brand-soft focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-brand-primary sm:gap-4 sm:px-5 sm:py-6 sm:text-sm ${card.route === route ? 'bg-brand-soft' : 'bg-brand-tint'}`}
            >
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
                {card.route === 'services' ? copy(card.label, 'සියලු Services') : card.label}
                <ArrowRight aria-hidden="true" className="hidden h-3.5 w-3.5 shrink-0 text-brand-accent sm:block" />
              </span>
            </ServiceLink>
          ))}
        </nav>
      </div>

      <section className={`service-hero mx-auto max-w-7xl px-5 py-12 sm:px-8 sm:py-16 ${service ? 'grid items-center gap-8 md:grid-cols-2 lg:gap-14' : 'text-center'}`}>
        <div className="our-products-intro text-[#14243c]">
          <span className="reference-label">{copy('Our Services', 'අපගේ සේවා')}</span>
          <h2>{heading[0]} <span>{heading[1]}</span></h2>
          <span className="our-products-underline" aria-hidden="true" />
          <p>{description}</p>
          <ServiceLink route="contact" onNavigate={onNavigate} className="reference-button mt-6 gap-2">
            {copy('Talk to our team', 'අපේ Team එකට කතා කරන්න')}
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
            <h2 id="service-offerings" className="type-light-heading mb-6">{copy('What we offer', 'අපි ලබාදෙන Services')}</h2>
          ) : (
            <div className="our-products-intro text-[#14243c]">
              <span className="reference-label">{copy('Our Expertise', 'අපගේ විශේෂඥතාව')}</span>
              <h2 id="service-offerings">{isSinhala ? 'අපගේ' : 'Explore Our'} <span>{isSinhala ? 'සේවා' : 'Services'}</span></h2>
              <span className="our-products-underline" aria-hidden="true" />
              <p>{copy('Discover tailored technology and digital solutions designed to help your business grow.', 'ඔබේ ව්‍යාපාරය වර්ධනය කිරීමට සැලසුම් කළ තාක්ෂණික සහ ඩිජිටල් විසඳුම් සොයාගන්න.')}</p>
            </div>
          )}
          {service ? (
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {service.offerings.map(([name, text, textSi]) => (
                <li key={name} className="flex items-start gap-3 rounded-xl border border-brand-border bg-white p-5">
                  <CheckCircle2 aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand-accent" />
                  <div>
                    <h3 className="font-semibold text-brand-ink">{name}</h3>
                    <p className="type-light-copy mt-2">{copy(text, textSi)}</p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <div className="grid gap-4 md:grid-cols-3">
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
    </div>
  );
}
