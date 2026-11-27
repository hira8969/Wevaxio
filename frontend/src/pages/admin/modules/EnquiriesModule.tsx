import React, { useEffect, useState } from 'react';
import { MessageSquarePlus, Search, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiErrorMessage } from '@/lib/api';
import type { EnquiryItem, EnquiryStatus } from '@/types/cms';

const STATUSES: EnquiryStatus[] = ['new', 'in_review', 'contacted', 'qualified', 'archived'];

export function EnquiriesModule() {
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>([]);
  const [selected, setSelected] = useState<EnquiryItem | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [search, setSearch] = useState('');
  const [noteInput, setNoteInput] = useState('');

  const load = async () => {
    const res = await api.get<{ data: EnquiryItem[] }>('/admin/enquiries', {
      params: { status: filterStatus, q: search || undefined },
    });
    setEnquiries(res.data.data);
    if (selected) {
      const updatedSelected = res.data.data.find((e) => e._id === selected._id) || null;
      setSelected(updatedSelected);
    }
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filterStatus]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void load();
  };

  const updateStatus = async (id: string, status: EnquiryStatus) => {
    try {
      const res = await api.patch<{ data: EnquiryItem }>(`/admin/enquiries/${id}`, { status });
      toast.success(`Status updated to ${status}`);
      setSelected(res.data.data);
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const addNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selected || !noteInput.trim()) return;
    try {
      const res = await api.patch<{ data: EnquiryItem }>(`/admin/enquiries/${selected._id}`, {
        note: noteInput.trim(),
      });
      setNoteInput('');
      setSelected(res.data.data);
      toast.success('Internal note added');
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const handleDelete = async (id: string) => {
    try {
      await api.delete(`/admin/enquiries/${id}`);
      if (selected?._id === id) setSelected(null);
      toast.success('Enquiry deleted');
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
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

        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-wvx-secondary/75 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, email, company..."
            className="w-full rounded-xl border border-wvx-border bg-wvx-surface pl-9 pr-3 py-2 text-xs text-wvx-text"
          />
        </form>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="lg:col-span-6 space-y-2.5">
          {enquiries.length === 0 ? (
            <div className="surface-panel rounded-2xl p-10 text-center text-sm text-wvx-secondary/75">
              No matching enquiries found.
            </div>
          ) : (
            enquiries.map((enq) => (
              <button
                key={enq._id}
                type="button"
                onClick={() => setSelected(enq)}
                className={`w-full text-left surface-panel rounded-2xl p-4 transition-colors ${
                  selected?._id === enq._id
                    ? 'border-wvx-accent/70 bg-wvx-canvas'
                    : 'hover:border-wvx-border'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-semibold text-wvx-text">{enq.name}</span>
                  <span className="rounded bg-wvx-canvas border border-wvx-border px-2 py-0.5 font-mono text-[10px] text-wvx-accent">
                    {enq.status}
                  </span>
                </div>
                <div className="text-xs text-wvx-secondary mt-1">
                  {enq.email} · {enq.serviceInterest}
                </div>
                <div className="text-xs text-wvx-secondary/75 mt-1.5 line-clamp-2">{enq.message}</div>
              </button>
            ))
          )}
        </div>

        <div className="lg:col-span-6">
          {!selected ? (
            <div className="surface-panel rounded-2xl p-10 text-center text-sm text-wvx-secondary/75">
              Select an enquiry to view full customer details, change status, or log internal notes.
            </div>
          ) : (
            <div className="surface-panel rounded-2xl p-6 space-y-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-display text-xl font-semibold text-wvx-text">
                    {selected.name}
                  </h3>
                  <div className="text-xs text-wvx-secondary mt-1">
                    {selected.email} {selected.phone ? `· ${selected.phone}` : ''}
                  </div>
                  {selected.company && (
                    <div className="text-xs text-wvx-accent mt-1">
                      Company: {selected.company}
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  aria-label="Delete enquiry"
                  onClick={() => handleDelete(selected._id)}
                  className="wvx-btn-secondary border-red-200 text-red-700 hover:bg-red-50 p-2"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 rounded-xl border border-wvx-border bg-wvx-canvas p-3.5 text-xs">
                <div>
                  <div className="text-wvx-secondary/75">Service Focus</div>
                  <div className="text-wvx-text mt-0.5">{selected.serviceInterest}</div>
                </div>
                <div>
                  <div className="text-wvx-secondary/75">Estimated Budget</div>
                  <div className="text-wvx-text mt-0.5">{selected.budgetRange}</div>
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-mono uppercase tracking-wider text-wvx-secondary/75">
                  Project Brief
                </div>
                <p className="text-sm text-wvx-secondary leading-relaxed whitespace-pre-wrap">
                  {selected.message}
                </p>
              </div>

              <div className="space-y-2 pt-3 border-t border-wvx-border">
                <label className="block text-xs font-medium text-wvx-secondary">Pipeline Status</label>
                <select
                  value={selected.status}
                  onChange={(e) => updateStatus(selected._id, e.target.value as EnquiryStatus)}
                  className="w-full rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
                >
                  {STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-3 pt-3 border-t border-wvx-border">
                <div className="text-xs font-mono uppercase tracking-wider text-wvx-secondary/75">
                  Internal Notes ({selected.internalNotes.length})
                </div>
                <div className="space-y-2 max-h-44 overflow-y-auto">
                  {selected.internalNotes.map((n, idx) => (
                    <div
                      key={idx}
                      className="rounded-xl border border-wvx-border bg-wvx-canvas p-3 text-xs space-y-1"
                    >
                      <div className="flex justify-between text-wvx-secondary/75">
                        <span>{n.authorName}</span>
                        <span>{new Date(n.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="text-wvx-secondary">{n.note}</div>
                    </div>
                  ))}
                </div>
                <form onSubmit={addNote} className="flex gap-2">
                  <input
                    type="text"
                    value={noteInput}
                    onChange={(e) => setNoteInput(e.target.value)}
                    placeholder="Add internal team note..."
                    className="flex-1 rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-xs text-wvx-text"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center gap-1.5 rounded-xl wvx-btn-primary px-3.5 py-2 text-xs font-semibold "
                  >
                    <MessageSquarePlus className="w-3.5 h-3.5" /> Add
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

