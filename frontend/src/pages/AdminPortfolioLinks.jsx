import { useEffect, useState } from 'react';
import { fetchPortfolioLinks, getPortfolioProjects } from '../data/portfolio';

import usePublishedEntries from '../hooks/usePublishedEntries';

const defaultProjects = getPortfolioProjects();

export default function AdminPortfolioLinks({ getAuthHeaders }) {
  const published = usePublishedEntries('/api/portfolio-projects');
  const projects = [...defaultProjects, ...published];
  const [links, setLinks] = useState(null);
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchPortfolioLinks(controller.signal)
      .then(data => {
        if (!controller.signal.aborted) setLinks(data);
      })
      .catch(() => {
        if (!controller.signal.aborted) setStatus({ error: 'Could not load the portfolio links.' });
      });
    return () => controller.abort();
  }, [attempt]);

  async function saveLink(event, project) {
    event.preventDefault();
    if (saving) return;

    setSaving(true);
    setStatus(null);
    const url = new FormData(event.currentTarget).get('url');
    try {
      const response = await fetch(`/api/admin/portfolio-links/${encodeURIComponent(project.id)}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify({ url }),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Could not save the link.');
      setLinks(previous => ({ ...previous, [project.id]: result.data.url }));
      setStatus({ message: `${project.title} link saved.` });
    } catch (error) {
      setStatus({ error: error.message || 'Could not save the link.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="mt-8 space-y-4">
      <h2 className="reference-title">Portfolio Links</h2>
      <p className="home-copy">Edit the More Details link for each case study. Leave the field blank to hide its link.</p>
      {status?.error && <p role="alert" className="text-sm text-rose-600">{status.error}</p>}
      {status?.message && <p role="status" className="text-sm">{status.message}</p>}
      {links === null && !status && <p role="status">Loading portfolio links…</p>}
      {links === null && status?.error && (
        <button type="button" className="reference-button mt-0!" onClick={() => {
          setStatus(null);
          setAttempt(previous => previous + 1);
        }}>Try again</button>
      )}
      {links !== null && projects.map(project => (
        <form key={project.id} className="flex flex-wrap items-end gap-3 rounded-[var(--site-corner)] border border-brand-border bg-[var(--card-bg)] p-4" onSubmit={event => saveLink(event, project)}>
          <label className="min-w-0 flex-[1_1_18rem] text-sm font-semibold">
            {project.title} More Details URL
            <input
              name="url"
              type="url"
              maxLength={2048}
              placeholder="https://raxwo.net/"
              value={links[project.id] ?? project.detailsUrl ?? ''}
              onChange={event => {
                const url = event.target.value;
                setLinks(previous => ({ ...previous, [project.id]: url }));
              }}
              disabled={saving}
              className="mt-2 block w-full rounded-[var(--site-corner)] border border-brand-border bg-[var(--card-bg)] px-3 py-2.5 text-sm outline-offset-2 focus-visible:outline-2 focus-visible:outline-brand-link"
            />
          </label>
          <button type="submit" className="reference-button mt-0! disabled:opacity-60" disabled={saving}>Save link</button>
        </form>
      ))}
    </section>
  );
}
