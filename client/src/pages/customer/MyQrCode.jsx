import Icon from '../../components/common/Icon.jsx';
import Button from '../../components/common/Button.jsx';
import QrDisplay from '../../components/qr/QrDisplay.jsx';
import { memberProfile, memberSubscription, qrCheckinSteps } from '../../data/data.js';

function MyQrCode() {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_1.1fr]">
        {/* QR card */}
        <section className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-sm lg:p-8">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(224,45,0,0.18),_transparent_60%)]" />

          <div className="relative z-10">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#E02D00]/50 bg-[#E02D00]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#E02D00]">
              <Icon name="scan" className="h-3.5 w-3.5" />
              Gym Check-in
            </span>

            {/* The QR itself */}
            <div className="mx-auto mt-6 w-fit rounded-3xl border border-white/10 bg-white p-4 shadow-2xl">
              <QrDisplay value={memberProfile.memberId} size={224} />
            </div>

            <h2 className="mt-6 text-xl font-black text-white">{memberProfile.name}</h2>
            <p className="mt-1 font-mono text-sm text-[#E02D00]">{memberProfile.memberId}</p>

            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              {memberSubscription.status} · {memberSubscription.plan}
            </div>

            <div className="mt-6 flex justify-center gap-3">
              <Button icon="download" iconPosition="left" size="sm">
                Save
              </Button>
              <Button variant="ghost" icon="refresh" iconPosition="left" size="sm">
                Refresh
              </Button>
            </div>
          </div>
        </section>

        {/* How-to + info */}
        <div className="space-y-6">
          <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
            <h3 className="text-lg font-bold text-white">How Check-in Works</h3>
            <ol className="mt-5 space-y-5">
              {qrCheckinSteps.map((step, index) => (
                <li key={step.title} className="flex items-start gap-4">
                  <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
                    <Icon name={step.icon} className="h-5 w-5" />
                    <span className="absolute -right-1.5 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-[#E02D00] text-[10px] font-bold text-white">
                      {index + 1}
                    </span>
                  </span>
                  <div>
                    <p className="font-semibold text-white">{step.title}</p>
                    <p className="mt-0.5 text-sm leading-6 text-slate-400">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Security note */}
          <section className="flex items-start gap-4 rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#E02D00]/15 text-[#E02D00]">
              <Icon name="shield" className="h-5 w-5" />
            </div>
            <div>
              <h4 className="font-semibold text-white">Keep it private</h4>
              <p className="mt-1 text-sm leading-6 text-slate-400">
                This QR is unique to your membership. Don&apos;t share it — anyone who scans it will
                check in as you. Tap <span className="font-semibold text-[#E02D00]">Refresh</span> if
                you think it&apos;s been seen.
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

export default MyQrCode;
