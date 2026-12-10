import { formatDistanceToNow } from 'date-fns';
import { ArrowRight, BellOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function NotificationPanel({ items, onClose }) {
  const navigate = useNavigate();

  return (
    <div className="absolute right-0 top-12 z-50 w-[min(92vw,22rem)] overflow-hidden rounded-2xl border border-border bg-white shadow-2xl">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <p className="text-sm font-semibold">Notifications</p>
        <span className="rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-muted-foreground">{items.length}</span>
      </div>

      <div className="max-h-80 overflow-y-auto">
        {items.length === 0 ? (
          <div className="flex flex-col items-center gap-2 px-6 py-10 text-center">
            <BellOff className="h-6 w-6 text-muted-foreground" />
            <p className="text-xs text-muted-foreground">Nothing yet. Approvals, rejections and payouts will appear here.</p>
          </div>
        ) : (
          items.map((n) => (
            <button
              key={n.id}
              onClick={() => {
                onClose();
                navigate(n.action_route || '/dashboard');
              }}
              className="group flex w-full items-start gap-3 border-b border-border/60 px-4 py-3 text-left transition last:border-0 hover:bg-secondary/60"
            >
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
              <span className="min-w-0 flex-1">
                <span className="block text-xs leading-relaxed text-ink">{n.message}</span>
                <span className="mt-1 block text-[10px] uppercase tracking-wide text-muted-foreground">
                  {n.time ? formatDistanceToNow(new Date(n.time), { addSuffix: true }) : 'just now'}
                </span>
              </span>
              <ArrowRight className="mt-1 h-3.5 w-3.5 shrink-0 text-muted-foreground opacity-0 transition group-hover:opacity-100" />
            </button>
          ))
        )}
      </div>
      <p className="border-t border-border bg-background px-4 py-2 text-[10px] text-muted-foreground">Click anywhere to close</p>
    </div>
  );
}