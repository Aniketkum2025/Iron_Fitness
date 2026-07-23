import { useState } from 'react';
import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';

const PERKS = [
  'Track your membership and days remaining',
  'Download invoices and payment history',
  'Your personal QR code for gym check-in',
];

/* ------------------------------------------------------------------
   LOGIN PAGE
------------------------------------------------------------------ */
function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [remember, setRemember] = useState(true);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined, form: undefined }));
  };

  const validate = () => {
    const next = {};

    if (!form.email.trim()) {
      next.email = 'Enter your registered email.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'That email address doesn’t look right.';
    }

    if (!form.password) {
      next.password = 'Enter your password.';
    } else if (form.password.length < 6) {
      next.password = 'Password must be at least 6 characters.';
    }

    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // UI-only for now — this calls authService.login() once the backend lands.
    setStatus('submitting');
    setTimeout(() => setStatus('idle'), 900);
  };

  return (
    <main className="relative min-h-screen bg-black text-white lg:grid lg:grid-cols-2">
      {/* ========================= LEFT — BRAND ========================= */}
      <aside className="relative hidden overflow-hidden lg:block">
        <img
          src="/images/hero/login_form_banner.png"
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
              Member Login
            </span>

            <h2 className="mt-5 max-w-md text-4xl font-black uppercase leading-[1.1]">
              Your Progress Is <span className="text-[#E02D00]">Waiting</span>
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
        {/* Mobile background */}
        <div className="absolute inset-0 lg:hidden">
          <img
            src="/images/hero/login_form_banner.png"
            alt=""
            className="h-full w-full object-cover opacity-20"
          />
        </div>
        <div className="absolute inset-0 bg-black/80 lg:hidden" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(224,45,0,0.16),_transparent_55%)]" />

        <div className="relative z-10 w-full max-w-md">
          {/* Mobile logo */}
          <Link to="/home" className="mb-8 flex justify-center lg:hidden">
            <img
              src="/images/logo/gym_logo.png"
              alt="Iron Fitness Logo"
              className="h-16 w-auto object-contain"
            />
          </Link>

          <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm sm:p-9">
            <h1 className="text-3xl font-black uppercase">
              Welcome <span className="text-[#E02D00]">Back</span>
            </h1>
            <p className="mt-2 text-sm text-slate-400">
              Log in to manage your membership and check-ins.
            </p>

            {errors.form && <ErrorMessage className="mt-6" message={errors.form} />}

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <Input
                label="Email Address"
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
                label="Password"
                name="password"
                type="password"
                icon="lock"
                required
                placeholder="••••••••"
                value={form.password}
                onChange={updateField('password')}
                error={errors.password}
                autoComplete="current-password"
              />

              {/* Remember + forgot */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2.5 text-sm text-slate-400">
                  <span className="relative flex h-5 w-5 items-center justify-center">
                    <input
                      type="checkbox"
                      checked={remember}
                      onChange={(event) => setRemember(event.target.checked)}
                      className="peer h-5 w-5 cursor-pointer appearance-none rounded-md border border-white/15 bg-white/5 transition checked:border-[#E02D00] checked:bg-[#E02D00]"
                    />
                    <Icon
                      name="check"
                      strokeWidth={3}
                      className="pointer-events-none absolute h-3 w-3 text-white opacity-0 transition peer-checked:opacity-100"
                    />
                  </span>
                  Remember me
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm font-semibold text-[#E02D00] transition hover:text-[#ff4d21]"
                >
                  Forgot password?
                </Link>
              </div>

              <Button
                type="submit"
                size="lg"
                icon="arrowRight"
                fullWidth
                loading={status === 'submitting'}
              >
                {status === 'submitting' ? 'Signing in…' : 'Log In'}
              </Button>
            </form>

            {/* Divider */}
            <div className="my-7 flex items-center gap-4">
              <span className="h-px flex-1 bg-white/10" />
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                New here
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            <Button to="/register" variant="ghost" size="lg" icon="userPlus" fullWidth>
              Create An Account
            </Button>
          </div>

          {/* Back link */}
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

export default Login;
