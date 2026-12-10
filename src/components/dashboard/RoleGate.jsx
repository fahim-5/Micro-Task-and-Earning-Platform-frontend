import { ShieldAlert } from 'lucide-react';
import { useDashboard } from '@/components/dashboard/ProfileContext';

export default function RoleGate({ role, children }) {
  const { profile } = useDashboard();
  if (profile?.role === role) return children;

  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-border bg-white px-6 py-16 text-center">
      <span className="grid h-12 w-12 place-items-center rounded-2xl bg-destructive/10 text-destructive">
        <ShieldAlert className="h-5 w-5" />
      </span>
      <h2 className="text-sm font-semibold">This area is for {role} accounts</h2>
      <p className="max-w-sm text-xs text-muted-foreground">
        You are signed in as a {profile?.role}. Open your own dashboard from the sidebar to continue.
      </p>
    </div>
  );
}