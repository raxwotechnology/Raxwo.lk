import React from 'react';
import { Sparkles } from 'lucide-react';

export default function HeroBadge({ children, icon: Icon = Sparkles, className = '' }) {
  return (
    <span className={`hero-typography-badge ${className}`.trim()}>
      <Icon aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}
