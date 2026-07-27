import { useMemo, useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import Button from '../../components/common/Button.jsx';
import { adminSubscriptions, subscriptionStatusFilters } from '../../data/data.js';

const STATUS_STYLES = {
  Active: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  Expiring: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
  Expired: 'border-slate-500/40 bg-slate-500/10 text-slate-400',
};

function Subscriptions() {
  const [rows, setRows] = useState(adminSubscriptions);
  const [status, setStatus] = useState('All');

  const filtered = useMemo(
    () => (status === 'All' ? rows : rows.filter((row) => row.status === status)),
    [rows, status]
  );

  const cancel = (id) =>
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, status: 'Expired' } : row))
    );

  const renew = (id) =>
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, status: 'Active' } : row))
    );

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2">
          {subscriptionStatusFilters.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setStatus(option)}
              aria-pressed={status === option}
              className={`rounded-full border px-4 py-1.5 text-sm font-semibold transition ${
                status === option
                  ? 'border-[#E02D00] bg-[#E02D00] text-white'
                  : 'border-white/10 bg-white/5 text-slate-300 hover:border-[#E02D00]/60 hover:text-white'
              }`}
            >
              {option}
            </button>
          ))}
        </div>
        <Button icon="plus" iconPosition="left" size="sm">
          Assign Plan
        </Button>
      </section>

      {/* Table */}
      <section className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm lg:p-6">
        <p className="mb-4 text-sm text-slate-400">
          Showing <span className="font-semibold text-white">{filtered.length}</span> subscriptions
        </p>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                <th className="pb-3 pr-4">Member</th>
                <th className="pb-3 pr-4">Plan</th>
                <th className="pb-3 pr-4">Period</th>
                <th className="pb-3 pr-4">Amount</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filtered.map((row) => (
                <tr key={row.id} className="text-sm transition hover:bg-white/5">
                  <td className="py-3 pr-4 font-semibold text-white">{row.member}</td>
                  <td className="py-3 pr-4">
                    <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-semibold text-slate-300">
                      {row.plan}
                    </span>
                  </td>
                  <td className="py-3 pr-4 text-slate-400">
                    {row.startDate} – {row.endDate}
                  </td>
                  <td className="py-3 pr-4 font-semibold text-white">
                    ₹{row.amount.toLocaleString('en-IN')}
                  </td>
                  <td className="py-3 pr-4">
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[row.status]}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={() => renew(row.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-[#E02D00] hover:bg-[#E02D00]"
                      >
                        <Icon name="refresh" className="h-3.5 w-3.5" />
                        Renew
                      </button>
                      <button
                        type="button"
                        onClick={() => cancel(row.id)}
                        aria-label="Cancel subscription"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-400 transition hover:border-red-500 hover:text-red-400"
                      >
                        <Icon name="close" className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default Subscriptions;
