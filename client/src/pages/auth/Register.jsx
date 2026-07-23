import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import { plans } from '../../data/data.js';

const PERKS = [
  'Free fitness assessment on your first visit',
  'No joining fee and no lock-in contract',
  'Cancel or upgrade your plan any time',
];

const EMPTY_FORM = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
  planId: 2,
};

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

/* ------------------------------------------------------------------
   REGISTER PAGE
------------------------------------------------------------------ */
function Register() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | done

  const strength = useMemo(() => scorePassword(form.password), [form.password]);

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};

    if (!form.name.trim()) {
      next.name = 'Enter your full name.';
    } else if (form.name.trim().length < 3) {
      next.name = 'Name must be at least 3 characters.';
    }

    if (!form.email.trim()) {
      next.email = 'An email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'That email address doesn’t look right.';
    }

    if (!form.phone.trim()) {
      next.phone = 'A phone number is required for check-in alerts.';
    } else if (!/^[0-9+\s-]{10,15}$/.test(form.phone)) {
      next.phone = 'Enter a valid phone number.';
    }

    if (!form.password) {
      next.password = 'Choose a password.';
    } else if (form.password.length < 8) {
      next.password = 'Password must be at least 8 characters.';
    }

    if (!form.confirmPassword) {
      next.confirmPassword = 'Re-enter your password.';
    } else if (form.confirmPassword !== form.password) {
      next.confirmPassword = 'Passwords don’t match.';
    }

    if (!agreed) next.terms = 'Please accept the terms to continue.';

    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // UI-only for now — this calls authService.register() once the backend lands.
    setStatus('submitting');
    setTimeout(() => setStatus('done'), 900);
  };

  return (
    <main className="relative min-h-screen bg-black text-white lg:grid lg:grid-cols-2">
      {/* ========================= LEFT — BRAND ========================= */}
      <aside className="relative hidden overflow-hidden lg:block">
        <img
          src="/images/hero/register_form_banner.png"
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/70" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,_rgba(224,45,0,0.28),_transparent_55%)]" />

        <div className="relative z-10 flex h-full flex-col justify-between p-12">
          <Link to="/home" className="inline-flex w-fit items-center">
            <img
              src="/images/logo/gym_logo.png"
              alt="Iron Fitness Logo"
              className="h-20 w-auto object-contain"
            />
          </Link>

          <div>
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              Join Iron Fitness
            </span>

            <h2 className="mt-5 max-w-md text-4xl font-black uppercase leading-[1.1]">
              Start Where <span className="text-[#E02D00]">You Are</span>
            </h2>

            <ul className="mt-8 space-y-4">
              {PERKS.map((perk) => (
                <li key={perk} className="flex items-start gap-3 text-slate-300">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#E02D00]/20 text-[#E02D00]">
                    <Icon name="check" className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  {perk}
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs uppercase tracking-[0.18em] text-slate-500">
            © {new Date().getFullYear()} Iron Fitness · Noida
          </p>
        </div>
      </aside>

      {/* ========================= RIGHT — FORM ========================= */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6 py-16 lg:py-12">
        <div className="absolute inset-0 lg:hidden">
          <img
            src="/images/hero/register_form_banner.png"
            alt=""
            className="h-full w-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black/80 lg:hidden" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(224,45,0,0.16),_transparent_55%)]" />

        <div className="relative z-10 w-full max-w-lg">
          <Link to="/home" className="mb-8 flex justify-center lg:hidden">
            <img
              src="/images/logo/gym_logo.png"
              alt="Iron Fitness Logo"
              className="h-16 w-auto object-contain"
            />
          </Link>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm sm:p-9">
            <h1 className="text-3xl font-black uppercase">
              Create <span className="text-[#E02D00]">Account</span>
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Two minutes to set up. Your first session is free.
            </p>

            {status === 'done' && (
              <ErrorMessage
                tone="success"
                className="mt-6"
                message="Account created. Check your email to verify the address, then log in."
              />
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <Input
                label="Full Name"
                name="name"
                icon="user"
                required
                placeholder="Rahul Kumar"
                value={form.name}
                onChange={updateField('name')}
                error={errors.name}
                autoComplete="name"
              />

              <div className="grid gap-5 sm:grid-cols-2">
                <Input
                  label="Email"
                  name="email"
                  type="email"
                  icon="mail"
                  required
                  placeholder="you@example.com"
                  value={form.email}
                  onChange={updateField('email')}
                  error={errors.email}
                  autoComplete="email"
                />

                <Input
                  label="Phone"
                  name="phone"
                  type="tel"
                  icon="phone"
                  required
                  placeholder="+91 98765 43210"
                  value={form.phone}
                  onChange={updateField('phone')}
                  error={errors.phone}
                  autoComplete="tel"
                />
              </div>

              {/* Plan picker */}
              <div>
                <p className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400">
                  Choose A Plan
                </p>
                <div className="grid gap-3 sm:grid-cols-3">
                  {plans.map((plan) => {
                    const isActive = form.planId === plan.id;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        onClick={() => setForm((current) => ({ ...current, planId: plan.id }))}
                        aria-pressed={isActive}
                        className={`rounded-xl border p-3 text-left transition-all duration-300 ${
                          isActive
                            ? 'border-[#E02D00] bg-[#E02D00]/10'
                            : 'border-white/10 bg-white/5 hover:border-white/25'
                        }`}
                      >
                        <span className="flex items-center justify-between">
                          <span className="text-sm font-bold text-white">{plan.name}</span>
                          {isActive && (
                            <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[#E02D00] text-white">
                              <Icon name="check" className="h-2.5 w-2.5" strokeWidth={3} />
                            </span>
                          )}
                        </span>
                        <span className="mt-1 block text-xs text-slate-400">
                          ₹{plan.monthly.toLocaleString('en-IN')}/mo
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Password + strength meter */}
              <div>
                <Input
                  label="Password"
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
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                icon="lock"
                required
                placeholder="Re-enter your password"
                value={form.confirmPassword}
                onChange={updateField('confirmPassword')}
                error={errors.confirmPassword}
                autoComplete="new-password"
              />

              {/* Terms */}
              <div>
                <label className="inline-flex cursor-pointer items-start gap-2.5 text-sm text-slate-400">
                  <span className="relative mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center">
                    <input
                      type="checkbox"
                      checked={agreed}
                      onChange={(event) => {
                        setAgreed(event.target.checked);
                        setErrors((current) => ({ ...current, terms: undefined }));
                      }}
                      className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-white/15 bg-white/5 transition checked:border-[#E02D00] checked:bg-[#E02D00]"
                    />
                    <Icon
                      name="check"
                      strokeWidth={3}
                      className="pointer-events-none absolute h-3 w-3 text-white opacity-0 transition peer-checked:opacity-100"
                    />
                  </span>
                  <span>
                    I agree to the{' '}
                    <span className="font-semibold text-[#E02D00]">Terms of Service</span> and{' '}
                    <span className="font-semibold text-[#E02D00]">Privacy Policy</span>.
                  </span>
                </label>

                {errors.terms && (
                  <p className="mt-2 flex items-center gap-1.5 text-xs text-red-400">
                    <Icon name="alert" className="h-3.5 w-3.5" />
                    {errors.terms}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                size="lg"
                icon="arrowRight"
                fullWidth
                loading={status === 'submitting'}
              >
                {status === 'submitting' ? 'Creating account…' : 'Create Account'}
              </Button>
            </form>

            <div className="my-7 flex items-center gap-4">
              <span className="h-px flex-1 bg-white/10" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                Already a member
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <Button to="/login" variant="ghost" size="lg" icon="lock" fullWidth>
              Log In Instead
            </Button>
          </div>

          <Link
            to="/home"
            className="group mt-6 flex items-center justify-center gap-2 text-sm text-slate-500 transition hover:text-white"
          >
            <Icon
              name="arrowLeft"
              className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1"
            />
            Back to website
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Register;
