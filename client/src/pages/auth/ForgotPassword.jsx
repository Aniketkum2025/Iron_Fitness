import { useState } from 'react';
import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';

const STEPS = [
  { icon: 'mail', title: 'Enter your email', text: 'Use the address on your membership.' },
  { icon: 'key', title: 'Check your inbox', text: 'We send a secure reset link, valid 30 minutes.' },
  { icon: 'refresh', title: 'Set a new password', text: 'Pick a new one and log straight back in.' },
];

/* ------------------------------------------------------------------
   FORGOT PASSWORD PAGE
------------------------------------------------------------------ */
function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState();
  const [status, setStatus] = useState('idle'); // idle | submitting | sent

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setError('Enter your registered email.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('That email address doesn’t look right.');
      return;
    }

    setError(undefined);

    // UI-only for now — this calls authService.forgotPassword() once the backend lands.
    setStatus('submitting');
    setTimeout(() => setStatus('sent'), 900);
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
          {status === 'sent' ? (
            /* -------------------- SENT CONFIRMATION -------------------- */
            <div className="text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-500/15 text-emerald-400">
                <Icon name="checkCircle" className="h-8 w-8" />
              </div>

              <h1 className="mt-6 text-2xl font-black uppercase sm:text-3xl">
                Check Your <span className="text-[#E02D00]">Inbox</span>
              </h1>

              <p className="mt-3 leading-7 text-slate-400">
                If an account exists for{' '}
                <span className="font-semibold text-white">{email}</span>, we&apos;ve sent a reset
                link. It expires in 30 minutes.
              </p>

              <div className="mt-7 space-y-3">
                <Button to="/login" size="lg" icon="arrowRight" fullWidth>
                  Back To Login
                </Button>

                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="w-full text-sm text-slate-500 transition hover:text-white"
                >
                  Didn&apos;t get it? Try another email
                </button>
              </div>
            </div>
          ) : (
            /* ------------------------ REQUEST FORM ------------------------ */
            <>
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E02D00]/15 text-[#E02D00]">
                <Icon name="key" className="h-7 w-7" />
              </div>

              <h1 className="mt-6 text-3xl font-black uppercase">
                Forgot <span className="text-[#E02D00]">Password?</span>
              </h1>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                Enter the email on your membership and we&apos;ll send you a link to set a new
                password.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
                <Input
                  label="Email Address"
                  name="email"
                  type="email"
                  icon="mail"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => {
                    setEmail(event.target.value);
                    setError(undefined);
                  }}
                  error={error}
                  autoComplete="email"
                />

                <Button
                  type="submit"
                  size="lg"
                  icon="arrowRight"
                  fullWidth
                  loading={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending link…' : 'Send Reset Link'}
                </Button>
              </form>

              {/* How it works */}
              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">
                  How it works
                </p>

                <ol className="mt-4 space-y-4">
                  {STEPS.map((step, index) => (
                    <li key={step.title} className="flex items-start gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#E02D00]/15 text-xs font-bold text-[#E02D00]">
                        {index + 1}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{step.title}</p>
                        <p className="mt-0.5 text-xs leading-5 text-slate-500">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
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

export default ForgotPassword;
