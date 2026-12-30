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

async function getJson(path, signal) {
  const response = await fetch(`${requireApiBase()}${path}`, {
    method: 'GET', headers: { Accept: 'application/json' }, credentials: 'omit', cache: 'no-store', signal,
  });
  let body = null;
  try { body = await response.json(); } catch { /* Handled by the status check. */ }
  if (!response.ok || !body?.success) throw new PublicApiError(body?.message || 'Unable to load public data.', { status: response.status });
  return body;
}

const EMPLOYEE_FIELDS = new Set(['_id', 'name', 'profilePhoto', 'designation', 'department', 'employmentType', 'roleLevel', 'activeMemberStatus', 'teamCategory', 'userId']);
const EMPLOYEE_USER_FIELDS = new Set(['name', 'avatar', 'role', 'isActive']);
const JOB_FIELDS = new Set(['_id', 'title', 'department', 'type', 'location', 'description', 'requirements', 'skills', 'salaryRange', 'deadline', 'createdAt']);
const SALARY_FIELDS = new Set(['min', 'max', 'currency']);

function assertAllowedFields(value, allowed, code, label) {
  const unexpected = Object.keys(value || {}).filter(key => !allowed.has(key));
  if (unexpected.length) throw new PublicApiError(`The ${label} API returned fields outside the public allowlist.`, { code });
}

function validateEmployeeFields(employee) {
  assertAllowedFields(employee, EMPLOYEE_FIELDS, 'EMPLOYEE_SCHEMA_UNSAFE', 'employee');
  if (employee?.userId && typeof employee.userId === 'object') assertAllowedFields(employee.userId, EMPLOYEE_USER_FIELDS, 'EMPLOYEE_SCHEMA_UNSAFE', 'employee');
}

function mapEmployee(employee) {
  validateEmployeeFields(employee);
  const id = employee?._id;
  const name = employee?.name || employee?.userId?.name;
  if (!id || !name) return null;
  return {
    id: String(id),
    name: String(name),
    designation: employee.designation || '',
    department: employee.department || '',
    profilePhoto: mediaUrl(employee.profilePhoto) || mediaUrl(employee.userId?.avatar),
    employmentType: employee.employmentType || '',
    roleLevel: employee.roleLevel || '',
    activeMemberStatus: employee.activeMemberStatus,
    teamCategory: employee.teamCategory || '',
  };
}

function mapJob(job) {
  assertAllowedFields(job, JOB_FIELDS, 'CAREER_SCHEMA_UNSAFE', 'careers');
  if (job.salaryRange && typeof job.salaryRange === 'object') assertAllowedFields(job.salaryRange, SALARY_FIELDS, 'CAREER_SCHEMA_UNSAFE', 'careers');
  const requirements = Array.isArray(job.requirements) ? job.requirements : typeof job.requirements === 'string' ? [job.requirements] : [];
  return {
    id: job._id,
    title: job.title || '',
    department: job.department || '',
    location: job.location || '',
    type: job.type || '',
    employmentType: job.type || '',
    description: job.description || '',
    skills: Array.isArray(job.skills) ? job.skills : [],
    technicalSkills: Array.isArray(job.skills) ? job.skills : [],
    requirements,
    createdAt: job.createdAt || null,
    deadline: job.deadline || null,
    applicationDeadline: job.deadline || null,
    salaryRange: job.salaryRange || null,
    status: 'open',
    publicStatus: 'open',
  };
}

export async function fetchPublicEmployees({ signal } = {}) {
  if (!PUBLIC_EMPLOYEE_FEED_ENABLED) {
    throw new PublicApiError('The public employee feed has not been independently verified.', { code: 'EMPLOYEE_API_UNVERIFIED' });
  }
  const body = await getJson('/employees/public-team', signal);
  const unexpectedTop = Object.keys(body).filter(key => !['success', 'count', 'employees'].includes(key));
  if (unexpectedTop.length) throw new PublicApiError('The employee API returned unexpected response fields.', { code: 'EMPLOYEE_SCHEMA_UNSAFE' });
  const employees = Array.isArray(body.employees) ? body.employees.map(mapEmployee).filter(Boolean) : [];
  return { employees };
}

export async function fetchPublicJobs({ signal } = {}) {
  const body = await getJson('/recruitment/jobs?status=open', signal);
  assertAllowedFields(body, new Set(['success', 'count', 'jobs']), 'CAREER_SCHEMA_UNSAFE', 'careers');
  if (!Array.isArray(body.jobs)) throw new PublicApiError('The careers API returned an invalid vacancy list.', { code: 'CAREER_SCHEMA_INVALID' });
  return { jobs: Array.isArray(body.jobs) ? body.jobs.map(mapJob) : [] };
}

export async function fetchPublicJob(id, { signal } = {}) {
  const body = await getJson(`/recruitment/jobs/${encodeURIComponent(id)}`, signal);
  assertAllowedFields(body, new Set(['success', 'job']), 'CAREER_SCHEMA_UNSAFE', 'careers');
  if (!body.job) return null;
  return mapJob(body.job);
}
