import { fetchPublicEmployees, fetchPublicJob, fetchPublicJobs } from '../services/publicCompanyApi';

export function classifyEmployee(employee) {
  const category = String(employee?.teamCategory || '').toLowerCase();
  const level = String(employee?.roleLevel || '').toLowerCase();
  const backendClassification = `${category} ${level}`;
  if (/director|ceo|founder|executive|leadership|managing/.test(backendClassification)) return 'director';
  if (/manager|lead|head|supervisor/.test(backendClassification)) return 'manager';
  return 'employee';
}

export const getPublicEmployees = fetchPublicEmployees;
export const getPublicJobs = fetchPublicJobs;
export const getPublicJob = fetchPublicJob;
