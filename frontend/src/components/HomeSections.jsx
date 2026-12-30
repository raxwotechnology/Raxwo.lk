import React, { useEffect, useRef, useState } from 'react';
import { ArrowRight, Eye, Flag, Handshake, Star } from 'lucide-react';
import ProductGrid from './ProductGrid';
import ClientLogos from './ClientLogos';
import GlobalPresence from './GlobalPresence';
import { getTranslation } from '../i18n/translations';
import { isPlainClick, navigate, routePath } from '../routes';
import './TechnologiesSection.css';
import './HomeFeedback.css';

const services = [
  {
    label: 'Development Hub',
    title: 'Custom Software, Web & ERP',
    accent: 'Development',
    description: <>
      <strong>Custom software built around the way your business works.</strong>{' '}
      We develop <strong>Java-based ERP and POS systems</strong>, <strong>responsive websites and apps</strong>, and{' '}
      <strong>secure on-premises platforms</strong>. We also integrate with the tools you already use.
    </>,
    image: 'development.jpg',
    alt: 'Software development workstation',
    link: 'development-hub',
    action: 'Explore Development Hub',
  },
  {
    label: 'Creative & Design Studio',
    title: 'Creative & Design',
    accent: 'Studio',
    description: <>
      <strong>Turn your ideas into digital experiences people can use.</strong>{' '}
      Our studio helps businesses with <strong>interface design</strong>, <strong>brand identity</strong>,{' '}
      <strong>interactive prototypes</strong>, and <strong>digital content</strong>.
    </>,
    image: 'creative-design-studio.webp',
    alt: 'Creative design workspace',
    link: 'creative-design-studio',
    action: 'Visit Creative Studio',
  },
  {
    label: 'Digital Growth & Marketing Lab',
    title: 'Digital Growth & Marketing',
    accent: 'Lab',
    description: <>
      <strong>At Raxwo Pvt Ltd’s Digital Growth & Marketing Lab, we deliver data-driven marketing strategies that amplify your brand’s online visibility and engagement.</strong>{' '}
      Our expert team blends creative content with advanced analytics to increase website traffic, social media reach, and conversion rates—serving clients locally and worldwide.
      Services include <strong>SEO content creation and website optimization</strong>,{' '}
      <strong>social media management on Facebook, Instagram, and TikTok</strong>,{' '}
      <strong>targeted advertising campaigns on Meta and Google platforms</strong>, and{' '}
      <strong>comprehensive performance analytics and reporting</strong> to ensure measurable ROI.
    </>,
    image: 'digital-growth-marketing.webp',
    alt: 'Marketing analytics dashboard on a laptop',
    link: 'marketing-lab',
    action: 'Go to Marketing Lab',
  },
];

const sinhalaServices = {
  'development-hub': {
    title: <>ඔබේ ව්‍යාපාරයට <span className="sinhala-heading-latin">Custom Software</span></>,
    description: <>ඔබේ වැඩ කරන ක්‍රමයට ගැළපෙන <strong>ERP සහ POS පද්ධති</strong>, <strong>Web සහ Mobile Apps</strong> සහ ආරක්ෂිත <strong>On-premises Solutions</strong> අපි නිර්මාණය කරනවා. ඒවා ඔබ දැනට භාවිත කරන Tools සමඟත් සම්බන්ධ කරන්න පුළුවන්.</>,
    action: 'Development Hub බලන්න',
  },
  'creative-design-studio': {
    title: <>ඔබේ අදහස්වලට <span className="sinhala-heading-latin">Creative Design</span></>,
    description: <>ඔබේ අදහස් භාවිතයට පහසු Digital Experiences බවට පත් කරමු. අපි <strong>UI/UX Design</strong>, <strong>Brand Identity</strong>, <strong>Interactive Prototypes</strong> සහ <strong>Digital Content</strong> සඳහා සහාය දෙනවා.</>,
    action: 'Creative Studio බලන්න',
  },
  'marketing-lab': {
    title: <>ව්‍යාපාර වර්ධනයට <span className="sinhala-heading-latin">Digital Marketing</span></>,
    description: <>ඔබේ Brand එක වැඩි පිරිසකට හඳුන්වා දෙන්න අපි <strong>SEO සහ Website Optimization</strong>, <strong>Social Media Management</strong> සහ <strong>Meta හා Google Ads</strong> භාවිත කරනවා. <strong>Analytics සහ Reports</strong> මඟින් ප්‍රතිඵල මැනගන්න පුළුවන්.</>,
    action: 'Marketing Lab බලන්න',
  },
};

const featuredProducts = ['mobixa', 'dineflow', 'exxplan', 'gymora', 'pharmacare', 'buildtrack'];
const featuredImages = {
  mobixa: '/homepage/mobile-erp.jpg',
  dineflow: '/homepage/restaurant-erp.jpg',
  exxplan: '/homepage/retail-pos.jpg',
};

const process = [
  { icon: Eye, title: 'Strategic Vision', titleSi: 'උපායමාර්ගික දැක්ම', description: 'Define where your business needs to go and which digital tools will help you get there.', descriptionSi: 'ඔබේ ව්‍යාපාරය ගමන් කළ යුතු දිශාව සහ ඒ සඳහා උපකාරී වන ඩිජිටල් මෙවලම් හඳුනා ගනිමු.' },
  { icon: Flag, title: 'Core Mission', titleSi: 'මූලික මෙහෙවර', description: 'Build software and digital campaigns around your business goals and how your teams work.', descriptionSi: 'ඔබේ ව්‍යාපාරික අරමුණු සහ කණ්ඩායම්වල වැඩ කරන ආකාරයට ගැළපෙන මෘදුකාංග සහ ඩිජිටල් ප්‍රචාරණ වැඩසටහන් නිර්මාණය කරමු.' },
  { icon: Handshake, title: 'Our Commitment', titleSi: 'අපගේ කැපවීම', description: 'Deliver reliable systems that can adapt as your operations grow.', descriptionSi: 'ඔබේ ව්‍යාපාරික කටයුතු වර්ධනය වන විට ඒ අනුව වෙනස් කළ හැකි විශ්වාසදායක පද්ධති ලබා දෙමු.' },
];

const testimonials = [
  { name: 'Max Durakathana', image: 'max.jpg', feedback: 'Praised the mobile shop ERP for its billing, IMEI tracking, and stock controls.' },
  { name: 'Zage (Pvt) Ltd', image: 'zage.jpg', feedback: 'Highlighted the salon system’s appointment, payment, loyalty, and staff features.' },
  { name: 'Phone Plaza (Pvt) Ltd', image: 'phone-plaza.jpg', feedback: 'Highlighted efficient wholesale and retail billing, stock tracking, and repair management.' },
  {
    name: 'GLX Industries',
    image: '/feedback/21_glx_industries.webp',
    feedback: 'Manufacturing ERP for bill of materials, production cycles, work orders and quality checks.',
    feedbackSi: 'BOM, production cycles, work orders සහ quality checks කළමනාකරණය කරන නිෂ්පාදන මෙහෙයුම් පද්ධතියකි.',
    rating: 5,
  },
];

const technologies = [
  { name: 'React', category: 'Frontend', logo: 'react' },
  { name: 'React Native', category: 'Mobile Framework', logo: 'react' },
  { name: 'Next.js', category: 'Framework', logo: 'nextjs', local: true },
  { name: 'Vue.js', category: 'Frontend', logo: 'vuejs', local: true },
  { name: 'Tailwind CSS', category: 'CSS toolkit', logo: 'tailwindcss', local: true },
  { name: 'Electron', category: 'Desktop', logo: 'electron', local: true },
  { name: 'PostgreSQL', category: 'Database', logo: 'postgresql', local: true },
  { name: 'SQLite', category: 'Database', logo: 'sqlite', local: true },
  { name: 'Angular', category: 'Frontend', logo: 'angular', isNew: true },
  { name: 'HTML5', category: 'Web', logo: 'html5' },
  { name: 'CSS3', category: 'Web', logo: 'css3' },
  { name: 'JavaScript', category: 'Language', logo: 'javascript' },
  { name: 'TypeScript', category: 'Language', logoUrl: 'https://cdn.simpleicons.org/typescript/3178C6' },
  { name: 'Redux', category: 'State Management', logoUrl: 'https://cdn.simpleicons.org/redux/764ABC' },
  { name: 'Node.js', category: 'Backend', logo: 'nodejs' },
  { name: 'Express.js', category: 'Backend Framework', logoUrl: 'https://cdn.simpleicons.org/express/000000' },
  { name: 'PHP', category: 'Backend', logo: 'php' },
  { name: 'Laravel', category: 'Framework', logo: 'laravel' },
  { name: 'Java', category: 'Language', logo: 'java' },
  { name: 'Spring Boot', category: 'Framework', logo: 'spring' },
  { name: '.NET', category: 'Framework', logo: 'dotnet', isNew: true },
  { name: 'WordPress', category: 'CMS', logo: 'wordpress' },
  { name: 'MySQL', category: 'Database', logo: 'mysql' },
  { name: 'MongoDB', category: 'Database', logo: 'mongodb' },
  { name: 'Firebase', category: 'Backend Platform', logoUrl: 'https://cdn.simpleicons.org/firebase/FFCA28' },
  { name: 'GraphQL', category: 'API', logoUrl: 'https://cdn.simpleicons.org/graphql/E10098' },
  { name: 'AWS', category: 'Cloud', logo: 'aws' },
  { name: 'Docker', category: 'DevOps', logo: 'docker' },
  { name: 'Kubernetes', category: 'DevOps', logoUrl: 'https://cdn.simpleicons.org/kubernetes/326CE5' },
  { name: 'Figma', category: 'UI/UX Design', logoUrl: 'https://cdn.simpleicons.org/figma/F24E1E' },
  { name: 'Canva', category: 'Design Tool', logoUrl: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/canva/canva-original.svg' },
  { name: 'CapCut', category: 'Video Editing', logoUrl: 'https://devicons.io/devicons/icons/capcut-icon.svg' },
  { name: 'Draw.io', category: 'Diagramming Tool', logoUrl: 'https://cdn.simpleicons.org/diagramsdotnet/F08705' },
  { name: 'Python', category: 'Language', logoUrl: 'https://cdn.simpleicons.org/python/3776AB' },
  { name: 'Git', category: 'Version Control', logoUrl: 'https://cdn.simpleicons.org/git/F05032' },
];

const metrics = [
  ['Years of Experience', 'පළපුරුද්ද (වසර)', 4],
  ['Customers', 'පාරිභෝගිකයින්', 100],
  ['Projects', 'Projects', 150],
];

function HomeMetrics({ lang }) {
  const list = useRef(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame;
    const stopMotion = () => {
      if (motion.matches) {
        window.cancelAnimationFrame(frame);
        setProgress(1);
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      if (motion.matches) return;

      const start = performance.now();
      const tick = (now) => {
        const elapsed = Math.min((now - start) / 850, 1);
        setProgress(1 - (1 - elapsed) ** 3);
        if (elapsed < 1) frame = window.requestAnimationFrame(tick);
      };
      setProgress(0);
      frame = window.requestAnimationFrame(tick);
    }, { threshold: 0.25 });

    observer.observe(list.current);
    motion.addEventListener('change', stopMotion);
    return () => {
      observer.disconnect();
      motion.removeEventListener('change', stopMotion);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <dl ref={list} className="reference-metrics">
      {metrics.map(([label, sinhala, value]) => (
        <div key={label}>
          <dt>{lang === 'si' ? sinhala : label}</dt>
          <dd>
            <span className="sr-only">{value}+</span>
            <span aria-hidden="true">{Math.round(value * progress)}<span className="text-red-400">+</span></span>
          </dd>
        </div>
      ))}
    </dl>
  );
}

export default function HomeSections({ onProduct, onExploreProducts, onOpenSandbox, onOpenCompare, catalog, theme, lang }) {
  const copy = (english, sinhala) => lang === 'si' ? sinhala : english;
  const products = featuredProducts.flatMap((id) => {
    const product = catalog.find((item) => item.id === id);
    return product ? [product] : [];
  });

  return (
    <>
      <div id="solutions">
        {services.map((service, index) => {
          const content = copy(service, sinhalaServices[service.link]);
          return (
            <section key={service.link} className={`reference-section ${index % 2 ? 'reference-tint' : 'reference-white'}`}>
              <div className={`reference-container reference-split reference-service ${index % 2 ? 'reference-service-reversed' : ''}`}>
                <div className="reveal-on-scroll">
                  <span className="reference-label">{service.label}</span>
                  <h2 className="reference-title">
                    {content.title} <span className={`reference-accent block ${lang === 'si' ? 'sinhala-heading-latin' : ''}`}>{service.accent}</span>
                  </h2>
                  <p className="home-copy">{content.description}</p>
                  <a
                    className="reference-button"
                    href={routePath(service.link)}
                    onClick={(event) => {
                      if (!isPlainClick(event)) return;
                      event.preventDefault();
                      navigate(service.link);
                    }}
                  >
                    {content.action}
                  </a>
                </div>
                <img className={`reference-media reveal-on-scroll reveal-delay-100 ${index % 2 ? 'reveal-slide-left' : 'reveal-slide-right'}`} src={`/homepage/${service.image}`} alt={service.alt} loading="lazy" />
              </div>
            </section>
          );
        })}
      </div>

      <section className="reference-section reference-tint">
        <div className="reference-container digital-products-container">
          <div className="reference-heading reveal-on-scroll">
            <span className="reference-label">{copy('Digital Business Products', 'ව්‍යාපාරික Software Products')}</span>
            <h2 className="reference-title">{copy('Custom-Built Systems to Manage, Grow & Streamline', 'ඔබේ ව්‍යාපාරය කළමනාකරණය කර වර්ධනය කරන්න')} <span className={`reference-accent ${lang === 'si' ? 'sinhala-heading-latin' : ''}`}>{copy('Your Business', 'ERP Solutions')}</span></h2>
            <p className="home-copy">{copy('Explore ERP systems designed for mobile shops, restaurants, retailers, and gyms.', 'Mobile shops, restaurants, retail stores සහ gyms සඳහා නිර්මාණය කළ ERP Systems බලන්න.')}</p>
          </div>
          {products.length > 0 && (
            <ProductGrid
              products={products}
              onSelectProduct={onProduct}
              onOpenSandbox={onOpenSandbox}
              onOpenCompare={onOpenCompare}
              theme={theme}
              lang={lang}
              fallbackImages={featuredImages}
              className="mx-auto mt-9 grid max-w-none grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
              reveal
              compact
            />
          )}
          <div className="mt-3 text-center">
            <a href={routePath('products')} className="reference-button gap-2" onClick={(event) => {
              if (!isPlainClick(event)) return;
              event.preventDefault();
              onExploreProducts();
            }}>
              {lang === 'si' ? 'තවත් නිෂ්පාදන බලන්න' : lang === 'ta' ? 'மேலும் தயாரிப்புகளைக் காண்க' : 'View More Products'}
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <section className="reference-section reference-team">
        <div className="reference-container">
          <div className="reference-heading reveal-on-scroll">
            <span className="reference-label">{copy('Our Journey', 'අපගේ ගමන')}</span>
            <h2 className="reference-title">The Minds Behind the Machines <span className="reference-accent">Riding the Waves of Wonder</span></h2>
            <p className="home-copy">{copy('We bring software, design, and marketing together to help businesses grow.', 'ඔබේ ව්‍යාපාරය වර්ධනය කරන්න අපි Software, Design සහ Digital Marketing එකට ගෙන එනවා.')}</p>
          </div>
          <HomeMetrics lang={lang} />
        </div>
      </section>

      <ClientLogos lang={lang} descriptionClassName="site-description" maxClients={30} cardLayout />

      <section className="reference-section reference-white reference-process-section">
        <div className="reference-container">
          <div className="reference-heading reveal-on-scroll">
            <span className="reference-label">{copy('Our Process', 'අපේ ක්‍රියාවලිය')}</span>
            <h2 className="reference-title">{copy('How We Assess Your', 'අපි ඔබේ ව්‍යාපාරය ඇගයීමට භාවිත කරන')} <span className={`reference-accent ${lang === 'si' ? 'sinhala-heading-latin' : ''}`}>Digital Assets</span></h2>
          </div>
          <div className="reference-grid">
            {process.map(({ icon: Icon, title, titleSi, description, descriptionSi }, index) => (
              <article key={title} className="reference-process reveal-on-scroll" style={{ '--reveal-delay': `${index * 200}ms` }}>
                <span className={`reference-process-icon reference-process-icon-${index === 0 ? 'violet' : index === 1 ? 'blue' : 'green'}`}><Icon aria-hidden="true" /></span>
                <h3>{copy(title, titleSi)}</h3>
                <p className="home-copy">{copy(description, descriptionSi)}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="raxwo-tech-stack" aria-labelledby="raxwo-tech-title">
        <div className="raxwo-tech-stack__container reveal-on-scroll">
          <header className="raxwo-tech-stack__header reference-heading">
            <span className="reference-label">{copy('Our Technology Stack', 'අපගේ තාක්ෂණයන්')}</span>
            <h2 id="raxwo-tech-title" className="reference-title">{lang === 'si' ? <>අපි භාවිත කරන <span className="sinhala-heading-latin">Technologies</span></> : 'Technologies We Use to'} <span className="reference-accent">{lang === 'si' ? <>ව්‍යාපාරයට ගැළපෙන <span className="sinhala-heading-latin">Solutions</span></> : 'Power Scalable Solutions'}</span></h2>
            <p className="site-description home-copy">{getTranslation(lang, 'technologyDescription')}</p>
          </header>
          <div className="raxwo-tech-stack__grid">
            {technologies.map(({ name, category, logo, logoUrl, isNew, local }) => (
              <article className={`raxwo-tech-stack__card${isNew ? ' raxwo-tech-stack__card--new' : ''}`} key={name}>
                {isNew && <span className="raxwo-tech-stack__new">NEW</span>}
                <span className="raxwo-tech-stack__logo" aria-hidden="true">
                  {logo === 'aws'
                    ? <span className="raxwo-tech-stack__aws-logo" />
                    : logoUrl
                      ? <img src={logoUrl} alt="" loading="lazy" />
                      : <img src={`/${local ? 'technologies' : 'technology'}/${logo}.svg`} alt="" loading="lazy" />}
                </span>
                <span className="raxwo-tech-stack__copy">
                  <strong>{name}</strong>
                  <span>{category}</span>
                </span>
              </article>
            ))}
          </div>
          <p className="raxwo-tech-stack__caption"><span aria-hidden="true" />Modern tools. Reliable engineering.</p>
        </div>
      </section>

      <GlobalPresence lang={lang} descriptionClassName="site-description" immediateLand />

      <section className="reference-section reference-tint home-feedback">
        <div className="reference-container">
          <div className="reference-heading reveal-on-scroll">
            <span className="reference-label">{copy('Our feedback', 'Customer Feedback')}</span>
            <h2 className="reference-title">{copy('Clients Are', 'අපේ Clients')} <span className="reference-accent">{copy('Talking', 'කියන දේ')}</span></h2>
          </div>
          <div className="reference-grid home-feedback-grid">
            {testimonials.map((item, index) => (
              <article key={item.name} className="reference-testimonial home-feedback-card reveal-on-scroll reveal-slide-left" style={{ '--reveal-delay': `${(index + 1) * 100}ms` }}>
                <div className="home-feedback-logo">
                  <img src={item.image.startsWith('/') ? item.image : `/homepage/${item.image}`} alt={`${item.name} logo`} loading="lazy" />
                </div>
                <p className="home-copy home-feedback-copy">{lang === 'si' ? (item.feedbackSi ?? item.feedback ?? item.service) : (item.feedback ?? item.service)}</p>
                <h3>{item.name}</h3>
                {item.rating !== null && <div className="home-feedback-rating" role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, starIndex) => (
                    <Star key={starIndex} size={17} fill="currentColor" aria-hidden="true" />
                  ))}
                </div>}
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
