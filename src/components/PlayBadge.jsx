import { APP } from '../content.js';

// Simple stand-in button. Before launch, swap in Google's official badge:
// https://play.google.com/intl/en_us/badges/
export default function PlayBadge({ variant = 'dark' }) {
  return (
    <a
      className={`play-badge play-badge--${variant}`}
      href={APP.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Get ${APP.name} on Google Play`}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          fill="currentColor"
          d="M6 3.5v17a1 1 0 0 0 1.5.86l14.5-8.5a1 1 0 0 0 0-1.72L7.5 2.64A1 1 0 0 0 6 3.5z"
        />
      </svg>
      <span className="play-badge__text">
        <small>Get it on</small>
        <strong>Google Play</strong>
      </span>
    </a>
  );
}
