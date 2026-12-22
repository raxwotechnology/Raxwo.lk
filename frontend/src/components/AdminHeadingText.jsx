export default function AdminHeadingText({ children }) {
  const title = children.trim();
  const split = title.lastIndexOf(' ');

  if (split === -1) return <span className="reference-accent inline">{title}</span>;
  return <>{title.slice(0, split)} <span className="reference-accent inline">{title.slice(split + 1)}</span></>;
}
