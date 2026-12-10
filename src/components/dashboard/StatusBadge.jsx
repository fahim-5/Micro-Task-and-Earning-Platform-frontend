const STYLES = {
  pending: 'bg-gold/15 text-gold-deep border-gold/30',
  approved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  rejected: 'bg-red-50 text-red-600 border-red-200',
  completed: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  failed: 'bg-red-50 text-red-600 border-red-200',
  open: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  paused: 'bg-gold/15 text-gold-deep border-gold/30',
  worker: 'bg-blue-50 text-blue-700 border-blue-200',
  buyer: 'bg-violet-50 text-violet-700 border-violet-200',
  admin: 'bg-ink text-gold border-ink',
};

export default function StatusBadge({ status }) {
  const key = String(status || '').toLowerCase();
  return (
    <span className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold capitalize ${STYLES[key] || 'bg-secondary text-muted-foreground border-border'}`}>
      {status}
    </span>
  );
}