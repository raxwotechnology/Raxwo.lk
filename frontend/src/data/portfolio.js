import sampleProjects from './portfolioProjects.json';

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

export function getPortfolioProjects() {
  return sampleProjects;
}

export function getPortfolioTestimonials(projects = getPortfolioProjects()) {
  return projects.filter((project) => project.testimonial).map((project) => ({ ...project.testimonial, projectTitle: project.title }));
}
