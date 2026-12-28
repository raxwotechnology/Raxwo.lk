const API_BASE_URL = String(import.meta.env.VITE_RAXWO_API_BASE_URL || '').replace(/\/+$/, '');
const MEDIA_ORIGIN = String(import.meta.env.VITE_RAXWO_MEDIA_ORIGIN || '').replace(/\/+$/, '');
const PUBLIC_EMPLOYEE_FEED_ENABLED = String(import.meta.env.VITE_RAXWO_ENABLE_PUBLIC_EMPLOYEES || '').toLowerCase() === 'true';

export const PUBLIC_DATA_STALE_TIME = 60_000;

export class PublicApiError extends Error {
  constructor(message, { status = 0, code = 'API_ERROR' } = {}) {
    super(message);
    this.name = 'PublicApiError';
    this.status = status;
    this.code = code;
  }
}

function requireApiBase() {
  if (!API_BASE_URL) throw new PublicApiError('Public API configuration is missing.', { code: 'CONFIG_MISSING' });
  return API_BASE_URL;
}

function mediaUrl(value) {
  if (!value || /^https:\/\//i.test(value)) return value || '';
  const relative = String(value).startsWith('uploads/') ? `/${value}` : String(value);
  if (!/^\/uploads\//i.test(relative) || !MEDIA_ORIGIN) return relative;
  return `${MEDIA_ORIGIN}${relative}`;
}

async function getJson(path) {
  const response = await fetch(`${requireApiBase()}${path}`, {
    method: 'GET', headers: { Accept: 'application/json' }, credentials: 'omit', cache: 'no-store',
  });
  let body = null;
  try { body = await response.json(); } catch { /* Handled by the status check. */ }
  if (!response.ok || !body?.success) throw new PublicApiError(body?.message || 'Unable to load public data.', { status: response.status });
  return body;
}

function mapEmployee(employee) {
  const id = employee?.id || employee?._id;
  const name = employee?.name;
  if (!id || !name) return null;
  return {
    id: String(id),
    name: String(name),
    designation: employee.designation || '',
    department: employee.department || '',
    profilePhoto: mediaUrl(employee.profilePhotoUrl),
    employmentType: employee.employmentType || '',
  };
}

function mapJob(job) {
  return {
    id: job._id || job.id,
    title: job.title || '',
    department: job.department || '',
    location: job.location || '',
    type: job.type || job.employmentType || '',
    employmentType: job.type || job.employmentType || '',
    description: job.description || '',
    skills: Array.isArray(job.skills) ? job.skills : [],
    technicalSkills: Array.isArray(job.skills) ? job.skills : [],
    requirements: Array.isArray(job.requirements) ? job.requirements : [],
    deadline: job.deadline || null,
    applicationDeadline: job.deadline || null,
    salaryRange: job.salaryRange || null,
    status: job.status || 'open',
    publicStatus: job.status,
  };
}

export async function fetchPublicEmployees() {
  if (!PUBLIC_EMPLOYEE_FEED_ENABLED) {
    throw new PublicApiError('The public employee feed has not been independently verified.', { code: 'EMPLOYEE_API_UNVERIFIED' });
  }
  const body = await getJson('/employees/public-team');
  const employees = Array.isArray(body.employees) ? body.employees.map(mapEmployee).filter(Boolean) : [];
  return { employees };
}

export async function fetchPublicJobs() {
  const body = await getJson('/recruitment/jobs?status=open');
  return { jobs: Array.isArray(body.jobs) ? body.jobs.map(mapJob) : [] };
}

export async function fetchPublicJob(id) {
  const body = await getJson(`/recruitment/jobs/${encodeURIComponent(id)}`);
  return body.job ? mapJob(body.job) : null;
}
