import { useMemo, useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import StatCard from '../../components/cards/StatCard.jsx';
import { memberPayments } from '../../data/data.js';

const METHOD_ICONS = {
  UPI: 'phone',
  'Credit Card': 'card',
  'Debit Card': 'card',
  Cash: 'wallet',
};

function MyPayments() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return memberPayments;
    return memberPayments.filter(
      (payment) =>
        payment.plan.toLowerCase().includes(term) ||
        payment.invoiceNo.toLowerCase().includes(term) ||
        payment.method.toLowerCase().includes(term)
    );
  }, [query]);

  const totalPaid = memberPayments.reduce((sum, payment) => sum + payment.amount, 0);

  return (
    <div className="space-y-6">
      {/* Summary */}
      <section className="grid grid-cols-2 gap-4 lg:grid-cols-3">
        <StatCard icon="wallet" value={`₹${totalPaid.toLocaleString('en-IN')}`} label="Total Paid" tone="primary" />
        <StatCard icon="receipt" value={memberPayments.length} label="Transactions" tone="info" />
        <StatCard icon="check" value="All clear" label="Payment Status" tone="success" />
      </section>

      {/* Payments table */}
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
        <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">Payment History</h3>
            <p className="mt-1 text-sm text-slate-400">All your transactions and invoices.</p>
          </div>

          <div className="relative w-full sm:w-64">
            <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search invoice or plan…"
              aria-label="Search payments"
              className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#E02D00]"
            />
          </div>
        </div>

        {filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                  <th className="pb-3 pr-4">Invoice</th>
                  <th className="pb-3 pr-4">Date</th>
                  <th className="pb-3 pr-4">Plan</th>
                  <th className="pb-3 pr-4">Method</th>
                  <th className="pb-3 pr-4">Amount</th>
                  <th className="pb-3 pr-4">Status</th>
                  <th className="pb-3 text-right">Invoice</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10">
                {filtered.map((payment) => (
                  <tr key={payment.id} className="text-sm transition hover:bg-white/5">
                    <td className="py-4 pr-4 font-mono text-xs text-slate-400">{payment.invoiceNo}</td>
                    <td className="py-4 pr-4 text-slate-300">{payment.date}</td>
                    <td className="py-4 pr-4 font-semibold text-white">{payment.plan}</td>
                    <td className="py-4 pr-4">
                      <span className="inline-flex items-center gap-2 text-slate-300">
                        <Icon name={METHOD_ICONS[payment.method] ?? 'card'} className="h-4 w-4 text-[#E02D00]" />
                        {payment.method}
                      </span>
                    </td>
                    <td className="py-4 pr-4 font-bold text-white">
                      ₹{payment.amount.toLocaleString('en-IN')}
                    </td>
                    <td className="py-4 pr-4">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                        <Icon name="check" className="h-3 w-3" strokeWidth={3} />
                        {payment.status}
                      </span>
                    </td>
                    <td className="py-4 text-right">
                      <button
                        type="button"
                        aria-label={`Download invoice ${payment.invoiceNo}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-[#E02D00] hover:bg-[#E02D00] hover:text-white"
                      >
                        <Icon name="download" className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center px-6 py-14 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00]">
              <Icon name="search" className="h-7 w-7" />
            </div>
            <h4 className="mt-5 font-bold text-white">No payments found</h4>
            <p className="mt-1 text-sm text-slate-400">Try a different invoice number or plan name.</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default MyPayments;
