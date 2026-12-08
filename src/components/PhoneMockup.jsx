import { useEffect, useState } from 'react';
import {
  Clapperboard,
  Gamepad2,
  Lock,
  MessageCircle,
  Pause,
  Play,
  RotateCcw,
  Users,
} from 'lucide-react';

const SESSION_SECONDS = 25 * 60;
const RADIUS = 92;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const BLOCKED_APPS = [
  { label: 'Social', Icon: Users },
  { label: 'Videos', Icon: Clapperboard },
  { label: 'Games', Icon: Gamepad2 },
  { label: 'Chat', Icon: MessageCircle },
];

function formatTime(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

// A working mini focus timer inside a CSS phone frame.
export default function PhoneMockup() {
  const [secondsLeft, setSecondsLeft] = useState(SESSION_SECONDS);
  const [running, setRunning] = useState(false);

  useEffect(() => {
    if (!running) return undefined;
    const id = setInterval(() => setSecondsLeft((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (secondsLeft === 0) setRunning(false);
  }, [secondsLeft]);

  const fresh = secondsLeft === SESSION_SECONDS;
  const done = secondsLeft === 0;

  let status = 'Paused';
  if (done) status = 'Session complete';
  else if (running) status = 'Stay with it';
  else if (fresh) status = 'Ready when you are';

  let buttonLabel = 'Resume';
  if (running) buttonLabel = 'Pause';
  else if (done) buttonLabel = 'Go again';
  else if (fresh) buttonLabel = 'Start focus';

  const toggle = () => {
    if (done) {
      setSecondsLeft(SESSION_SECONDS);
      setRunning(true);
    } else {
      setRunning((r) => !r);
    }
  };

  const reset = () => {
    setRunning(false);
    setSecondsLeft(SESSION_SECONDS);
  };

  const offset = CIRCUMFERENCE * (1 - secondsLeft / SESSION_SECONDS);

  return (
    <div className="phone" role="group" aria-label="Try it: a sample focus session">
      <div className="phone__screen">
        <div className="phone__status" aria-hidden="true">
          <span>9:41</span>
          <span className="phone__status-icons">
            <i />
            <i />
            <i />
          </span>
        </div>

        <div className="phone__header">
          <span className="phone__label">Focus session</span>
          <span className="phone__subject">Biology · Chapter 4</span>
        </div>

        <div className="ring">
          <svg className="ring__svg" viewBox="0 0 220 220" aria-hidden="true">
            <circle className="ring__track" cx="110" cy="110" r={RADIUS} />
            <circle
              className="ring__progress"
              cx="110"
              cy="110"
              r={RADIUS}
              strokeDasharray={CIRCUMFERENCE}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="ring__center">
            <span className="ring__time">{formatTime(secondsLeft)}</span>
            <span className="ring__status">{status}</span>
          </div>
        </div>

        <div className="phone__blocked">
          <span className="phone__label">Locked while you study</span>
          <ul>
            {BLOCKED_APPS.map(({ label, Icon }) => (
              <li key={label}>
                <span className="app-chip">
                  <Icon size={19} aria-hidden="true" />
                  <span className="app-chip__lock">
                    <Lock size={10} strokeWidth={3} aria-hidden="true" />
                  </span>
                </span>
                <small>{label}</small>
              </li>
            ))}
          </ul>
        </div>

        <div className="phone__controls">
          <button type="button" className="phone__btn" onClick={toggle}>
            {running ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
            {buttonLabel}
          </button>
          <button
            type="button"
            className="phone__icon-btn"
            onClick={reset}
            aria-label="Reset timer"
          >
            <RotateCcw size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </div>
  );
}
