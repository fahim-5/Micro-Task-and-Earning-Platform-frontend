import { useEffect, useRef, useState } from 'react';
import { Bell, BellRing } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { useDashboard } from '@/components/dashboard/ProfileContext';
import NotificationPanel from '@/components/dashboard/NotificationPanel';

export default function NotificationBell() {
  const { profile, user } = useDashboard();
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([]);
  const [seen, setSeen] = useState(true);
  const boxRef = useRef(null);

  const load = async () => {
    const page = await base44.entities.Notification.filter(
      { to_user_id: user.id },
      { sort: '-time', limit: 30 }
    );
    setItems(page?.items || []);
  };

  useEffect(() => {
    if (!user?.id) return;
    load().catch(() => {});
  }, [user?.id]);

  useEffect(() => {
    if (!items.length) return;
    const lastSeen = localStorage.getItem('te_notif_seen');
    setSeen(items[0]?.time === lastSeen);
  }, [items]);

  useEffect(() => {
    if (!open) return;
    const onClick = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [open]);

  const toggle = () => {
    setOpen((v) => !v);
    if (!open && items[0]) {
      localStorage.setItem('te_notif_seen', items[0].time);
      setSeen(true);
    }
  };

  const unread = !seen && items.length > 0;

  return (
    <div className="relative" ref={boxRef}>
      <button
        onClick={toggle}
        className="relative rounded-xl p-2 text-ink/70 transition hover:bg-secondary hover:text-ink"
        aria-label={`Notifications for ${profile?.display_name || 'you'}`}
      >
        {unread ? <BellRing className="h-5 w-5" /> : <Bell className="h-5 w-5" />}
        {unread && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-destructive ring-2 ring-white" />}
      </button>
      {open && <NotificationPanel items={items} onClose={() => setOpen(false)} />}
    </div>
  );
}