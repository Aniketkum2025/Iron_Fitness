import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';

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

const STRENGTH = [
  { label: 'Too short', bar: 'w-1/12 bg-slate-600', text: 'text-slate-500' },
  { label: 'Weak', bar: 'w-1/4 bg-red-500', text: 'text-red-400' },
  { label: 'Fair', bar: 'w-2/4 bg-amber-500', text: 'text-amber-400' },
  { label: 'Good', bar: 'w-3/4 bg-[#E02D00]', text: 'text-[#E02D00]' },
  { label: 'Strong', bar: 'w-full bg-emerald-500', text: 'text-emerald-400' },
];

const RULES = [
  { id: 'length', label: 'At least 8 characters', test: (value) => value.length >= 8 },
  {
    id: 'case',
    label: 'Upper and lowercase letters',
    test: (value) => /[A-Z]/.test(value) && /[a-z]/.test(value),
  },
  { id: 'number', label: 'At least one number', test: (value) => /\d/.test(value) },
];

/* ------------------------------------------------------------------
   RESET PASSWORD PAGE
   The reset token arrives as ?token=… on the emailed link.
------------------------------------------------------------------ */
function ResetPassword() {
  const [searchParams] = useSearchParams();
  const token = searchParams.get('token');

  const [form, setForm] = useState({ password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | done

  const strength = useMemo(() => scorePassword(form.password), [form.password]);

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const next = {};

    if (!form.password) {
      next.password = 'Choose a new password.';
    } else if (form.password.length < 8) {
      next.password = 'Password must be at least 8 characters.';
    }

    if (!form.confirmPassword) {
      next.confirmPassword = 'Re-enter your new password.';
    } else if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords don’t match.';
    }

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    // UI-only for now — this calls authService.resetPassword(token) once the backend lands.
    setStatus('submitting');
    setTimeout(() => setStatus('done'), 900);
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black px-6 py-16 text-white">
      {/* Background */}
      <div className="absolute inset-0">
        <img
          src="/images/hero/login_form_banner.png"
          alt=""
          className="h-full w-full object-cover opacity-25"
        />
      </div>
      <div className="absolute inset-0 bg-black/85" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(224,45,0,0.22),_transparent_55%)]" />
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative z-10 w-full max-w-md">
        <Link to="/home" className="mb-8 flex justify-center">
          <img
            src="/images/logo/gym_logo.png"
            alt="Iron Fitness Logo"
            className="h-16 w-auto object-contain sm:h-20"
          />
        </Link>

        <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm sm:p-9">
          {status === 'done' ? (
            /* ---------------------- SUCCESS STATE ---------------------- */
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <Icon name="checkCircle" className="h-8 w-8" />
              </div>

              <h1 className="mt-6 text-2xl font-black uppercase sm:text-3xl">
                Password <span className="text-[#E02D00]">Updated</span>
              </h1>

              <p className="mt-3 leading-7 text-slate-400">
                Your password has been changed. Log in with your new password to get back to your
                dashboard.
              </p>

              <Button to="/login" size="lg" icon="arrowRight" fullWidth className="mt-7">
                Log In Now
              </Button>
            </div>
          ) : (
            /* ------------------------ RESET FORM ------------------------ */
            <>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00]">
                <Icon name="refresh" className="h-7 w-7" />
              </div>

              <h1 className="mt-6 text-3xl font-black uppercase">
                Set New <span className="text-[#E02D00]">Password</span>
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Choose a strong password you haven&apos;t used before.
              </p>

              {/* Missing token — the link was copied incorrectly or has expired */}
              {!token && (
                <ErrorMessage
                  tone="warning"
                  className="mt-6"
                  message="This reset link is missing its token. Request a fresh link to continue."
                />
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <div>
                  <Input
                    label="New Password"
                    name="password"
                    type="password"
                    icon="lock"
                    required
                    placeholder="At least 8 characters"
                    value={form.password}
                    onChange={updateField('password')}
                    error={errors.password}
                    autoComplete="new-password"
                  />

                  {form.password && !errors.password && (
                    <div className="mt-3">
                      <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                        <div
                          className={`h-full rounded-full transition-all duration-500 ${STRENGTH[strength].bar}`}
                        />
                      </div>
                      <p className={`mt-1.5 text-xs font-semibold ${STRENGTH[strength].text}`}>
                        {STRENGTH[strength].label} password
                      </p>
                    </div>
                  )}
                </div>

                <Input
                  label="Confirm New Password"
                  name="confirmPassword"
                  type="password"
                  icon="lock"
                  required
                  placeholder="Re-enter your new password"
                  value={form.confirmPassword}
                  onChange={updateField('confirmPassword')}
                  error={errors.confirmPassword}
                  autoComplete="new-password"
                />

                {/* Live requirement checklist */}
                <ul className="space-y-2 rounded-xl border border-white/10 bg-black/30 p-4">
                  {RULES.map((rule) => {
                    const passed = rule.test(form.password);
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
                          <Icon
                            name={passed ? 'check' : 'close'}
                            className="h-2.5 w-2.5"
                            strokeWidth={3}
                          />
                        </span>
                        {rule.label}
                      </li>
                    );
                  })}
                </ul>

                <Button
                  type="submit"
                  size="lg"
                  icon="arrowRight"
                  fullWidth
                  disabled={!token}
                  loading={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Updating…' : 'Update Password'}
                </Button>
              </form>
            </>
          )}
        </div>

        <Link
          to="/login"
          className="group mt-6 flex items-center justify-center gap-2 text-sm text-slate-500 transition hover:text-white"
        >
          <Icon
            name="arrowLeft"
            className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back to login
        </Link>
      </div>
    </main>
  );
}

export default ResetPassword;
