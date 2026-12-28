import { useLayoutEffect } from 'react';
import { seoHead } from '../seo.mjs';

export default function Seo({ page, pendingPath }) {
  const markup = seoHead(page);

  useLayoutEffect(() => {
    const head = document.head;
    if (pendingPath && head.querySelector('title')?.getAttribute('data-raxwo-seo') === pendingPath) return;

    const template = document.createElement('template');
    template.innerHTML = markup;
    head.querySelectorAll('title, meta[name="description"], [data-raxwo-seo]').forEach(node => node.remove());
    head.append(template.content);
  }, [markup, pendingPath]);

  return null;
}
