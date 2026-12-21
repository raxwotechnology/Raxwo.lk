import { Pencil, Trash2 } from 'lucide-react';
import './AdminTable.css';

export default function AdminTable({ label, columns, children }) {
  return (
    <div className="admin-table-scroll" role="region" aria-label={label} tabIndex={0}>
      <table className="admin-table">
        <caption className="sr-only">{label}</caption>
        <thead><tr>{columns.map(column => <th key={column} scope="col">{column}</th>)}</tr></thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  );
}

export function AdminRowActions({ name, onEdit, onDelete, disabled }) {
  return (
    <div className="admin-row-actions">
      {onEdit && <button type="button" aria-label={`Edit ${name}`} disabled={disabled} onClick={onEdit} className="admin-row-button">
        <Pencil size={14} aria-hidden="true" /> Edit
      </button>}
      {onDelete && <button type="button" aria-label={`Delete ${name}`} disabled={disabled} onClick={onDelete} className="admin-row-button admin-row-danger">
        <Trash2 size={14} aria-hidden="true" /> Delete
      </button>}
    </div>
  );
}
