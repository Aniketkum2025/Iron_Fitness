import { useState } from 'react';
import { Link } from 'react-router-dom';

import Icon from '../../components/common/Icon.jsx';
import Input from '../../components/common/Input.jsx';
import Button from '../../components/common/Button.jsx';
import ErrorMessage from '../../components/common/ErrorMessage.jsx';
import ContactsCard from '../../components/cards/ContactsCard.jsx';
import { Contacts } from '../../data/data.js';

const SUBJECTS = [
  'Membership enquiry',
  'Personal training',
  'Group classes',
  'Corporate plans',
  'Something else',
];

const EMPTY_FORM = { name: '', email: '', phone: '', subject: SUBJECTS[0], message: '' };

/* ------------------------------------------------------------------
   CONTACT PAGE
------------------------------------------------------------------ */
function Contact() {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | sent

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const validate = () => {
    const next = {};

    if (!form.name.trim()) next.name = 'Please tell us your name.';
    if (!form.email.trim()) {
      next.email = 'An email address is required.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = 'That email address doesn’t look right.';
    }
    if (form.phone && !/^[0-9+\s-]{10,15}$/.test(form.phone)) {
      next.phone = 'Enter a valid phone number.';
    }
    if (!form.message.trim()) {
      next.message = 'Let us know how we can help.';
    } else if (form.message.trim().length < 15) {
      next.message = 'Please add a little more detail (15 characters minimum).';
    }

    return next;
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    // UI-only for now — this posts to /api/contact once the backend lands.
    setStatus('submitting');
    setTimeout(() => {
      setStatus('sent');
      setForm(EMPTY_FORM);
    }, 900);
  };

  return (
    <>
      {/* ============================ PAGE HERO ============================ */}
      <section className="relative overflow-hidden text-white">
        <div className="absolute inset-0">
          <img
            src="/images/gallery/personal-training.jpg"
            className="h-full w-full object-cover"
            alt=""
          />
        </div>
        <div className="absolute inset-0 bg-black/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/75 to-[#5c1806]/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_rgba(224,45,0,0.22),_transparent_45%)]" />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 pb-20 pt-36 lg:px-8 lg:pb-24 lg:pt-44">
          <nav className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
            <Link to="/home" className="transition hover:text-white">
              Home
            </Link>
            <Icon name="chevronRight" className="h-3 w-3" />
            <span className="text-[#E02D00]">Contact</span>
          </nav>

          <span className="mt-6 inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
            Let&apos;s Connect
          </span>

          <h1 className="mt-5 max-w-4xl text-4xl font-black uppercase leading-[1.05] sm:text-5xl lg:text-6xl">
            We&apos;re Here <span className="text-[#E02D00]">For You</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            Questions about membership, training plans or your first visit? Reach the Iron Fitness
            team directly — no ticket queues, no hold music.
          </p>

          <div className="mt-8 inline-flex items-center gap-2 text-xs uppercase tracking-widest text-slate-400">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#E02D00] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#E02D00]" />
            </span>
            Front desk is open now
          </div>
        </div>
      </section>

      {/* ======================= FORM + CONTACT INFO ====================== */}
      <section className="bg-black py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
            {/* ------------------------- FORM ------------------------- */}
            <div className="rounded-3xl border border-white/10 bg-white/5 p-7 backdrop-blur-sm lg:p-9">
              <h2 className="text-2xl font-bold text-white">Send Us A Message</h2>
              <p className="mt-2 text-sm text-slate-400">
                Fill this in and we&apos;ll get back to you within one working day.
              </p>

              {status === 'sent' && (
                <ErrorMessage
                  tone="success"
                  className="mt-6"
                  onDismiss={() => setStatus('idle')}
                  message="Thanks — your message is with our team. We'll reply within one working day."
                />
              )}

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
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
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <Input
                    label="Phone"
                    name="phone"
                    type="tel"
                    icon="phone"
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={updateField('phone')}
                    error={errors.phone}
                    hint="Optional — for a faster callback"
                    autoComplete="tel"
                  />

                  {/* Subject select */}
                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-400"
                    >
                      Subject
                    </label>
                    <div className="relative">
                      <Icon
                        name="message"
                        className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                      />
                      <select
                        id="subject"
                        name="subject"
                        value={form.subject}
                        onChange={updateField('subject')}
                        className="w-full appearance-none rounded-xl border border-white/10 bg-white/5 py-3 pl-11 pr-10 text-sm text-white outline-none backdrop-blur-sm transition-all duration-300 hover:border-white/20 focus:border-[#E02D00]"
                      >
                        {SUBJECTS.map((subject) => (
                          <option key={subject} value={subject} className="bg-black text-white">
                            {subject}
                          </option>
                        ))}
                      </select>
                      <Icon
                        name="chevronDown"
                        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
                      />
                    </div>
                  </div>
                </div>

                <Input
                  label="Message"
                  name="message"
                  textarea
                  rows={5}
                  required
                  icon="message"
                  placeholder="Tell us what you're looking for…"
                  value={form.message}
                  onChange={updateField('message')}
                  error={errors.message}
                />

                <Button
                  type="submit"
                  size="lg"
                  icon="arrowRight"
                  fullWidth
                  loading={status === 'submitting'}
                >
                  {status === 'submitting' ? 'Sending…' : 'Send Message'}
                </Button>

                <p className="text-center text-xs text-slate-500">
                  By sending this you agree to be contacted about your enquiry.
                </p>
              </form>
            </div>

            {/* --------------------- CONTACT DETAILS -------------------- */}
            <div className="space-y-6">
              {/* Reused ContactsCard grid */}
              <div className="grid grid-cols-2 gap-3">
                {Contacts.map((contact) => (
                  <ContactsCard
                    key={contact.id}
                    icon={contact.icon}
                    title={contact.title}
                    lines={contact.lines}
                    breakWords={contact.breakWords}
                  />
                ))}
              </div>

              {/* Quick actions */}
              <div className="grid gap-3 sm:grid-cols-2">
                <Button href="tel:+919876543210" variant="primary" icon="phone" iconPosition="left">
                  Call Us
                </Button>
                <Button
                  href="mailto:info@ironfitness.com"
                  variant="ghost"
                  icon="mail"
                  iconPosition="left"
                >
                  Email Us
                </Button>
              </div>

              {/* Map */}
              <div className="overflow-hidden rounded-3xl border border-white/10 bg-white/5 backdrop-blur-sm">
                <iframe
                  title="Iron Fitness location map"
                  src="https://www.google.com/maps?q=Sector%2062%20Noida%20Uttar%20Pradesh&output=embed"
                  className="h-[280px] w-full grayscale transition duration-500 hover:grayscale-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />

                <div className="flex items-center gap-3 border-t border-white/10 p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                    <Icon name="mapPin" className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white">Iron Fitness — Sector 62</h3>
                    <p className="text-sm text-slate-400">Noida, Uttar Pradesh 201309</p>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
                <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-white">
                  Follow Us
                </h3>
                <div className="mt-4 flex items-center gap-3">
                  {['facebook', 'instagram', 'youtube', 'whatsapp'].map((social) => (
                    <a
                      key={social}
                      href="#"
                      aria-label={social}
                      className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:-translate-y-0.5 hover:border-[#E02D00] hover:bg-[#E02D00] hover:text-white"
                    >
                      <Icon name={social} className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============================== HOURS ============================= */}
      <section className="border-t border-white/10 bg-black py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full border border-[#E02D00] px-4 py-2 text-xs font-semibold uppercase tracking-[3px] text-[#E02D00]">
              Opening Hours
            </span>
            <h2 className="mt-4 text-3xl font-bold text-white sm:text-4xl">
              When You Can <span className="text-[#E02D00]">Train</span>
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { icon: 'clock', title: 'Monday – Friday', text: '5:00 AM – 11:00 PM' },
              { icon: 'clock', title: 'Saturday', text: '5:00 AM – 11:00 PM' },
              { icon: 'clock', title: 'Sunday', text: '6:00 AM – 10:00 PM' },
            ].map((slot) => (
              <div
                key={slot.title}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-500 hover:-translate-y-1 hover:border-[#E02D00]/60"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                  <Icon name={slot.icon} className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="font-bold text-white">{slot.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{slot.text}</p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-center text-sm text-slate-500">
            Elite members get 24×7 access with their QR check-in card.
          </p>
        </div>
      </section>
    </>
  );
}

export default Contact;
