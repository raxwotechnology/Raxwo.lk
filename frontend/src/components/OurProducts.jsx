import React from 'react';
import './OurProducts.css';

const productLogos = [
  { name: 'Asipbook', src: '/product-logos/asipbook.png' },
  { name: 'Autora', src: '/product-logos/autora.png' },
  { name: 'Civora', src: '/product-logos/civora.png' },
  { name: 'Educo', src: '/product-logos/educo.png' },
  { name: 'Exxplan', src: '/product-logos/exxplan.png' },
  { name: 'Gymora', src: '/product-logos/gymora.png' },
  { name: 'Hotera', src: '/product-logos/hotera.png' },
  { name: 'Invora', src: '/product-logos/invora.png' },
  { name: 'Medico', src: '/product-logos/medico.png' },
  { name: 'Mobixa', src: '/product-logos/mobixa.png' },
  { name: 'Movora', src: '/product-logos/movora.png' },
  { name: 'Restora', src: '/product-logos/restora.png' },
  { name: 'Salvora', src: '/product-logos/salvora.png' },
  { name: 'Toolix', src: '/product-logos/toolix.png' },
];

export default function OurProducts({ className = '', descriptionClassName = '', lang = 'en' }) {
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
              {productLogos.map(({ name, src }) => (
                <img key={name} src={src} alt={duplicate ? '' : name} width="240" height="90" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
