import React from 'react';
import LegalPageLayout from '../components/LegalPageLayout';
import { legalDocuments } from '../data/legalDocuments';

export function PrivacyPolicyPage({ lang = 'en' }) {
  return <LegalPageLayout content={legalDocuments.privacy[lang === 'si' ? 'si' : 'en']} lang={lang} />;
}

export function TermsAndConditionsPage({ lang = 'en' }) {
  return <LegalPageLayout content={legalDocuments.terms[lang === 'si' ? 'si' : 'en']} lang={lang} />;
}
