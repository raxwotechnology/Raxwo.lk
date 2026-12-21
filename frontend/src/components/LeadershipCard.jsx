import { useState } from 'react';

export default function LeadershipCard({ member, lang = 'en' }) {
  const [failedPhoto, setFailedPhoto] = useState(null);
  const isSi = lang === 'si';
  const role = isSi ? member.roleSi || member.role : member.role;
  const summary = isSi ? member.summarySi || member.summary : member.summary;

  return (
    <article className="about-card about-leader-card">
      <div className="about-leader-photo" aria-hidden="true">
        {member.logo && failedPhoto !== member.logo && <img src={member.logo} alt="" loading="lazy" onError={() => setFailedPhoto(member.logo)} />}
      </div>
      <p className="about-leader-summary">{summary}</p>
      <h3>{member.name}</h3>
      <p className="about-leader-role">{role}</p>
    </article>
  );
}
