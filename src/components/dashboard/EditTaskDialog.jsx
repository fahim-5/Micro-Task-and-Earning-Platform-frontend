import { useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function EditTaskDialog({ task, onClose, onSaved }) {
  const [form, setForm] = useState({
    title: task.title || '',
    detail: task.detail || '',
    submission_info: task.submission_info || '',
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const save = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      await base44.functions.invoke('updateTask', { task_id: task.id, ...form });
      await onSaved?.();
    } catch (err) {
      setError(err?.response?.data?.error || err.message || 'Could not update the task');
    } finally {
      setSaving(false);
    }
  };

  return (
    <Dialog open onOpenChange={(v) => !v && onClose()}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Update task</DialogTitle>
          <DialogDescription>Workers who already accepted will see the new wording. Reward and slots cannot be changed here.</DialogDescription>
        </DialogHeader>

        <form onSubmit={save} className="space-y-4">
          {error && <p className="rounded-lg bg-destructive/10 p-3 text-xs text-destructive">{error}</p>}
          <div className="space-y-1.5">
            <Label>Title</Label>
            <Input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} minLength={5} required />
          </div>
          <div className="space-y-1.5">
            <Label>Task detail</Label>
            <Textarea rows={5} value={form.detail} onChange={(e) => setForm({ ...form, detail: e.target.value })} minLength={10} required />
          </div>
          <div className="space-y-1.5">
            <Label>Submission info</Label>
            <Textarea rows={2} value={form.submission_info} onChange={(e) => setForm({ ...form, submission_info: e.target.value })} />
          </div>
          <div className="flex justify-end gap-2">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={saving} className="bg-ink text-white hover:bg-ink-soft">
              {saving && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Save changes
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}