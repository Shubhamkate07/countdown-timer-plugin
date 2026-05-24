import { Fragment, useState, useEffect, useRef } from 'react';
import { useCountdown } from '../hooks/useContdown';
import { getTheme } from '../themes/themes';
import './CountdownTimer.css';

/**
 * CountdownTimer — Fully responsive React countdown component
 *
 * Props:
 *   targetDate       {string|Date}  — ISO string or Date object for the target moment
 *   eventName        {string}       — Display name shown above the digits
 *   theme            {string}       — 'dark' | 'light' | 'neon' | 'ember'
 *   accentColor      {string}       — CSS color, overrides theme accent
 *   expiredMessage   {string}       — Text shown when countdown reaches zero
 *   showProgress     {boolean}      — Show progress bar (default true)
 *   startDate        {string|Date}  — Reference start for progress bar (default: mount time)
 *   className        {string}       — Extra class names on the root element
 *   onExpire         {function}     — Callback fired when countdown expires
 */
const CountdownTimer = ({
  targetDate,
  eventName = 'Upcoming Event',
  theme = 'dark',
  accentColor,
  expiredMessage = "🎉 The moment has arrived!",
  showProgress = true,
  startDate,
  className = '',
  onExpire,
}) => {
  const { days, hours, minutes, seconds, isExpired, progress } = useCountdown({
    targetDate,
    startDate,
    onExpire,
  });

  const themeVars = getTheme(theme, accentColor);
  const words = eventName.trim().split(' ');
  const lastWord = words.pop();

  const units = [
    { label: 'Days',    value: days },
    { label: 'Hours',   value: hours },
    { label: 'Minutes', value: minutes },
    { label: 'Seconds', value: seconds },
  ];

  const rootClass = [
    'cdt-root',
    `cdt-theme-${theme}`,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={rootClass} style={themeVars}>
      <div className="cdt-stripe" aria-hidden="true" />

      <p className="cdt-eyebrow">Counting down to</p>
      <h2 className="cdt-event-name">
        {words.length > 0 && <span className="cdt-name-plain">{words.join(' ')} </span>}
        <span className="cdt-name-accent">{lastWord}</span>
      </h2>

      {isExpired ? (
        <div className="cdt-expired" role="status" aria-live="polite">
          {expiredMessage}
        </div>
      ) : (
        <>
          <div className="cdt-units" role="timer" aria-live="off">
            {units.map((unit, i) => (
              <Fragment key={unit.label}>
                <Unit value={unit.value} label={unit.label} />
                {i < units.length - 1 && (
                  <span className="cdt-colon" aria-hidden="true">:</span>
                )}
              </Fragment>
            ))}
          </div>

          {showProgress && (
            <ProgressBar progress={progress} targetDate={targetDate} startDate={startDate} />
          )}
        </>
      )}
    </div>
  );
};

/* ── Unit cell ── */
const Unit = ({ value, label }) => {
  const prevRef = useRef(value);
  const [flipping, setFlipping] = useState(false);

  useEffect(() => {
    if (prevRef.current !== value) {
      setFlipping(true);
      const t = setTimeout(() => setFlipping(false), 280);
      prevRef.current = value;
      return () => clearTimeout(t);
    }
  }, [value]);

  const displayed = String(Math.max(0, value)).padStart(2, '0');

  return (
    <div className="cdt-unit">
      <div className={`cdt-digit-block${flipping ? ' cdt-flip' : ''}`}>
        <span className="cdt-digit">{displayed}</span>
      </div>
      <span className="cdt-unit-label">{label}</span>
    </div>
  );
};

/* ── Progress bar ── */
const ProgressBar = ({ progress, targetDate, startDate }) => {
  const fmt = d =>
    d
      ? new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
      : '';

  const startLabel = fmt(startDate || new Date());
  const endLabel   = fmt(targetDate);
  const pct        = Math.min(100, Math.max(0, Math.round(progress)));

  return (
    <div className="cdt-progress-wrap">
      <div className="cdt-progress-meta">
        <span>Progress</span>
        <span>{pct}%</span>
      </div>
      <div className="cdt-track" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100}>
        <div className="cdt-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="cdt-progress-meta cdt-dates">
        <span>{startLabel}</span>
        <span>{endLabel}</span>
      </div>
    </div>
  );
};

export default CountdownTimer;
