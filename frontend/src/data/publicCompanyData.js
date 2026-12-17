import { fetchPublicEmployees, fetchPublicJob, fetchPublicJobs } from '../services/publicCompanyApi';

export function classifyEmployee(employee) {
  const designation = String(employee?.designation || '').toLowerCase();
  if (/director|ceo|founder|managing/.test(designation)) return 'director';
  if (/manager|lead|head|supervisor/.test(designation)) return 'manager';
  return 'employee';
}

export const getPublicEmployees = fetchPublicEmployees;
export const getPublicJobs = fetchPublicJobs;
export const getPublicJob = fetchPublicJob;
