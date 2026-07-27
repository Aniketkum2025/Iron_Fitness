import { useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import { genderOptions, memberProfile, memberSubscription } from '../../data/data.js';

function Profile() {
  const [form, setForm] = useState({
    name: memberProfile.name,
    email: memberProfile.email,
    phone: memberProfile.phone,
    gender: memberProfile.gender,
    dob: memberProfile.dob,
    address: memberProfile.address,
    emergencyContact: memberProfile.emergencyContact,
  });
  const [status, setStatus] = useState('idle'); // idle | saving | saved

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setStatus('idle');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // UI-only for now — this calls userService.updateProfile() once the backend lands.
    setStatus('saving');
    setTimeout(() => setStatus('saved'), 800);
  };

  return (
    <div className="space-y-6">
      {/* Profile header */}
      <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(224,45,0,0.16),_transparent_55%)]" />

        <div className="relative z-10 flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
          {/* Avatar with upload */}
          <div className="relative shrink-0">
            <img
              src={memberProfile.avatar}
              alt={memberProfile.name}
              className="h-24 w-24 rounded-2xl border border-white/15 object-cover"
            />
            <button
              type="button"
              aria-label="Change photo"
              className="absolute -bottom-2 -right-2 flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-[#E02D00] text-white transition hover:bg-[#ff4d21]"
            >
              <Icon name="camera" className="h-4 w-4" />
            </button>
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-2xl font-black text-white">{memberProfile.name}</h2>
            <p className="mt-1 text-sm text-slate-400">{memberProfile.email}</p>

            <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E02D00]/50 bg-[#E02D00]/10 px-3 py-1 text-xs font-semibold text-[#E02D00]">
                <Icon name="crown" className="h-3.5 w-3.5" />
                {memberSubscription.plan} Member
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                <Icon name="idCard" className="h-3.5 w-3.5" />
                {memberProfile.memberId}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-300">
                <Icon name="calendar" className="h-3.5 w-3.5" />
                Joined {memberProfile.joinedOn}
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Edit form */}
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
        <h3 className="text-lg font-bold text-white">Personal Details</h3>
        <p className="mt-1 text-sm text-slate-400">Update your information and keep it current.</p>

        {status === 'saved' && (
          <ErrorMessage
            tone="success"
            className="mt-6"
            message="Your profile has been updated."
            onDismiss={() => setStatus('idle')}
          />
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Input label="Full Name" name="name" icon="user" value={form.name} onChange={updateField('name')} />
            <Input label="Email Address" name="email" type="email" icon="mail" value={form.email} onChange={updateField('email')} />
            <Input label="Phone" name="phone" type="tel" icon="phone" value={form.phone} onChange={updateField('phone')} />
            <Input label="Emergency Contact" name="emergencyContact" type="tel" icon="phone" value={form.emergencyContact} onChange={updateField('emergencyContact')} />

            {/* Gender select */}
            <div>
              <label htmlFor="gender" className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                Gender
              </label>
              <div className="relative">
                <Icon name="user" className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
                <select
                  id="gender"
                  value={form.gender}
                  onChange={updateField('gender')}
                  className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-10 text-sm text-white outline-none backdrop-blur-sm transition hover:border-white/20 focus:border-[#E02D00]"
                >
                  {genderOptions.map((option) => (
                    <option key={option} value={option} className="bg-black">
                      {option}
                    </option>
                  ))}
                </select>
                <Icon name="chevronDown" className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              </div>
            </div>

            <Input label="Date of Birth" name="dob" type="date" icon="calendar" value={form.dob} onChange={updateField('dob')} />
          </div>

          <Input label="Address" name="address" textarea rows={3} icon="mapPin" value={form.address} onChange={updateField('address')} />

          <div className="flex flex-wrap gap-3 pt-2">
            <Button type="submit" icon="check" iconPosition="left" loading={status === 'saving'}>
              {status === 'saving' ? 'Saving…' : 'Save Changes'}
            </Button>
            <Button type="button" variant="ghost">
              Cancel
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}

export default Profile;
