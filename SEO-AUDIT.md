# Raxwo.lk SEO audit

The confirmed canonical origin is **https://www.raxwo.lk**. The sitemap is [https://www.raxwo.lk/sitemap.xml](https://www.raxwo.lk/sitemap.xml). The local fallback catalog produced **33 sitemap URLs**, comprising 15 public pages and 18 product detail pages. The live count depends on the published catalog and the public jobs feed.

## Findings

| Area | Finding |
| --- | --- |
| Page metadata | The Vite HTML shell supplied one home title and description for the site. Services changed the title through a page effect. The legal layout changed the title and description through another effect. |
| Routing and indexing | React uses the History API and reads the pathname. Express returned the same HTML shell with HTTP 200 for extensionless routes, and React resolved unknown paths to Home. The old product detail route could display a selected, first, or demo product for an absent or invalid product ID. |
| Canonicals and duplicates | The repository had no canonical tags. The app accepted `/products` and `/support` aliases, trailing slashes, and hash-based bookmarks. Multiple product families have overlapping entries, especially BuildTrack and EduPortal. Their published IDs and existing offering details differ. |
| Crawling and structure | The navbar and core footer links already used anchors. Product cards, the Pricing product CTA, and links to the client directory relied on button actions. The Services hero used an H2 as its main heading. Compare Plans is a section of Pricing. The portfolio’s case studies are modal content, and some link to external project sites. |
| Crawler files and verification | No repository implementation of `robots.txt`, `sitemap.xml`, a Google HTML verification file, or a Google verification meta tag was found. A Search Console property or DNS-based verification could exist independently. |
| Search appearance | The approved favicon and logos were already present. The HTML had no Open Graph, X card, or JSON-LD metadata. |
| Production hostnames | HTTP and HTTPS checks of the WWW and bare hosts could not resolve them from this environment. Live status codes, redirect chains, crawler files, and Search Console ownership could not be verified. The repository uses WWW in its legal pages and the bare host in invoice data. The owner confirmed WWW for SEO. |

Raxwo.net’s published homepage presents custom development and broader digital services. Its navigation overlaps with Raxwo.lk’s three service lines and several ERP categories, including mobile shops, salons, and hospitality. The Raxwo.lk metadata emphasizes its ready-made ERP and POS catalog, pricing, and product-specific details. A live text comparison of the two sites remains unverified because Raxwo.lk was unreachable. [Raxwo.net homepage](https://raxwo.net/)

## Implemented

- One route-aware metadata implementation supplies the HTML response and updates the React document head on in-app navigation, Back, and Forward. Public pages receive a single canonical, title, description, Open Graph record, and X card. The canonical consistently removes tracking parameters and resolves URL aliases while retaining the required product ID. The website name is Raxwo and sharing uses the existing Raxwo badge.
- Catalog cards and the Pricing product CTA now link to `/product-detail?product=<id>`. Client-directory links use anchors. Plain clicks retain SPA navigation and standard link actions remain available. The footer uses the same product URL builder and omits unavailable product links once the published catalog has loaded.
- Express serves direct public URLs with their own HTML metadata. It returns HTTP 404 for unknown pages and absent products. Private, checkout, sign-in, and application pages carry `noindex`. API authorization continues to control access.
- The sitemap derives URLs from the shared route inventory and published product data. It adds jobs only when the built frontend uses the established public jobs feed and the feed returns a valid, open listing with a description and a current deadline when supplied. It omits application forms, admin, account and checkout routes, APIs, aliases, and fragment-only sections. It supplies no `lastmod` values. `robots.txt` advertises the sitemap and permits crawlers to fetch assets and public API content used by React.
- The Services hero uses an H1 with its existing styles. Product detail pages retain a heading when the published overview is hidden. English and Sinhala still share URLs and the language selector continues to work within the session.

## Structured data

| Type | Where and what it describes |
| --- | --- |
| Organization | Home. Uses the name and legal name shown on the site, the existing company logo, public contact email and phone, and social profile links from the footer. |
| WebSite | Home. Identifies Raxwo and links the website to the organization. |
| BreadcrumbList | Indexable interior pages. Uses the actual public URLs and section relationships. |
| SoftwareApplication | Eligible product details with a published overview. Uses catalog names, descriptions, and the visible LKR price when available. Existing sample ratings and review counts are excluded. Google’s software-app rich result has additional requirements. [Google software app structured data](https://developers.google.com/search/docs/appearance/structured-data/software-app) |
| JobPosting | No observed listing qualified. The local application form validates input but does not submit applications, and a working application channel could not be verified. Verified open job pages can still receive ordinary search metadata and sitemap entries. Closed and expired jobs are omitted and receive `noindex` when returned by the feed. [Google job posting policies](https://developers.google.com/search/docs/appearance/structured-data/job-posting) |

## Limits and production decisions

- The initial HTML includes the search and sharing metadata. React still renders the visible body and navigation. Prerendering the stable public pages would give crawlers and link extractors meaningful HTML immediately. Product availability, pricing, and job expiry would need a reliable refresh strategy before prerendering those pages. [Google JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics)
- `/pricing#compare-plans` uses the title, description, and canonical of `/pricing`. The current case-study modals share `/portfolio` and have no separate sitemap or metadata entries. Independently indexable case studies would require approval for stable, public case-study URLs.
- Both domain variants should be checked from the production network. If HTTP or the bare hostname still serves a duplicate copy, approve a permanent redirect to the confirmed WWW HTTPS origin, preserving the path and query. Certificate, DNS, proxy/CDN, and redirect changes require separate approval. The checked-in frontend bundle retains its previous public-feed settings. If enabling or changing public job or employee feeds is needed in production, confirm the configuration separately. [Google canonical URL guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls)
- Code review found that the order-history API supports an existing guest lookup. The order-history page carries `noindex`. Changing guest access would require a separate review of the checkout and order workflows.
- Google chooses sitelinks automatically. Ranking, indexing, and sitelink changes have not been measured. [Google sitelinks guidance](https://developers.google.com/search/docs/appearance/sitelinks)

## Google Search Console

1. Open [Google Search Console](https://search.google.com/search-console/) and select or add a Domain property for `raxwo.lk`. Request access from an existing owner if the property is already active. For a new property, ask the DNS owner to publish the exact TXT record that Search Console supplies and then verify ownership. [Google ownership verification](https://support.google.com/webmasters/answer/9008080)
2. After the approved release, confirm the production sitemap and robots file return HTTP 200 and that the sitemap lists WWW URLs. Use the property’s Sitemaps report to submit `https://www.raxwo.lk/sitemap.xml`. [Google sitemap submission](https://support.google.com/webmasters/answer/7451001)
3. Use URL Inspection to live-test Home, Software Products, Pricing, and a published product URL including its `product` parameter. Check availability, rendering, and the declared canonical. After indexing, compare the Google-selected canonical with the declared one. Request indexing for a few priority URLs and use the sitemap for the rest. [Google URL Inspection](https://support.google.com/webmasters/answer/9012289)
4. Review the Page Indexing and Sitemaps reports for soft 404s, unexpected exclusions, or canonical conflicts. Use the Rich Results Test on the homepage and a product page after release. [Google Rich Results Test](https://search.google.com/test/rich-results)

## Page metadata inventory

This table records the repository’s public pages and built-in product catalog. Production product metadata uses the published catalog record, including saved detail overrides. Eligible jobs use the published job title and location for the title and the actual listing description for the snippet.


| URL | Title | Meta description |
| --- | --- | --- |
| `/` | Raxwo \| ERP & POS Software Solutions in Sri Lanka | Explore ready-made ERP and POS software from Raxwo for Sri Lankan businesses. Browse industry-specific products, pricing, and customization options. |
| `/services` | Software Development & Digital Services \| Raxwo | Explore Raxwo’s custom software development, creative design, and digital marketing services for businesses. |
| `/development-hub` | Custom Software, Web & App Development \| Raxwo | Build websites, online stores, mobile apps, or custom ERP and POS systems with Raxwo’s Development Hub. |
| `/creative-design-studio` | UI/UX, Branding & Creative Design \| Raxwo | Explore UI/UX, brand identity, and graphic design services for websites, apps, and customer communications. |
| `/marketing-lab` | Digital Marketing, SEO & Social Media \| Raxwo | Plan digital campaigns, improve website visibility, and track enquiries and sales with the Raxwo Marketing Lab. |
| `/software-products` | Ready-Made ERP & POS Software \| Raxwo | Browse Raxwo’s ERP and POS software for mobile shops, retailers, restaurants, salons, and other businesses by industry and features. |
| `/pricing` | ERP Software Pricing & Plans \| Raxwo | View ERP software prices by product and compare plan features and support options. Request a quote for custom requirements. |
| `/portfolio` | Software Projects & Client Solutions \| Raxwo | Explore selected ERP, POS, and business software projects and see how they address workflows across retail, distribution, and services. |
| `/about` | About Raxwo \| Software Company in Sri Lanka | Learn about Raxwo, a Sri Lankan software company that builds ERP, POS, and custom digital solutions for businesses. |
| `/our-team` | Meet Our Team \| Raxwo | Meet the leadership and team behind Raxwo’s software and learn how they work with businesses to deliver projects. |
| `/careers` | IT Careers & Job Opportunities \| Raxwo | Explore career opportunities at Raxwo and browse open roles by department, location, and employment type. |
| `/contact` | Contact Raxwo \| Software Solutions Sri Lanka | Contact Raxwo’s Sri Lanka team about ERP and POS software, a product demo, or a custom software project. |
| `/clients` | Our Clients & Business Partners \| Raxwo | Browse the Raxwo client directory and explore the businesses and industries that use its software. |
| `/privacy-policy` | Privacy Policy \| Raxwo | See how Raxwo collects, uses, and protects personal information when you visit its website or purchase software. |
| `/terms-conditions-tc` | Terms & Conditions \| Raxwo | Read Raxwo’s terms for using the website and purchasing software, including payments, licensing, and refunds. |
| `/product-detail?product=mobixa` | Mobixa – Mobile Shop ERP \| Raxwo | Mobixa. Manage sales, inventory, accessories and service jobs in one place. |
| `/product-detail?product=gymora` | Gymora – Gym Management ERP \| Raxwo | Gymora. Simplify memberships, payments, trainers, attendance and reports. |
| `/product-detail?product=exxplan` | Exxplan – Grocery & Retail ERP \| Raxwo | Exxplan. Fast POS, stock, supplier, sales and reporting tools for busy stores. |
| `/product-detail?product=dineflow` | DineFlow – Restaurant & Cafe ERP \| Raxwo | DineFlow. Table management, Kitchen Display (KDS), split bills & food costings. |
| `/product-detail?product=pharmacare` | PharmaCare – Pharmacy & Clinic ERP \| Raxwo | PharmaCare. Drug dosage notes, batch expiry alerts, NMRA compliance tracking. |
| `/product-detail?product=buildtrack` | BuildTrack – Hardware & Construction ERP \| Raxwo | BuildTrack. Fractional units (meters, kg, bundles), contractor credit & transport billing. |
| `/product-detail?product=eduportal` | EduPortal – Academy & School ERP \| Raxwo | EduPortal. Student admissions, class card attendance, fees ledger & parent SMS. |
| `/product-detail?product=swiftlogix` | SwiftLogix – Transport & Fleet ERP \| Raxwo | SwiftLogix. Vehicle dispatch, fuel monitoring, driver shifts and route GPS. |
| `/product-detail?product=manufacturing-erp` | Industrial Core Manufacturing ERP \| Raxwo | Industrial Core Manufacturing ERP. Bill of materials (BOM), production cycles, work orders & scrap auditing |
| `/product-detail?product=garment-apparel` | StitchERP Garment & Fashion \| Raxwo | StitchERP Garment & Fashion. Size/color matrices, cutting orders, fabric wastage & CMT job tracking |
| `/product-detail?product=auto-spare-parts` | GearMaster Auto & Spares ERP \| Raxwo | GearMaster Auto & Spares ERP. OEM part number cross-reference, job cards & mechanic commissions |
| `/product-detail?product=hotel-resort-pms` | VillaStay Hotel & Resort PMS \| Raxwo | VillaStay Hotel & Resort PMS. Room booking engine, check-in/out, housekeeping & guest folios |
| `/product-detail?product=hardware-construction` | BuildTrack Hardware & Paint ERP \| Raxwo | BuildTrack Hardware & Paint ERP. Fractional units (meters, kg, bundles), contractor credit & transport billing |
| `/product-detail?product=microfinance-leasing` | LendPro Micro-Finance ERP \| Raxwo | LendPro Micro-Finance ERP. Loan installment schedules, collector mobile app & penalty calculations |
| `/product-detail?product=salon-spa-erp` | GlowDesk Salon & Spa ERP \| Raxwo | GlowDesk Salon & Spa ERP. Stylist appointment calendar, commission splits & membership packages |
| `/product-detail?product=school-institute` | EduPortal Academy & School ERP \| Raxwo | EduPortal Academy & School ERP. Student admissions, class card attendance, fees ledger & parent SMS |
| `/product-detail?product=realestate-rental` | PropertyNexus Real Estate ERP \| Raxwo | PropertyNexus Real Estate ERP. Tenant lease agreements, rent arrears, maintenance tickets & utility splits |
| `/product-detail?product=warehouse-3pl` | Swift3PL Warehouse Management \| Raxwo | Swift3PL Warehouse Management. Pallet racking, bin locations, pick & pack dispatch and courier integration |

Compare Plans uses the Pricing metadata at `/pricing#compare-plans`. Case studies use the Portfolio metadata at `/portfolio`.

## Verification and files

The Vite production build and the repository’s bundle integrity check passed. Targeted lint completed with existing warnings in App and Product Detail. Local HTTP checks used the fallback catalog and exercised sitemap XML, metadata uniqueness, canonical targets, JSON-LD, brand assets, aliases, HTTP 404s, private-page directives, and representative protected API routes. A mocked jobs feed covered active, closed, expired, missing, and temporarily unavailable listings. Live Google indexing and production host behavior remain unverified.

Created

- `SEO-AUDIT.md`
- `backend/searchRoutes.js`
- `frontend/src/seo.mjs`
- `frontend/src/components/Seo.jsx`

Modified

- `backend/server.js`
- `frontend/index.html`
- `frontend/vite.config.js`
- `frontend/src/App.jsx`
- `frontend/src/routes.js`
- `frontend/src/Sinhala.css`
- `frontend/src/components/ClientLogos.jsx`
- `frontend/src/components/Footer.jsx`
- `frontend/src/components/LegalPageLayout.jsx`
- `frontend/src/components/MoreDetailsButton.jsx`
- `frontend/src/components/OurProducts.css`
- `frontend/src/components/ProductGrid.jsx`
- `frontend/src/pages/JobDetailPage.jsx`
- `frontend/src/pages/PricingPage.jsx`
- `frontend/src/pages/ProductDetailPage.jsx`
- `frontend/src/pages/ServicesPage.jsx`
- `frontend/src/services/publicCompanyApi.js`

Regenerated frontend deployment files

- `frontend/dist/index.html`
- `frontend/dist/assets/index-BZ-Cu-ma.css` replaces `frontend/dist/assets/index-BcbOTYEU.css`.
- `frontend/dist/assets/index-DWxT407N.js` replaces `frontend/dist/assets/index-DAvunZp_.js`.
