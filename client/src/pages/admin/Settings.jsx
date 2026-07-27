import { useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import { gymSettings, settingsTabs, settingsToggles } from '../../data/data.js';

function Settings() {
  const [tab, setTab] = useState(settingsTabs[0]);
  const [form, setForm] = useState({
    name: gymSettings.name,
    tagline: gymSettings.tagline,
    email: gymSettings.email,
    phone: gymSettings.phone,
    address: gymSettings.address,
    openingHours: gymSettings.openingHours,
  });
  const [toggles, setToggles] = useState(settingsToggles);
  const [saved, setSaved] = useState(false);

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setSaved(false);
  };

  const flip = (id) =>
    setToggles((current) =>
      current.map((item) => (item.id === id ? { ...item, enabled: !item.enabled } : item))
    );

  const save = (event) => {
    event.preventDefault();
    setSaved(true);
  };

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-white/5 p-2 backdrop-blur-sm">
        {settingsTabs.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setTab(option)}
            aria-pressed={tab === option}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              tab === option ? 'bg-[#E02D00] text-white' : 'text-slate-400 hover:bg-white/5 hover:text-white'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      {saved && (
        <ErrorMessage tone="success" message="Settings saved." onDismiss={() => setSaved(false)} />
      )}

      {/* General */}
      {tab === 'General' && (
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
          <div className="flex items-center gap-4 border-b border-white/10 pb-6">
            <img src={gymSettings.logo} alt="Gym logo" className="h-16 w-auto object-contain" />
            <div>
              <h3 className="font-bold text-white">Brand & Contact</h3>
              <p className="text-sm text-slate-400">Shown across the public site and invoices.</p>
            </div>
          </div>

          <form onSubmit={save} className="mt-6 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <Input label="Gym Name" name="name" icon="dumbbell" value={form.name} onChange={updateField('name')} />
              <Input label="Currency" name="currency" icon="wallet" value={gymSettings.currency} onChange={() => {}} disabled />
            </div>
            <Input label="Tagline" name="tagline" icon="sparkles" value={form.tagline} onChange={updateField('tagline')} />
            <div className="grid gap-5 sm:grid-cols-2">
              <Input label="Email" name="email" type="email" icon="mail" value={form.email} onChange={updateField('email')} />
              <Input label="Phone" name="phone" type="tel" icon="phone" value={form.phone} onChange={updateField('phone')} />
            </div>
            <Input label="Address" name="address" icon="mapPin" value={form.address} onChange={updateField('address')} />
            <Input label="Opening Hours" name="openingHours" icon="clock" value={form.openingHours} onChange={updateField('openingHours')} />

            <div className="flex gap-3 pt-1">
              <Button type="submit" icon="check" iconPosition="left">
                Save Changes
              </Button>
              <Button type="button" variant="ghost">
                Reset
              </Button>
            </div>
          </form>
        </section>
      )}

      {/* Notifications */}
      {tab === 'Notifications' && (
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
          <h3 className="font-bold text-white">Notification Preferences</h3>
          <p className="mt-1 text-sm text-slate-400">Control the automated emails members and staff receive.</p>

          <ul className="mt-6 divide-y divide-white/10">
            {toggles.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-4 py-4">
                <div>
                  <p className="font-semibold text-white">{item.title}</p>
                  <p className="mt-0.5 text-sm text-slate-400">{item.text}</p>
                </div>
                <button
                  type="button"
                  onClick={() => flip(item.id)}
                  aria-pressed={item.enabled}
                  aria-label={item.title}
                  className={`relative h-6 w-11 shrink-0 rounded-full transition ${
                    item.enabled ? 'bg-[#E02D00]' : 'bg-white/15'
                  }`}
                >
                  <span
                    className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-all ${
                      item.enabled ? 'left-[22px]' : 'left-0.5'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Billing */}
      {tab === 'Billing' && (
        <section className="flex flex-col items-center rounded-2xl border border-white/10 bg-white/5 px-6 py-16 text-center backdrop-blur-sm">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00]">
            <Icon name="card" className="h-8 w-8" />
          </div>
          <h3 className="mt-6 text-lg font-bold text-white">Razorpay Connected</h3>
          <p className="mt-2 max-w-sm text-slate-400">
            Online payments are processed securely through Razorpay. Payout and gateway settings are
            managed from your Razorpay dashboard.
          </p>
          <Button variant="ghost" icon="externalLink" iconPosition="left" className="mt-6">
            Open Razorpay
          </Button>
        </section>
      )}

      {/* Security */}
      {tab === 'Security' && (
        <section className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
          <h3 className="font-bold text-white">Security</h3>
          <p className="mt-1 text-sm text-slate-400">Protect the admin account.</p>

          <div className="mt-6 space-y-3">
            {[
              { icon: 'key', title: 'Change admin password', desc: 'Last changed 2 months ago' },
              { icon: 'shield', title: 'Two-factor authentication', desc: 'Add an extra layer of security' },
              { icon: 'users', title: 'Manage staff access', desc: '3 staff accounts with admin rights' },
            ].map((row) => (
              <button
                key={row.title}
                type="button"
                className="flex w-full items-center gap-4 rounded-xl border border-white/10 bg-black/40 p-4 text-left transition hover:border-[#E02D00]/60"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                  <Icon name={row.icon} className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-white">{row.title}</p>
                  <p className="text-sm text-slate-400">{row.desc}</p>
                </div>
                <Icon name="chevronRight" className="h-4 w-4 text-slate-500" />
              </button>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

export default Settings;
