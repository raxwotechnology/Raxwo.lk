import AdminHeadingText from '../components/AdminHeadingText';
import AdminTable from '../components/AdminTable';
import { useEffect, useState } from 'react';

const fields = [
  ['websiteUrl', 'View Website URL'],
  ['detailsUrl', 'More Details URL'],
];

export default function AdminPortfolioLinks({ getAuthHeaders }) {
  const [projects, setProjects] = useState(null);
  const [status, setStatus] = useState(null);
  const [saving, setSaving] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    const token = localStorage.getItem('raxwo_token') || '';
    fetch('/api/admin/portfolio-links', {
      headers: { Authorization: `Bearer ${token}` },
      signal: controller.signal,
    }).then(async response => {
      if (!response.ok) throw new Error('Could not load the portfolio projects.');
      const result = await response.json();
      if (!controller.signal.aborted) setProjects(result.data);
    }).catch(error => {
      if (!controller.signal.aborted) setStatus({ error: error.message });
    });
    return () => controller.abort();
  }, [attempt]);

  function updateProject(id, fields) {
    setProjects(current => current.map(project => project.id === id ? { ...project, ...fields } : project));
  }

  async function saveLinks(event, project) {
    event.preventDefault();
    if (saving) return;
    const urls = Object.fromEntries(new FormData(event.currentTarget));
    setSaving(true);
    setStatus(null);
    try {
      const response = await fetch(`/api/admin/portfolio-links/${encodeURIComponent(project.id)}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(urls),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || 'Could not save the links.');
      updateProject(project.id, result.data);
      setStatus({ message: `${project.title} links saved.` });
    } catch (error) {
      setStatus({ error: error.message || 'Could not save the links.' });
    } finally {
      setSaving(false);
    }
  }

  return (
    <section className="mt-8 space-y-4">
      <h2 className="reference-title"><AdminHeadingText>Portfolio Links</AdminHeadingText></h2>
      <p className="home-copy">Set the website link on each project card and the More Details link in its case study. Leave a field blank to hide its link.</p>
      {status?.error && <p role="alert" className="text-sm text-rose-600">{status.error}</p>}
      {status?.message && <p role="status" className="text-sm">{status.message}</p>}
      {projects === null && !status && <p role="status">Loading portfolio projects…</p>}
      {projects === null && status?.error && (
        <button type="button" className="reference-button mt-0!" onClick={() => {
          setStatus(null);
          setAttempt(previous => previous + 1);
        }}>Try again</button>
      )}
      {projects?.length === 0 && <p>Publish a project in Add Portfolio to manage its links here.</p>}
      {projects?.length > 0 && (
        <AdminTable label="Portfolio project links" columns={['Project', ...fields.map(([, label]) => label), 'Actions']}>
          {projects.map(project => {
            const formId = `portfolio-links-${project.id}`;
            return (
              <tr key={project.id}>
                <th scope="row">{project.title}</th>
                {fields.map(([name, label]) => (
                  <td key={name}>
                    <input name={name} type="url" form={formId} aria-label={`${project.title} ${label}`}
                      maxLength={2048} placeholder="https://example.com/" value={project[name]}
                      onChange={event => updateProject(project.id, { [name]: event.target.value })}
                      disabled={saving} className="min-w-40 w-full rounded-lg border border-brand-border bg-[var(--card-bg)] px-3 py-2" />
                  </td>
                ))}
                <td>
                  <form id={formId} onSubmit={event => saveLinks(event, project)}>
                    <button type="submit" className="admin-row-button" disabled={saving}>Save links</button>
                  </form>
                </td>
              </tr>
            );
          })}
        </AdminTable>
      )}
    </section>
  );
}
