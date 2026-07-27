import { useEffect, useRef, useState } from 'react';

import Icon from '../common/Icon.jsx';

/**
 * Reception QR scanner for member check-in.
 *
 * This is a *simulated* live scanner — a camera-style viewport with a scanning
 * animation that resolves to a member after a moment. Wire it to a real camera
 * decoder (e.g. html5-qrcode) when the hardware is in place; call `onScan(id)`
 * with the decoded member id.
 */
function QrScanner({ onScan, scanning, onToggle }) {
  const [progress, setProgress] = useState(0);
  const timer = useRef(null);

  useEffect(() => {
    if (!scanning) return undefined;

    // Animate the scan line and "detect" a member after ~1.8s.
    let raf;
    let start;
    const tick = (now) => {
      if (start === undefined) start = now;
      const pct = Math.min(((now - start) / 1800) * 100, 100);
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        onScan?.();
      }
    };
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      setProgress(0);
    };
  }, [scanning, onScan]);

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <div className="relative mx-auto aspect-square w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-black">
      {/* Faux camera backdrop */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(224,45,0,0.12),_transparent_70%)]" />
      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* Corner brackets */}
      <div className="absolute inset-8">
        <span className="absolute left-0 top-0 h-8 w-8 rounded-tl-xl border-l-2 border-t-2 border-[#E02D00]" />
        <span className="absolute right-0 top-0 h-8 w-8 rounded-tr-xl border-r-2 border-t-2 border-[#E02D00]" />
        <span className="absolute bottom-0 left-0 h-8 w-8 rounded-bl-xl border-b-2 border-l-2 border-[#E02D00]" />
        <span className="absolute bottom-0 right-0 h-8 w-8 rounded-br-xl border-b-2 border-r-2 border-[#E02D00]" />

        {/* Scan line */}
        {scanning && (
          <span
            className="absolute inset-x-0 h-0.5 bg-[#E02D00] shadow-[0_0_12px_2px_rgba(224,45,0,.7)] transition-all duration-100"
            style={{ top: `${progress}%` }}
          />
        )}
      </div>

      {/* Centre state */}
      <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center">
        <div
          className={`flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 text-[#E02D00] transition ${
            scanning ? 'animate-pulse bg-[#E02D00]/10' : 'bg-white/5'
          }`}
        >
          <Icon name="scan" className="h-8 w-8" />
        </div>
        <p className="px-6 text-sm text-slate-400">
          {scanning ? 'Scanning… hold the QR steady' : 'Camera ready — start to scan a member QR'}
        </p>

        <button
          type="button"
          onClick={onToggle}
          className={`inline-flex items-center gap-2 rounded-lg px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 ${
            scanning
              ? 'border border-white/20 hover:border-[#E02D00] hover:bg-[#E02D00]'
              : 'bg-[#E02D00] hover:bg-[#ff4d21]'
          }`}
        >
          <Icon name={scanning ? 'close' : 'play'} className="h-4 w-4" />
          {scanning ? 'Stop' : 'Start Scanner'}
        </button>
      </div>
    </div>
  );
}

export default QrScanner;
