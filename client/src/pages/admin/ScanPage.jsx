import { useCallback, useState } from 'react';

import Icon from '../../components/common/Icon.jsx';
import Button from '../../components/common/Button.jsx';
import QrScanner from '../../components/qr/QrScanner.jsx';
import { adminAttendance } from '../../data/data.js';

// Rotate through mock members on each successful scan.
const SCAN_POOL = adminAttendance.slice(0, 4);

function ScanPage() {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState(null);
  const [log, setLog] = useState([]);
  const [scanIndex, setScanIndex] = useState(0);

  const handleScan = useCallback(() => {
    const member = SCAN_POOL[scanIndex % SCAN_POOL.length];
    const now = new Date();
    const time = `${now.getHours() % 12 || 12}:${String(now.getMinutes()).padStart(2, '0')} ${
      now.getHours() >= 12 ? 'PM' : 'AM'
    }`;

    setResult({ ...member, time });
    setLog((current) => [{ id: `${member.id}-${current.length}`, member: member.member, time }, ...current]);
    setScanIndex((current) => current + 1);
    setScanning(false);
  }, [scanIndex]);

  const toggle = () => {
    setScanning((current) => !current);
    setResult(null);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr]">
      {/* Scanner */}
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm lg:p-8">
        <div className="mb-6 text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E02D00]/50 bg-[#E02D00]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#E02D00]">
            <Icon name="scan" className="h-3.5 w-3.5" />
            Reception Check-in
          </span>
          <h3 className="mt-4 text-lg font-bold text-white">Scan Member QR</h3>
          <p className="mt-1 text-sm text-slate-400">
            Point the camera at a member&apos;s check-in QR to log their attendance.
          </p>
        </div>

        <QrScanner scanning={scanning} onScan={handleScan} onToggle={toggle} />
      </section>

      {/* Result + log */}
      <div className="space-y-6">
        {/* Latest result */}
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <h3 className="mb-4 font-bold text-white">Last Check-in</h3>

          {result ? (
            <div className="flex items-center gap-4 rounded-2xl border border-emerald-500/40 bg-emerald-500/10 p-5">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/20 text-emerald-400">
                <Icon name="checkCircle" className="h-8 w-8" />
              </div>
              <div className="min-w-0">
                <p className="text-lg font-black text-white">{result.member}</p>
                <p className="font-mono text-xs text-emerald-400">{result.memberId}</p>
                <p className="mt-1 text-sm text-slate-300">
                  {result.plan} · Checked in at {result.time}
                </p>
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center rounded-2xl border border-dashed border-white/15 px-6 py-10 text-center">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 text-slate-500">
                <Icon name="scan" className="h-7 w-7" />
              </div>
              <p className="mt-4 text-sm text-slate-400">No scan yet — start the scanner to check in a member.</p>
            </div>
          )}

          {!scanning && (
            <div className="mt-5">
              <Button icon="scan" iconPosition="left" fullWidth onClick={toggle}>
                {result ? 'Scan Next Member' : 'Start Scanner'}
              </Button>
            </div>
          )}
        </section>

        {/* Session log */}
        <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <div className="mb-4 flex items-center justify-between">
            <h3 className="font-bold text-white">This Session</h3>
            <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-semibold text-slate-300">
              {log.length} scanned
            </span>
          </div>

          {log.length > 0 ? (
            <ul className="space-y-2">
              {log.map((entry) => (
                <li key={entry.id} className="flex items-center gap-3 rounded-xl border border-white/10 bg-black/40 px-4 py-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400">
                    <Icon name="check" className="h-4 w-4" strokeWidth={2.5} />
                  </div>
                  <p className="flex-1 text-sm font-semibold text-white">{entry.member}</p>
                  <span className="text-xs text-slate-400">{entry.time}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="py-6 text-center text-sm text-slate-500">
              Checked-in members will appear here.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

export default ScanPage;
