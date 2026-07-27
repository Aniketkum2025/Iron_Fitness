import { useMemo, useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import { passwordRules, passwordSecurityTips, passwordStrengthLevels } from '../../data/data.js';

/* Password strength — 0 to 4, drives the meter below the field */
function scorePassword(password) {
  if (!password) return 0;

  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password)) score += 1;

  return score;
}

function ChangePassword() {
  const [form, setForm] = useState({ current: '', next: '', confirm: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | saving | saved

  const strength = useMemo(() => scorePassword(form.next), [form.next]);

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const next = {};
    if (!form.current) next.current = 'Enter your current password.';
    if (!form.next) {
      next.next = 'Choose a new password.';
    } else if (form.next.length < 8) {
      next.next = 'Password must be at least 8 characters.';
    } else if (form.next === form.current) {
      next.next = 'New password must be different from the current one.';
    }
    if (!form.confirm) {
      next.confirm = 'Re-enter your new password.';
    } else if (form.confirm !== form.next) {
      next.confirm = 'Passwords don’t match.';
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // UI-only for now — this calls authService.changePassword() once the backend lands.
    setStatus('saving');
    setTimeout(() => {
      setStatus('saved');
      setForm({ current: '', next: '', confirm: '' });
    }, 800);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
      {/* Form */}
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
            <Icon name="key" className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-white">Change Password</h3>
            <p className="text-sm text-slate-400">Choose a strong password you haven’t used before.</p>
          </div>
        </div>

        {status === 'saved' && (
          <ErrorMessage
            tone="success"
            className="mt-6"
            message="Your password has been updated."
            onDismiss={() => setStatus('idle')}
          />
        )}

        <form onSubmit={handleSubmit} className="mt-6 space-y-5">
          <Input
            label="Current Password"
            name="current"
            type="password"
            icon="lock"
            placeholder="Enter current password"
            value={form.current}
            onChange={updateField('current')}
            error={errors.current}
            autoComplete="current-password"
          />

          <div>
            <Input
              label="New Password"
              name="next"
              type="password"
              icon="lock"
              placeholder="At least 8 characters"
              value={form.next}
              onChange={updateField('next')}
              error={errors.next}
              autoComplete="new-password"
            />

            {form.next && !errors.next && (
              <div className="mt-3">
                <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className={`h-full rounded-full transition-all duration-500 ${passwordStrengthLevels[strength].bar}`}
                  />
                </div>
                <p className={`mt-1.5 text-xs font-semibold ${passwordStrengthLevels[strength].text}`}>
                  {passwordStrengthLevels[strength].label} password
                </p>
              </div>
            )}
          </div>

          <Input
            label="Confirm New Password"
            name="confirm"
            type="password"
            icon="lock"
            placeholder="Re-enter your new password"
            value={form.confirm}
            onChange={updateField('confirm')}
            error={errors.confirm}
            autoComplete="new-password"
          />

          {/* Requirement checklist */}
          <ul className="space-y-2 rounded-xl border border-white/10 bg-black/30 p-4">
            {passwordRules.map((rule) => {
              const passed = rule.test(form.next);
              return (
                <li
                  key={rule.id}
                  className={`flex items-center gap-2.5 text-xs transition-colors ${
                    passed ? 'text-emerald-400' : 'text-slate-500'
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-full transition-colors ${
                      passed ? 'bg-emerald-500/20' : 'bg-white/5'
                    }`}
                  >
                    <Icon name={passed ? 'check' : 'close'} className="h-2.5 w-2.5" strokeWidth={3} />
                  </span>
                  {rule.label}
                </li>
              );
            })}
          </ul>

          <div className="flex flex-wrap gap-3 pt-1">
            <Button type="submit" icon="check" iconPosition="left" loading={status === 'saving'}>
              {status === 'saving' ? 'Updating…' : 'Update Password'}
            </Button>
            <Button type="button" variant="ghost">
              Cancel
            </Button>
          </div>
        </form>
      </section>

      {/* Security tips */}
      <section className="h-fit rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
          <Icon name="shield" className="h-6 w-6" />
        </div>
        <h3 className="mt-5 text-lg font-bold text-white">Keep Your Account Safe</h3>

        <ul className="mt-5 space-y-4">
          {passwordSecurityTips.map((tip) => (
            <li key={tip} className="flex items-start gap-3 text-sm text-slate-400">
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E02D00]/20 text-[#E02D00]">
                <Icon name="check" className="h-3 w-3" strokeWidth={2.5} />
              </span>
              {tip}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default ChangePassword;
