import React, { useEffect, useState } from 'react';
import { Plus, Search, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { api, getApiErrorMessage } from '@/lib/api';
import type { AccountStatus, CustomerItem, CustomerSegment } from '@/types/cms';

export function CustomersModule() {
  const [customers, setCustomers] = useState<CustomerItem[]>([]);
  const [search, setSearch] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    industry: 'Technology',
    segment: 'smb' as CustomerSegment,
    accountStatus: 'lead' as AccountStatus,
  });

  const load = async () => {
    const res = await api.get<{ data: CustomerItem[] }>('/admin/customers', {
      params: { q: search || undefined },
    });
    setCustomers(res.data.data);
  };

  useEffect(() => {
    void load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.post('/admin/customers', form);
      setForm({
        name: '',
        email: '',
        phone: '',
        company: '',
        industry: 'Technology',
        segment: 'smb',
        accountStatus: 'lead',
      });
      setShowForm(false);
      toast.success('Customer added');
      await load();
    } catch (err) {
      toast.error(getApiErrorMessage(err));
    }
  };

  const handleStatusChange = async (id: string, accountStatus: AccountStatus) => {
    await api.put(`/admin/customers/${id}`, { accountStatus });
    toast.success('Customer account updated');
    await load();
  };

  const handleDelete = async (id: string) => {
    await api.delete(`/admin/customers/${id}`);
    toast.success('Customer removed');
    await load();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void load();
          }}
          className="relative w-full sm:w-80"
        >
          <Search className="w-4 h-4 text-wvx-secondary/75 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search customers or companies..."
            className="w-full rounded-xl border border-wvx-border bg-wvx-surface pl-9 pr-3 py-2 text-xs text-wvx-text"
          />
        </form>

        <button
          type="button"
          onClick={() => setShowForm((v) => !v)}
          className="inline-flex items-center gap-2 rounded-xl wvx-btn-primary px-4 py-2 text-xs font-semibold "
        >
          <Plus className="w-4 h-4" /> Add Customer
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleCreate} className="surface-panel rounded-2xl p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              required
              placeholder="Customer Name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              required
              type="email"
              placeholder="Email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <input
              placeholder="Company"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input
              placeholder="Industry"
              value={form.industry}
              onChange={(e) => setForm({ ...form, industry: e.target.value })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            />
            <select
              value={form.segment}
              onChange={(e) => setForm({ ...form, segment: e.target.value as CustomerSegment })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            >
              <option value="startup">startup</option>
              <option value="smb">smb</option>
              <option value="enterprise">enterprise</option>
            </select>
            <select
              value={form.accountStatus}
              onChange={(e) => setForm({ ...form, accountStatus: e.target.value as AccountStatus })}
              className="rounded-xl border border-wvx-border bg-wvx-canvas px-3.5 py-2 text-sm text-wvx-text"
            >
              <option value="lead">lead</option>
              <option value="trial">trial</option>
              <option value="active">active</option>
              <option value="churned">churned</option>
            </select>
          </div>
          <button
            type="submit"
            className="rounded-xl wvx-btn-primary px-5 py-2 text-xs font-semibold "
          >
            Save Customer
          </button>
        </form>
      )}

      <div className="space-y-3">
        {customers.length === 0 ? (
          <div className="surface-panel rounded-2xl p-10 text-center text-sm text-wvx-secondary">
            No customer records found.
          </div>
        ) : (
          customers.map((c) => (
            <div
              key={c._id}
              className="surface-panel rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div>
                <div className="flex items-center gap-2 text-xs font-mono">
                  <span className="text-wvx-accent">{c.segment}</span>
                  <span className="text-wvx-secondary/75">·</span>
                  <span className="text-wvx-secondary">{c.industry}</span>
                </div>
                <div className="font-display text-lg font-semibold text-wvx-text mt-1">
                  {c.name} {c.company ? `(${c.company})` : ''}
                </div>
                <div className="text-xs text-wvx-secondary">
                  {c.email} {c.phone ? `· ${c.phone}` : ''}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={c.accountStatus}
                  onChange={(e) => handleStatusChange(c._id, e.target.value as AccountStatus)}
                  className="rounded-lg border border-wvx-border bg-wvx-canvas px-3 py-1.5 text-xs text-wvx-text"
                >
                  <option value="lead">lead</option>
                  <option value="trial">trial</option>
                  <option value="active">active</option>
                  <option value="churned">churned</option>
                </select>
                <button
                  type="button"
                  aria-label="Delete customer"
                  onClick={() => handleDelete(c._id)}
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

