import { useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import Modal from '../../components/common/Modal.jsx';
import { plans as seedPlans } from '../../data/data.js';

function ManagePlans() {
  const [plans, setPlans] = useState(() =>
    seedPlans.map((plan) => ({ ...plan, active: true }))
  );
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState({ name: '', monthly: '', durationDays: '' });

  const toggleActive = (id) =>
    setPlans((current) =>
      current.map((plan) => (plan.id === id ? { ...plan, active: !plan.active } : plan))
    );

  const openEdit = (plan) => {
    setEditing(plan);
    setForm({ name: plan.name, monthly: plan.monthly, durationDays: plan.durationDays });
  };

  const save = (event) => {
    event.preventDefault();
    setPlans((current) =>
      current.map((plan) =>
        plan.id === editing.id
          ? { ...plan, name: form.name, monthly: Number(form.monthly), durationDays: Number(form.durationDays) }
          : plan
      )
    );
    setEditing(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="font-bold text-white">Membership Plans</h3>
          <p className="text-sm text-slate-400">Edit pricing or toggle plan availability</p>
        </div>
        <Button icon="plus" iconPosition="left" size="sm">
          New Plan
        </Button>
      </section>

      {/* Plan cards */}
      <section className="grid gap-5 lg:grid-cols-3">
        {plans.map((plan) => (
          <article
            key={plan.id}
            className={`relative overflow-hidden rounded-2xl border bg-white/5 p-6 backdrop-blur-sm transition ${
              plan.popular ? 'border-[#E02D00]/50' : 'border-white/10'
            } ${plan.active ? '' : 'opacity-60'}`}
          >
            {plan.popular && (
              <span className="absolute right-0 top-4 rounded-l-full bg-[#E02D00] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                Popular
              </span>
            )}

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
              <Icon name={plan.icon} className="h-6 w-6" />
            </div>

            <h4 className="mt-4 text-xl font-bold text-white">{plan.name}</h4>
            <p className="mt-1 text-xs text-slate-400">{plan.tagline}</p>

            <div className="mt-4 flex items-baseline gap-1">
              <span className="text-3xl font-extrabold text-white">
                ₹{plan.monthly.toLocaleString('en-IN')}
              </span>
              <span className="text-xs text-slate-400">/ month</span>
            </div>

            <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-400">
              <span className="inline-flex items-center gap-1.5">
                <Icon name="calendar" className="h-3.5 w-3.5 text-[#E02D00]" />
                {plan.durationDays} days
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon name="check" className="h-3.5 w-3.5 text-[#E02D00]" />
                {plan.features.length} features
              </span>
            </div>

            {/* Controls */}
            <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-semibold text-slate-300">
                <button
                  type="button"
                  onClick={() => toggleActive(plan.id)}
                  aria-pressed={plan.active}
                  className={`relative h-6 w-11 rounded-full transition ${
                    plan.active ? 'bg-[#E02D00]' : 'bg-white/15'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                      plan.active ? 'left-[22px]' : 'left-0.5'
                    }`}
                  />
                </button>
                {plan.active ? 'Active' : 'Hidden'}
              </label>

              <button
                type="button"
                onClick={() => openEdit(plan)}
                className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2 text-xs font-semibold text-white transition hover:border-[#E02D00] hover:bg-[#E02D00]"
              >
                <Icon name="edit" className="h-3.5 w-3.5" />
                Edit
              </button>
            </div>
          </article>
        ))}
      </section>

      {/* Edit modal */}
      <Modal
        open={Boolean(editing)}
        onClose={() => setEditing(null)}
        title="Edit Plan"
        subtitle={editing?.name}
        icon="crown"
        footer={
          <>
            <Button variant="ghost" size="sm" onClick={() => setEditing(null)}>
              Cancel
            </Button>
            <Button size="sm" icon="check" iconPosition="left" onClick={save}>
              Save Changes
            </Button>
          </>
        }
      >
        <form onSubmit={save} className="space-y-4">
          <Input
            label="Plan Name"
            name="name"
            icon="crown"
            value={form.name}
            onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
          />
          <Input
            label="Monthly Price (₹)"
            name="monthly"
            type="number"
            icon="wallet"
            value={form.monthly}
            onChange={(event) => setForm((current) => ({ ...current, monthly: event.target.value }))}
          />
          <Input
            label="Duration (days)"
            name="durationDays"
            type="number"
            icon="calendar"
            value={form.durationDays}
            onChange={(event) => setForm((current) => ({ ...current, durationDays: event.target.value }))}
          />
        </form>
      </Modal>
    </div>
  );
}

export default ManagePlans;
