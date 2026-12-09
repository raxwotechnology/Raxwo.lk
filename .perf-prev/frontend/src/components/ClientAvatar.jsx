import { useState } from 'react';

export default function ClientAvatar({ src, name, className = '' }) {
  const [failed, setFailed] = useState(false);
  const initials = (name || 'Client').split(' ').slice(0, 2).map((part) => part[0]).join('').toUpperCase();
  if (!src || failed) return <span className={`portfolio-avatar portfolio-avatar-fallback ${className}`} aria-label={name}>{initials}</span>;
  return <img className={`portfolio-avatar ${className}`} src={src} alt={name || 'Client portrait'} loading="lazy" onError={() => setFailed(true)} />;
}
