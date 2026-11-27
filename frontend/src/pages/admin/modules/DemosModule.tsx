import React, { useEffect, useState } from 'react';
import { Calendar, Search, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiErrorMessage } from '@/lib/api';
import type { DemoRequestItem, DemoStatus } from '@/types/cms';

const STATUSES: DemoStatus[] = ['pending', 'scheduled', 'completed', 'cancelled'];

export function DemosModule() {
  const [demos, setDemos] = useState<DemoRequestItem[]>([]);
  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch] = useState('');

  const load = async () => {
    const res = await api.get<{ data: DemoRequestItem[] }>('/admin/demos', {
      params: { status: filterStatus, q: search || undefined },
    });
    setDemos(res.data.data);
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterStatus]);

  const updateStatus = async (id: string, status: DemoStatus) => {
    try {
      await api.patch(`/admin/demos/${id}`, { status });
      toast.success(`Demo request updated to ${status}`);
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/admin/demos/${id}`);
    toast.success('Demo request deleted');
    await load();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          {['all', ...STATUSES].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilterStatus(st)}
              className={`rounded-lg px-3 py-1.5 text-xs font-mono ${
                filterStatus === st
                  ? 'wvx-btn-primary'
                  : 'wvx-btn-secondary'
              }`}
            >
              {st}
            </button>
          ))}
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            void load();
          }}
          className="relative w-full md:w-72"
        >
          <Search className="w-4 h-4 text-wvx-secondary/75 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company, contact, product..."
            className="w-full rounded-xl border border-wvx-border bg-wvx-surface pl-9 pr-3 py-2 text-xs text-wvx-text"
          />
        </form>
      </div>

      <div className="space-y-3">
        {demos.length === 0 ? (
          <div className="surface-panel rounded-2xl p-10 text-center text-sm text-wvx-secondary">
            No demo requests logged yet.
          </div>
        ) : (
          demos.map((demo) => (
            <div
              key={demo._id}
              className="surface-panel rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                  <span className="text-wvx-accent">{demo.productInterest}</span>
                  <span className="text-wvx-secondary/75">·</span>
                  <span className="text-wvx-accent">{demo.deploymentPreference}</span>
                  {demo.preferredDate && (
                    <span className="inline-flex items-center gap-1 text-wvx-secondary">
                      <Calendar className="w-3 h-3" /> {demo.preferredDate}
                    </span>
                  )}
                </div>
                <div className="font-display text-lg font-semibold text-wvx-text">
                  {demo.fullName} — {demo.company}
                </div>
                <div className="text-xs text-wvx-secondary">
                  {demo.email} {demo.phone ? `· ${demo.phone}` : ''} · {demo.teamSize}
                </div>
                {demo.notes && <p className="text-xs text-wvx-secondary pt-1">{demo.notes}</p>}
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={demo.status}
                  onChange={(e) => updateStatus(demo._id, e.target.value as DemoStatus)}
                  className="rounded-lg border border-wvx-border bg-wvx-canvas px-3 py-1.5 text-xs text-wvx-text"
                >
                  {STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
                <button
                  type="button"
                  aria-label="Delete demo request"
                  onClick={() => handleDelete(demo._id)}
                  className="wvx-btn-secondary border-red-200 text-red-700 hover:bg-red-50 p-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

