import { useEffect, useMemo, useRef, useState } from 'react';

const SECOND = 1_000;
const MINUTE = 60 * SECOND;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

const getExpiredState = () => ({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isExpired: true,
  progress: 100,
  totalSecondsLeft: 0,
});

const getIdleState = () => ({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
  isExpired: false,
  progress: 0,
  totalSecondsLeft: 0,
});

const getCountdownState = (target, start, now) => {
  const diff = target - now;

  if (!target || Number.isNaN(target)) {
    return getIdleState();
  }

  if (diff <= 0) {
    return getExpiredState();
  }

  const totalSpan = target - start;
  const elapsed = now - start;
  const progress = totalSpan > 0 ? (elapsed / totalSpan) * 100 : 0;

  return {
    days: Math.floor(diff / DAY),
    hours: Math.floor((diff % DAY) / HOUR),
    minutes: Math.floor((diff % HOUR) / MINUTE),
    seconds: Math.floor((diff % MINUTE) / SECOND),
    isExpired: false,
    progress: Math.min(100, Math.max(0, progress)),
    totalSecondsLeft: Math.floor(diff / SECOND),
  };
};

/**
 * useCountdown - core hook that drives all timer logic.
 *
 * @param {object} options
 * @param {string|Date} options.targetDate  - target timestamp
 * @param {string|Date} [options.startDate] - start reference for progress
 * @param {function}    [options.onExpire]  - callback fired once when countdown hits zero
 *
 * @returns {{ days, hours, minutes, seconds, isExpired, progress, totalSecondsLeft }}
 */
export function useCountdown({ targetDate, startDate, onExpire }) {
  const [{ now, defaultStart }, setClock] = useState(() => {
    const initialNow = Date.now();
    return { now: initialNow, defaultStart: initialNow };
  });
  const firedRef = useRef(false);

  const target = useMemo(
    () => (targetDate ? new Date(targetDate).getTime() : 0),
    [targetDate],
  );

  const start = useMemo(
    () => (startDate ? new Date(startDate).getTime() : defaultStart),
    [startDate, defaultStart],
  );

  const state = useMemo(
    () => getCountdownState(target, start, now),
    [target, start, now],
  );

  useEffect(() => {
    const id = setInterval(() => {
      setClock((currentClock) => ({
        ...currentClock,
        now: Date.now(),
      }));
    }, SECOND);

    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    firedRef.current = false;
  }, [target]);

  useEffect(() => {
    if (!state.isExpired || !target || firedRef.current) return;

    firedRef.current = true;
    onExpire?.();
  }, [onExpire, state.isExpired, target]);

  return state;
}
