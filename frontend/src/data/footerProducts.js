export const defaultFooterProducts = [
  { id: 'mobixa', label: 'footerMobileShop', icon: '📱' },
  { id: 'salon-spa-erp', label: 'footerSalon', icon: '💇' },
  { id: 'dineflow', label: 'footerRestaurantHotel', icon: '🍽️' },
  { id: 'buildtrack', label: 'footerHardwareDistribution', icon: '🏗️' },
  { id: 'exxplan', label: 'footerRetailGrocery', icon: '🛒' },
  { id: 'gymora', label: 'footerGymora', icon: '🏋️' },
  { id: 'pharmacare', label: 'footerPharmaCare', icon: '💊' },
  { id: 'eduportal', label: 'footerEduPortal', icon: '🎓' },
  { id: 'swiftlogix', label: 'footerSwiftLogix', icon: '🚚' },
];

export const defaultFooterProductIds = defaultFooterProducts.map(product => product.id);

export async function fetchFooterProductIds(signal) {
  const response = await fetch('/api/footer-products', { signal });
  if (!response.ok) throw new Error('Could not load footer products.');
  const { productIds } = await response.json();
  if (productIds !== null && !Array.isArray(productIds)) throw new Error('Invalid footer product settings.');
  return productIds;
}
