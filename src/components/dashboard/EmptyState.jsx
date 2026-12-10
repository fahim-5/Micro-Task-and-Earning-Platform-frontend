export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-border bg-white px-6 py-14 text-center shadow-[0_10px_30px_-24px_rgba(15,23,42,0.25)]">
      {Icon && <span className="grid h-12 w-12 place-items-center rounded-2xl bg-gold/10 text-ink"><Icon className="h-5 w-5" /></span>}
      <h3 className="text-sm font-semibold">{title}</h3>
      {description && <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">{description}</p>}
      {action}
    </div>
  );
}