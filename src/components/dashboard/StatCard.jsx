export default function StatCard({ label, value, hint, icon: Icon, accent = false }) {
  return (
    <div className={`te-card-lift rounded-2xl border p-4 sm:p-5 ${accent ? 'te-layer-dark border-white/10 text-white' : 'te-layer'}`}>
      <div className="flex items-start justify-between">
        <p className={`text-[11px] font-semibold uppercase tracking-[0.12em] ${accent ? 'text-white/50' : 'text-muted-foreground'}`}>{label}</p>
        {Icon && (
          <span className={`grid h-8 w-8 place-items-center rounded-lg ${accent ? 'bg-white/10 text-gold' : 'bg-gold/10 text-ink'}`}>
            <Icon className="h-4 w-4" />
          </span>
        )}
      </div>
      <p className={`mt-3 font-heading text-2xl font-extrabold sm:text-3xl ${accent ? 'text-gold' : 'text-ink'}`}>{value}</p>
      {hint && <p className={`mt-1 text-xs ${accent ? 'text-white/45' : 'text-muted-foreground'}`}>{hint}</p>}
    </div>
  );
}