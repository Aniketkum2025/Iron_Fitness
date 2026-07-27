import { useMemo, useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import StatCard from '../../components/cards/StatCard.jsx';
import { adminPayments, paymentStatusFilters } from '../../data/data.js';

const STATUS_STYLES = {
  Paid: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  Pending: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
  Refunded: 'border-slate-500/40 bg-slate-500/10 text-slate-400',
};

function Payments() {
  const [rows, setRows] = useState(adminPayments);
  const [status, setStatus] = useState('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    return rows.filter((row) => {
      const matchesStatus = status === 'All' || row.status === status;
      const matchesQuery =
        !term ||
        row.member.toLowerCase().includes(term) ||
        row.invoiceNo.toLowerCase().includes(term);
      return matchesStatus && matchesQuery;
    });
  }, [rows, status, query]);

  const totalCollected = rows
    .filter((row) => row.status === 'Paid')
    .reduce((sum, row) => sum + row.amount, 0);
  const pendingCount = rows.filter((row) => row.status === 'Pending').length;

  const refund = (id) =>
    setRows((current) =>
      current.map((row) => (row.id === id ? { ...row, status: 'Refunded' } : row))
    );

  return (
    <div className="space-y-6">
      {/* Summary */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard icon="wallet" value={`₹${totalCollected.toLocaleString('en-IN')}`} label="Collected" tone="success" />
        <StatCard icon="clock" value={pendingCount} label="Pending" tone="warning" />
        <StatCard icon="receipt" value={rows.length} label="Transactions" tone="info" />
      </section>

      {/* Toolbar */}
      <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {paymentStatusFilters.map((option) => (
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

        <div className="relative w-full lg:w-56">
          <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search member or invoice…"
            aria-label="Search payments"
            className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#E02D00]"
          />
        </div>
      </section>

      {/* Table */}
      <section className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm lg:p-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                <th className="pb-3 pr-4">Invoice</th>
                <th className="pb-3 pr-4">Member</th>
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Method</th>
                <th className="pb-3 pr-4">Amount</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filtered.map((row) => (
                <tr key={row.id} className="text-sm transition hover:bg-white/5">
                  <td className="py-3 pr-4 font-mono text-xs text-slate-400">{row.invoiceNo}</td>
                  <td className="py-3 pr-4 font-semibold text-white">{row.member}</td>
                  <td className="py-3 pr-4 text-slate-400">{row.date}</td>
                  <td className="py-3 pr-4 text-slate-300">{row.method}</td>
                  <td className="py-3 pr-4 font-bold text-white">₹{row.amount.toLocaleString('en-IN')}</td>
                  <td className="py-3 pr-4">
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[row.status]}`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3 text-right">
                    {row.status === 'Paid' ? (
                      <button
                        type="button"
                        onClick={() => refund(row.id)}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-xs font-semibold text-white transition hover:border-red-500 hover:text-red-400"
                      >
                        <Icon name="refresh" className="h-3.5 w-3.5" />
                        Refund
                      </button>
                    ) : (
                      <span className="text-xs text-slate-500">—</span>
                    )}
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

export default Payments;
