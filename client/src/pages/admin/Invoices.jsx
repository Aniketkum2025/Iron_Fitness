import { useMemo, useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import { adminInvoices } from '../../data/data.js';

const STATUS_STYLES = {
  Paid: 'border-emerald-500/40 bg-emerald-500/10 text-emerald-400',
  Unpaid: 'border-amber-500/40 bg-amber-500/10 text-amber-400',
};

function Invoices() {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const term = query.trim().toLowerCase();
    if (!term) return adminInvoices;
    return adminInvoices.filter(
      (invoice) =>
        invoice.member.toLowerCase().includes(term) ||
        invoice.invoiceNo.toLowerCase().includes(term)
    );
  }, [query]);

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-bold text-white">Invoices</h3>
          <p className="text-sm text-slate-400">{adminInvoices.length} generated invoices</p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative w-full sm:w-56">
            <Icon name="search" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search invoices…"
              aria-label="Search invoices"
              className="w-full rounded-full border border-white/10 bg-white/5 py-2.5 pl-11 pr-4 text-sm text-white placeholder-slate-500 outline-none transition focus:border-[#E02D00]"
            />
          </div>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold text-white transition hover:border-[#E02D00] hover:bg-[#E02D00]"
          >
            <Icon name="download" className="h-4 w-4" />
            <span className="hidden sm:inline">Export All</span>
          </button>
        </div>
      </section>

      {/* Table */}
      <section className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm lg:p-6">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[680px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-500">
                <th className="pb-3 pr-4">Invoice No.</th>
                <th className="pb-3 pr-4">Member</th>
                <th className="pb-3 pr-4">Date</th>
                <th className="pb-3 pr-4">Amount</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {filtered.map((invoice) => (
                <tr key={invoice.id} className="text-sm transition hover:bg-white/5">
                  <td className="py-3 pr-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-slate-300">
                      <Icon name="receipt" className="h-4 w-4 text-[#E02D00]" />
                      {invoice.invoiceNo}
                    </span>
                  </td>
                  <td className="py-3 pr-4 font-semibold text-white">{invoice.member}</td>
                  <td className="py-3 pr-4 text-slate-400">{invoice.date}</td>
                  <td className="py-3 pr-4 font-bold text-white">₹{invoice.amount.toLocaleString('en-IN')}</td>
                  <td className="py-3 pr-4">
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_STYLES[invoice.status]}`}>
                      {invoice.status}
                    </span>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center justify-end gap-1.5">
                      <button
                        type="button"
                        aria-label="Download invoice"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-[#E02D00] hover:bg-[#E02D00] hover:text-white"
                      >
                        <Icon name="download" className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        aria-label="Email invoice"
                        className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-[#E02D00] hover:bg-[#E02D00] hover:text-white"
                      >
                        <Icon name="mail" className="h-4 w-4" />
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

export default Invoices;
