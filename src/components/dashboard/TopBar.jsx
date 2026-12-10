import { Coins, LogOut, Menu } from 'lucide-react';
import { useDashboard } from '@/components/dashboard/ProfileContext';
import NotificationBell from '@/components/dashboard/NotificationBell';
import { base44 } from '@/api/base44Client';

export default function TopBar({ onMenu }) {
  const { profile, user } = useDashboard();
  const name = profile?.display_name || user?.full_name || 'Account';

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-white/85 shadow-[0_10px_28px_-26px_rgba(15,23,42,0.65)] backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button onClick={onMenu} className="rounded-lg p-2 text-ink/70 hover:bg-secondary lg:hidden" aria-label="Open navigation">
            <Menu className="h-5 w-5" />
          </button>
          <div className="hidden items-center gap-1.5 rounded-xl bg-gold/10 px-3 py-1.5 text-sm font-bold text-ink sm:flex">
            <Coins className="h-4 w-4 text-gold" />
            {Number(profile?.coin || 0).toLocaleString()}
            <span className="text-[11px] font-medium text-ink/50">coins</span>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <NotificationBell />
          <div className="flex items-center gap-2 rounded-full border border-border py-1 pl-1 pr-1 sm:pr-3">
            <Avatar profile={profile} name={name} />
            <div className="hidden min-w-0 sm:block">
              <p className="max-w-[120px] truncate text-xs font-semibold leading-tight">{name}</p>
              <p className="text-[10px] uppercase tracking-wide text-muted-foreground">{profile?.role}</p>
            </div>
          </div>
          <button
            onClick={() => base44.auth.logout('/')}
            className="rounded-lg p-2 text-muted-foreground transition hover:bg-secondary hover:text-ink"
            aria-label="Log out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}

function Avatar({ profile, name }) {
  if (profile?.photo_url) {
    return <img src={profile.photo_url} alt={name} className="h-8 w-8 rounded-full object-cover" />;
  }
  return (
    <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-xs font-bold text-gold">
      {name.charAt(0).toUpperCase()}
    </span>
  );
}