import { useEffect, useState } from 'react';
import defaults from '../data/productLogos.json';
import { fetchClients } from '../data/clients';
import './OurProducts.css';

export default function OurProducts({ className = '', descriptionClassName = '', lang = 'en' }) {
  const [productLogos, setProductLogos] = useState(defaults);
  useEffect(() => {
    const controller = new AbortController();
    fetchClients(controller.signal, 'homepage-product-logos').then(entries => {
      if (!controller.signal.aborted) setProductLogos(entries);
    }).catch(() => {});
    return () => controller.abort();
  }, []);
  if (!productLogos.length) return null;

  return (
    <section id="our-products" className={`our-products ${className}`.trim()} aria-labelledby="our-products-title">
      <div className="our-products-intro">
        <span className="reference-label">{lang === 'si' ? 'අපගේ විසඳුම්' : 'Our Solutions'}</span>
        <h2 id="our-products-title">{lang === 'si' ? <>අපගේ <span>නිෂ්පාදන</span></> : <>Our <span>Products</span></>}</h2>
        <span className="our-products-underline" aria-hidden="true" />
        <p className={descriptionClassName}>{lang === 'si' ? 'වර්ධනය වන ව්‍යාපාර සඳහා විශේෂයෙන් නිර්මාණය කළ මෘදුකාංග විසඳුම්.' : 'Purpose-built software for growing businesses.'}</p>
      </div>
      <div className="our-products-viewport" tabIndex={0} aria-label="Product logos; scroll horizontally to see more">
        <div className="our-products-track">
          {[false, true].map((duplicate) => (
            <div className="our-products-group" key={String(duplicate)} aria-hidden={duplicate ? 'true' : undefined}>
              {productLogos.map(({ id, name, logoUrl, logo }) => (
                <img key={id} src={logoUrl ?? logo} alt={duplicate ? '' : name} width="240" height="90" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
