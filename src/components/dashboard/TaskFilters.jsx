import { Search, X } from 'lucide-react';
import { Input } from '@/components/ui/input';

const SORTS = [
  { value: '-created_date', label: 'Newest first' },
  { value: '-payable_amount', label: 'Highest reward' },
  { value: 'completion_date', label: 'Ending soon' },
];

const MIN_REWARDS = [
  { value: 0, label: 'Any reward' },
  { value: 10, label: '10+ coins' },
  { value: 25, label: '25+ coins' },
  { value: 50, label: '50+ coins' },
];

export default function TaskFilters({ search, onSearch, sort, onSort, minReward, onMinReward }) {
  const active = search.trim() !== '' || minReward > 0 || sort !== '-created_date';

  const clear = () => {
    onSearch('');
    onSort('-created_date');
    onMinReward(0);
  };

  return (
    <div className="te-rise mb-5 rounded-2xl border border-border bg-white te-layer p-3 sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={search}
            onChange={(e) => onSearch(e.target.value)}
            placeholder="Search tasks by title…"
            className="pl-9"
            aria-label="Search tasks"
          />
        </div>

        <div className="flex gap-2">
          <select
            value={sort}
            onChange={(e) => onSort(e.target.value)}
            aria-label="Sort tasks"
            className="h-10 flex-1 rounded-md border border-input bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-ring/30 sm:flex-none"
          >
            {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>

          <select
            value={minReward}
            onChange={(e) => onMinReward(Number(e.target.value))}
            aria-label="Minimum reward"
            className="h-10 flex-1 rounded-md border border-input bg-white px-3 text-sm outline-none focus:ring-2 focus:ring-ring/30 sm:flex-none"
          >
            {MIN_REWARDS.map((r) => <option key={r.value} value={r.value}>{r.label}</option>)}
          </select>

          {active && (
            <button
              type="button"
              onClick={clear}
              className="flex h-10 items-center gap-1 rounded-md border border-border px-3 text-xs font-medium text-muted-foreground transition hover:text-ink"
            >
              <X className="h-3.5 w-3.5" /> Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}