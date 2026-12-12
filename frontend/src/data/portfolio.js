/** @typedef {{id:string,slug:string,title:string,subtitle:string,categoryId:string,description:string,coverImage:string,coverImageAlt:string,company:{name:string,logo?:string,location:string},features:string[],testimonial?:{quote:string,clientName:string,designation:string,avatar?:string,rating?:number},websiteUrl?:string|null,detailsUrl?:string,caseStudy:{overview:string,result:string,requirements:string[],solution:string,services:string[],gallery:{src:string,alt:string}[],keyFeatures:string[],impact:{value:string,label:string}[]},isPublished:boolean,sortOrder:number}} PortfolioProject */

export const portfolioCategories = [
  { id: 'all', name: 'All', slug: 'all', displayOrder: 0 },
  { id: 'mobile-shop', name: 'Mobile Shop ERP', slug: 'mobile-shop-erp', displayOrder: 1 },
  { id: 'hardware', name: 'Hardware & Distribution ERP', slug: 'hardware-distribution-erp', displayOrder: 2 },
  { id: 'salon', name: 'Salon Management ERP', slug: 'salon-management-erp', displayOrder: 3 },
  { id: 'membership', name: 'Smart Membership ERP', slug: 'smart-membership-erp', displayOrder: 4 },
  { id: 'retail', name: 'Retail & Grocery POS', slug: 'retail-grocery-pos', displayOrder: 5 },
  { id: 'custom', name: 'Custom ERP', slug: 'custom-erp', displayOrder: 6 },
];

export const portfolioStats = [
  { label: 'Projects Completed', value: '50+' },
  { label: 'Happy Clients', value: '35+' },
  { label: 'Countries Served', value: '10+' },
  { label: 'Client Satisfaction', value: '98%' },
];

/** @type {PortfolioProject[]} */
const sampleProjects = [
  {
    id: 'mobixa-phone-plaza', slug: 'mobixa-phone-plaza', title: 'Mobixa', subtitle: 'Mobile Shop ERP', categoryId: 'mobile-shop',
    websiteUrl: null,
    detailsUrl: 'https://raxwo.net/',
    description: 'A connected sales, stock, and reporting workflow for a mobile retail shop.',
    coverImage: '/portfolio/phone-plaza-shop-sample.png', coverImageAlt: 'Sample view of the Phone Plaza mobile shop',
    company: { name: 'Phone Plaza (Pvt) Ltd', logo: '/portfolio/phone-plaza-logo-sample.png', location: 'Liberty Plaza, Colombo 03' },
    features: ['Inventory Management', 'Sales & Billing', 'Reporting'],
    testimonial: { quote: 'A simple system makes everyday sales and stock work much easier to manage.', clientName: 'Sample Client', designation: 'CEO of Phone Plaza (Pvt) Ltd', avatar: '/portfolio/demo-client-portrait.png', rating: 5 },
    caseStudy: {
      overview: 'A sample mobile shop ERP showcase for daily sales, stock visibility, and customer service.',
      result: 'A connected workflow that can reduce repeated entry and make store activity easier to review.',
      requirements: ['Track handset and accessory stock', 'Complete sales quickly', 'Review store activity in one place'],
      solution: 'A mobile retail workspace combining inventory, checkout, and clear operational reports.',
      services: ['ERP Configuration', 'Inventory', 'Point of Sale', 'Reporting'],
      gallery: [{ src: '/portfolio/phone-plaza-shop-sample.png', alt: 'Phone Plaza shop sample' }, { src: '/homepage/mobile-erp.jpg', alt: 'Mobile ERP sample visual' }],
      keyFeatures: ['Stock and item tracking', 'Sales and invoice flow', 'Customer history', 'Daily reporting'],
      impact: [{ value: 'Demo', label: 'Sales visibility' }, { value: 'Demo', label: 'Stock control' }, { value: 'Demo', label: 'Store reporting' }],
    }, isPublished: true, sortOrder: 1,
  },
  {
    id: 'invora-hardware', slug: 'invora-hardware', title: 'Invora', subtitle: 'Hardware & Distribution ERP', categoryId: 'hardware',
    websiteUrl: null,
    detailsUrl: 'https://raxwo.net/',
    description: 'A sample business system for purchasing, warehouse stock, and distribution orders.',
    coverImage: '/portfolio/demo-hardware-store.png', coverImageAlt: 'Illustrative hardware and distribution shop interior',
    company: { name: 'Demo Hardware Co.', location: 'Kandy, Sri Lanka' },
    features: ['Purchasing', 'Warehouse Stock', 'Order Tracking'],
    testimonial: { quote: 'The sample workflow brings purchasing and stock information into one clear place.', clientName: 'Sample Client', designation: 'CEO of Demo Hardware Co.', rating: 5 },
    caseStudy: {
      overview: 'A demonstration of how a hardware distributor can manage purchasing and stock.',
      result: 'A unified view of inventory and order activity for faster decisions.',
      requirements: ['Track goods across locations', 'Manage suppliers and purchase orders', 'Follow customer orders'],
      solution: 'A configurable ERP workflow for supplier purchasing, stock movement, and sales operations.',
      services: ['ERP Configuration', 'Purchasing', 'Inventory', 'Reporting'],
      gallery: [{ src: '/portfolio/demo-hardware-store.png', alt: 'Illustrative hardware and distribution shop' }, { src: '/homepage/mobile-erp.jpg', alt: 'Sample ERP visual' }],
      keyFeatures: ['Supplier and purchase records', 'Warehouse stock views', 'Order progress', 'Operational reports'],
      impact: [{ value: 'Demo', label: 'Stock visibility' }, { value: 'Demo', label: 'Order workflow' }],
    }, isPublished: true, sortOrder: 2,
  },
  {
    id: 'shoppos-retail', slug: 'shoppos-retail', title: 'ShopPOS', subtitle: 'Retail & Grocery POS', categoryId: 'retail',
    websiteUrl: null,
    detailsUrl: 'https://raxwo.net/',
    description: 'A sample point of sale solution for fast checkout and clear store reporting.',
    coverImage: '/homepage/retail-pos.jpg', coverImageAlt: 'Sample retail point of sale setup',
    company: { name: 'Demo Retail Store', location: 'Gampaha, Sri Lanka' },
    features: ['Fast Checkout', 'Inventory', 'Sales Reports'],
    testimonial: { quote: 'A straightforward checkout and stock view helps the team stay focused on customers.', clientName: 'Sample Client', designation: 'CEO of Demo Retail Store', rating: 5 },
    caseStudy: {
      overview: 'A demonstration of a retail checkout and stock management solution.',
      result: 'A clear sales flow with stock and reporting in the same workspace.',
      requirements: ['Keep checkout simple', 'Track sold items', 'View daily sales'],
      solution: 'A POS workflow connecting checkout, item records, and sales reporting.',
      services: ['Point of Sale', 'Inventory', 'Reporting'],
      gallery: [{ src: '/homepage/retail-pos.jpg', alt: 'Retail point of sale sample' }, { src: '/homepage/mobile-erp.jpg', alt: 'ERP dashboard sample' }],
      keyFeatures: ['Quick item search', 'Receipt and sales flow', 'Stock updates', 'Daily reporting'],
      impact: [{ value: 'Demo', label: 'Checkout flow' }, { value: 'Demo', label: 'Daily insights' }],
    }, isPublished: true, sortOrder: 3,
  },
];

// Replace this provider with an API call when portfolio management is added.
export function getPortfolioProjects() {
  return sampleProjects.filter((project) => project.isPublished).sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getPortfolioTestimonials(projects = getPortfolioProjects()) {
  return projects.filter((project) => project.testimonial).map((project) => ({ ...project.testimonial, projectTitle: project.title }));
}

export async function fetchPortfolioLinks(signal) {
  const response = await fetch('/api/portfolio-links', { signal });
  if (!response.ok) throw new Error('Could not load the portfolio links.');
  return (await response.json()).data;
}
