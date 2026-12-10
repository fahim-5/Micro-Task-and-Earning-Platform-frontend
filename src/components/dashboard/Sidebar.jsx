import { NavLink } from 'react-router-dom';
import { Banknote, ClipboardList, Coins, FileCheck2, History, Home, ListChecks, PlusCircle, Users, Wallet } from 'lucide-react';
import Logo from '@/components/site/Logo';
import { useDashboard } from '@/components/dashboard/ProfileContext';

const NAV = {
  worker: [
    { to: '/dashboard', label: 'Home', icon: Home, end: true },
    { to: '/dashboard/tasks', label: 'Task List', icon: ListChecks },
    { to: '/dashboard/submissions', label: 'My Submissions', icon: FileCheck2 },
    { to: '/dashboard/withdrawals', label: 'Withdrawals', icon: Wallet },
  ],
  buyer: [
    { to: '/dashboard/buyer', label: 'Home', icon: Home, end: true },
    { to: '/dashboard/buyer/new-task', label: 'Add New Task', icon: PlusCircle },
    { to: '/dashboard/buyer/my-tasks', label: 'My Tasks', icon: ClipboardList },
    { to: '/dashboard/buyer/purchase', label: 'Purchase Coin', icon: Coins },
    { to: '/dashboard/buyer/payments', label: 'Payment History', icon: History },
  ],
  admin: [
    { to: '/dashboard/admin', label: 'Home', icon: Home, end: true },
    { to: '/dashboard/admin/users', label: 'Manage Users', icon: Users },
    { to: '/dashboard/admin/tasks', label: 'Manage Tasks', icon: ClipboardList },
    { to: '/dashboard/admin/withdrawals', label: 'Withdrawal Requests', icon: Banknote },
  ],
};

export default function Sidebar({ onNavigate }) {
  const { profile } = useDashboard();
  const items = NAV[profile?.role] || NAV.worker;

  return (
    <div className="flex h-full flex-col p-4">
      <div className="px-2 py-2">
        <Logo />
      </div>

      <div className="mt-6 rounded-xl te-layer-dark p-4 text-white">
        <p className="text-[10px] uppercase tracking-[0.16em] text-white/45">Available coin</p>
        <p className="mt-1 flex items-center gap-1.5 font-heading text-2xl font-extrabold text-gold">
          <Coins className="h-5 w-5" /> {Number(profile?.coin || 0).toLocaleString()}
        </p>
        <p className="mt-1 text-[11px] capitalize text-white/50">{profile?.role} account</p>
      </div>

      <nav className="mt-6 flex-1 space-y-1">
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onNavigate}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                isActive ? 'bg-gold/10 font-semibold text-ink shadow-[inset_0_0_0_1px_hsl(340_40%_37%/0.3)]' : 'text-muted-foreground hover:bg-secondary hover:text-ink'
              }`
            }
          >
            {({ isActive }) => (
              <>
                <Icon className={`h-4 w-4 ${isActive ? 'text-gold' : 'text-muted-foreground'}`} />
                {label}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      <div className="mt-4 border-t border-border pt-4">
        <NavLink
          to="/"
          onClick={onNavigate}
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-ink"
        >
          <Home className="h-4 w-4" /> Public site
        </NavLink>
      </div>
    </div>
  );
}