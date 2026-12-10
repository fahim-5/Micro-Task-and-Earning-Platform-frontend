import { useState } from 'react';
import { Check, Loader2, X } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import StatusBadge from '@/components/dashboard/StatusBadge';
import { ago, coins } from '@/lib/format';

export default function ReviewRow({ submission, onDone }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState('');
  const [error, setError] = useState('');

  const review = async (action) => {
    setBusy(action);
    setError('');
    try {
      await base44.functions.invoke('reviewSubmission', { submission_id: submission.id, action });
      setOpen(false);
      await onDone?.();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Could not update the submission');
    } finally {
      setBusy('');
    }
  };

  return (
    <tr className="align-top transition hover:bg-secondary/40">
      <td className="px-4 py-3">
        <p className="font-medium">{submission.worker_name}</p>
        <p className="text-[11px] text-muted-foreground">{submission.worker_email}</p>
      </td>
      <td className="px-4 py-3">
        <p className="font-medium">{submission.task_title}</p>
        <p className="text-[11px] text-muted-foreground">{ago(submission.current_date)}</p>
      </td>
      <td className="px-4 py-3 font-semibold">{coins(submission.payable_amount)}</td>
      <td className="px-4 py-3">
        <div className="flex flex-wrap items-center gap-2">
          <Button size="sm" variant="outline" onClick={() => setOpen(true)}>View submission</Button>
          <Button size="sm" disabled={!!busy} onClick={() => review('approve')} className="bg-emerald-600 text-white hover:bg-emerald-700">
            {busy === 'approve' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Check className="h-3.5 w-3.5" />} Approve
          </Button>
          <Button size="sm" variant="outline" disabled={!!busy} onClick={() => review('reject')} className="border-red-200 text-red-600 hover:bg-red-50">
            {busy === 'reject' ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <X className="h-3.5 w-3.5" />} Reject
          </Button>
        </div>
      </td>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle>{submission.task_title}</DialogTitle>
            <DialogDescription>
              Submitted by {submission.worker_name} · {ago(submission.current_date)}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4">
            <div className="flex items-center justify-between rounded-xl bg-secondary/60 px-4 py-3">
              <span className="text-xs uppercase tracking-wide text-muted-foreground">Payable</span>
              <span className="text-sm font-bold">{coins(submission.payable_amount)} coins</span>
            </div>
            <div>
              <p className="text-[11px] uppercase tracking-wide text-muted-foreground">Proof</p>
              <p className="mt-1 whitespace-pre-line rounded-xl border border-border bg-white te-layer p-4 text-sm leading-relaxed">
                {submission.submission_details}
              </p>
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              Status <StatusBadge status={submission.status} />
            </div>
            {error && <p className="rounded-lg bg-destructive/10 p-3 text-xs text-destructive">{error}</p>}
          </div>

          <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button variant="outline" disabled={!!busy} onClick={() => review('reject')} className="border-red-200 text-red-600 hover:bg-red-50">
              {busy === 'reject' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Reject and reopen slot
            </Button>
            <Button disabled={!!busy} onClick={() => review('approve')} className="bg-emerald-600 text-white hover:bg-emerald-700">
              {busy === 'approve' && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Approve and pay
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </tr>
  );
}