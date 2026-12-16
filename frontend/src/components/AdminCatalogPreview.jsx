import { ProjectCard } from '../pages/PortfolioPage';
import PricingPlanCard from './PricingPlanCard';
import ProductGrid from './ProductGrid';

const previewImage = '/portfolio/hero-showcase.png';

function lines(value) {
  return [...new Set((value || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean))];
}

function imageUrl(value) {
  return /^(https?:\/\/|\/(?![\/\\]))/i.test(value || '') ? value : undefined;
}

export default function AdminCatalogPreview({ kind, draft, theme }) {
  const features = lines(draft.features);
  let card;

  if (kind === 'portfolio') {
    card = <ProjectCard project={{
      id: 'preview',
      title: draft.title || 'Project title',
      subtitle: draft.subtitle || 'Project subtitle',
      categoryId: draft.categoryId || 'mobile-shop',
      coverImage: imageUrl(draft.coverImage) || previewImage,
      coverImageAlt: draft.coverImageAlt || '',
      company: {
        name: draft.companyName || 'Client company',
        location: draft.location || 'Client location',
        logo: imageUrl(draft.companyLogo),
      },
      features,
      websiteUrl: draft.websiteUrl,
      testimonial: draft.quote ? {
        quote: draft.quote,
        clientName: draft.clientName || 'Client name',
        designation: draft.designation,
        avatar: imageUrl(draft.avatar),
        rating: Number(draft.rating) || 5,
      } : null,
    }} onView={() => {}} />;
  } else if (kind === 'plan') {
    const priceLKR = draft.priceType === 'quote' ? null : Number(draft.priceLKR) || 0;
    card = <PricingPlanCard
      isDark={theme === 'dark'}
      priceLabel={priceLKR === null ? 'Custom quote' : priceLKR ? `LKR ${priceLKR.toLocaleString()}` : 'LKR —'}
      plan={{
        displayName: draft.displayName || 'Plan name',
        tagline: draft.tagline || 'Plan description',
        emoji: draft.emoji || '📦',
        priceLKR,
        popular: draft.popular === 'on' || draft.popular === true,
        features: draft.support ? [...new Set([...features, draft.support])] : features,
      }}
    />;
  } else {
    card = <ProductGrid
      products={[{
        id: 'preview', name: draft.name || 'Product name',
        subtitle: draft.subtitle || 'Product subtitle',
        category: draft.category || 'Category', badge: draft.badge,
        image: imageUrl(draft.image) || previewImage, tagline: draft.tagline || 'Product description',
        features, techStack: lines(draft.techStack), priceLKR: Number(draft.priceLKR) || 0,
      }]}
      theme={theme}
      lang="en"
    />;
  }

  return (
    <section className="mx-auto w-full max-w-md lg:sticky lg:top-24" aria-labelledby="catalog-preview-heading">
      <h3 id="catalog-preview-heading" className="mb-4 text-lg font-bold">Public card preview</h3>
      <div inert>{card}</div>
    </section>
  );
}
