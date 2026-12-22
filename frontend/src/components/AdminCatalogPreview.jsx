import AdminHeadingText from './AdminHeadingText';
import { ProjectCard } from '../pages/PortfolioPage';
import PricingPlanCard from './PricingPlanCard';
import { comparePlanFeatures, plansForProduct } from '../data/pricingPlans';
import ProductGrid from './ProductGrid';

const previewImage = '/portfolio/hero-showcase.png';

function lines(value) {
  return [...new Set((value || '').split(/\r?\n/).map(line => line.trim()).filter(Boolean))];
}

function imageUrl(value) {
  return /^(https?:\/\/|\/(?![\/\\])|data:image\/(?:webp|png|jpeg);base64,)/i.test(value || '') ? value : undefined;
}

export default function AdminCatalogPreview({ kind, draft, theme, plans = [], product, baselineFeatures, onToggleFeature }) {
  const features = lines(draft.features);
  let card;
  const previewPlans = kind === 'plan'
    ? [{ id: 'draft', displayName: draft.displayName || 'Draft plan', features }, ...plansForProduct(plans, draft.productId)]
    : [];
  const comparison = comparePlanFeatures(previewPlans, baselineFeatures);
  const gallery = kind === 'portfolio'
    ? [...new Set([...lines(draft.gallery), ...(draft.galleryUploads ?? [])])].map(imageUrl).filter(Boolean)
    : [];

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
    const offset = Number(draft.priceOffsetLKR) || 0;
    let priceLKR = Number(draft.priceLKR) || 0;
    if (draft.priceType === 'quote') priceLKR = null;
    if (draft.priceType === 'offset') priceLKR = product?.priceLKR ? Number(product.priceLKR) + offset : 0;
    const priceLabel = draft.priceType === 'offset' && !priceLKR
      ? `Product price${offset ? ` + LKR ${offset.toLocaleString()}` : ''}`
      : priceLKR === null ? 'Custom quote' : priceLKR ? `LKR ${priceLKR.toLocaleString()}` : 'LKR —';
    card = <PricingPlanCard
      isDark={theme === 'dark'}
      priceLabel={priceLabel}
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
        id: draft.id ?? 'preview', name: draft.name || 'Product name',
        subtitle: draft.subtitle || 'Product subtitle',
        category: draft.category || 'Category', badge: draft.badge,
        image: imageUrl(draft.image) || (!draft.id ? previewImage : undefined), tagline: draft.tagline || 'Product description',
        features, techStack: lines(draft.techStack), priceLKR: Number(draft.priceLKR) || 0,
      }]}
      theme={theme}
      lang="en"
    />;
  }

  return (
    <section className={`mx-auto w-full min-w-0 lg:sticky lg:top-24 ${kind === 'plan' ? 'max-w-[34rem]' : 'max-w-md'}`} aria-labelledby="catalog-preview-heading">
      <h3 id="catalog-preview-heading" className="mb-4 text-lg font-bold"><AdminHeadingText>Public card preview</AdminHeadingText></h3>
      <div inert>{card}</div>
      {kind === 'plan' && comparison.length > 0 && (
        <div className="mt-5">
          <h4 className="mb-2 text-sm font-semibold"><AdminHeadingText>{`Comparison preview · ${product?.name ?? 'All products'}`}</AdminHeadingText></h4>
          <p className="mb-2 text-xs">Feature changes update the highlighted plan. Each other plan shows its saved features.</p>
          <div className="max-h-96 overflow-auto sm:max-h-[28rem] rounded-xl border border-brand-border bg-[var(--card-bg)]" tabIndex={0} aria-label="Plan comparison preview" role="region">
            <table className="w-full text-xs sm:text-sm">
              <thead className="sticky top-0 z-10 bg-[var(--card-bg)]"><tr>
                <th scope="col" className="p-2 text-left">Feature</th>
                {previewPlans.map(plan => <th scope="col" key={plan.id} className={plan.id === 'draft' ? 'bg-brand-soft p-2' : 'p-2'}>
                  {plan.displayName}
                  {plan.id === 'draft' && <span className="block text-brand-link">Editing</span>}
                </th>)}
              </tr></thead>
              <tbody>
                {comparison.map(row => <tr key={row.label} className="border-t border-brand-border">
                  <th scope="row" className="p-2 text-left font-medium">{row.label}</th>
                  {previewPlans.map((plan, index) => <td key={plan.id} className={`p-2 text-center ${plan.id === 'draft' ? 'bg-brand-soft' : ''}`}>
                    {plan.id === 'draft' ? (
                      <button type="button" aria-label={`Include ${row.label} in draft plan`}
                        aria-pressed={row.included[index]} disabled={!onToggleFeature}
                        className={`inline-grid h-8 w-8 place-items-center rounded-md border border-brand-border font-semibold ${row.included[index] ? 'bg-brand-soft text-brand-link' : ''}`}
                        onClick={() => onToggleFeature(row.label)}>
                        {row.included[index] ? '✓' : '—'}
                      </button>
                    ) : (
                      <>
                        <span aria-hidden="true">{row.included[index] ? '✓' : '—'}</span>
                        <span className="sr-only">{row.included[index] ? 'Included' : 'Not included'}</span>
                      </>
                    )}
                  </td>)}
                </tr>)}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {gallery.length > 0 && (
        <div className="mt-4">
          <h4 className="mb-2 text-sm font-semibold"><AdminHeadingText>Gallery preview</AdminHeadingText></h4>
          <div className="grid grid-cols-3 gap-2">
            {gallery.map((src, index) => <img key={src} src={src} alt={`Gallery photo ${index + 1}`} className="aspect-video w-full rounded object-cover" />)}
          </div>
        </div>
      )}
    </section>
  );
}
