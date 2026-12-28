const fs = require('node:fs');
const path = require('node:path');

const searchModules = Promise.all([
  import('../frontend/src/routes.js'),
  import('../frontend/src/seo.mjs'),
]);

function mountSearchRoutes(app, distPath, readProducts) {
  const index = fs.readFileSync(path.join(distPath, 'index.html'), 'utf8');
  const jobsEnabled = /<meta name="raxwo-public-jobs" content="enabled"\s*\/?\s*>/.test(index);
  const shell = index.replace(/<title>[^<]*<\/title>|<meta\s+name="description"[^>]*>/g, '');
  let jobList = { expires: 0, promise: null };

  async function loadJobs(api, suffix) {
    if (!jobsEnabled) return undefined;
    try {
      const upstream = await fetch(`${api}/recruitment/jobs${suffix}`, {
        headers: { Accept: 'application/json' },
        redirect: 'error',
        signal: AbortSignal.timeout(1500),
      });
      if (upstream.status === 404 && suffix.startsWith('/')) return null;
      if (!upstream.ok) return undefined;
      const data = await upstream.json();
      return data?.success === true ? data : undefined;
    } catch {
      return undefined;
    }
  }

  function listJobs(api) {
    if (jobList.expires <= Date.now()) {
      jobList = {
        expires: Date.now() + 30_000,
        promise: loadJobs(api, '?status=open').then(data => (
          Array.isArray(data?.jobs) ? data.jobs.map(job => job && ({ ...job, id: job._id || job.id })) : []
        )),
      };
    }
    return jobList.promise;
  }

  app.get('/robots.txt', async (req, res, next) => {
    try {
      const [, { siteOrigin }] = await searchModules;
      res.type('text/plain').send(`User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`);
    } catch (error) {
      next(error);
    }
  });

  app.get('/sitemap.xml', async (req, res) => {
    try {
      const [, { companyJobsApi, sitemapXml }] = await searchModules;
      const [products, jobs] = await Promise.all([readProducts(), listJobs(companyJobsApi)]);
      res.set('Cache-Control', 'public, max-age=60').type('application/xml').send(sitemapXml(products, jobs));
    } catch (error) {
      console.warn('[Search] Could not load the sitemap catalog:', error.message);
      res.status(503).set('Retry-After', '60').type('text/plain').send('Sitemap temporarily unavailable.');
    }
  });

  async function servePage(req, res, next) {
    try {
      const [{ isPublicEntryId, jobIdFromPath, routeFromPath }, { companyJobsApi, pageSeo, seoHead }] = await searchModules;
      const route = routeFromPath(req.path);
      const details = {};
      let status = route === 'not-found' ? 404 : 200;

      if (route === 'product-detail') {
        const queryStart = req.originalUrl.indexOf('?');
        const id = queryStart === -1 ? null : new URLSearchParams(req.originalUrl.slice(queryStart)).get('product');
        if (isPublicEntryId(id)) {
          try {
            [details.product] = await readProducts(id);
          } catch {
            details.pending = true;
          }
        }
        if (!details.product && !details.pending) status = 404;
      }

      if (route === 'career-detail') {
        const id = jobIdFromPath(req.path);
        const data = id ? await loadJobs(companyJobsApi, `/${encodeURIComponent(id)}`) : null;
        const job = data?.job;
        if (job && (job._id || job.id) === id) details.job = { ...job, id };
        else if (data === undefined) details.pending = true;
        else status = 404;
      }

      const page = pageSeo(route, details);
      if (page.noindex) res.set('X-Robots-Tag', 'noindex');
      res.status(status).set('Cache-Control', 'no-cache').type('html')
        .send(shell.replace('</head>', () => `    ${seoHead(page)}\n  </head>`));
    } catch (error) {
      next(error);
    }
  }

  app.get(['/', '/index.html'], servePage);
  return servePage;
}

module.exports = { mountSearchRoutes };
