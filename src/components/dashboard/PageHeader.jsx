export default function PageHeader({ title, subtitle, children }) {
  return (
    <div className="te-rise mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h1 className="relative text-2xl font-extrabold tracking-tight sm:text-[1.7rem]">
          <span className="absolute -left-3 top-1 hidden h-5 w-1 rounded-full bg-gradient-to-b from-gold-light to-gold sm:block" />
          {title}
        </h1>
        {subtitle && <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-2">{children}</div>}
    </div>
  );
}