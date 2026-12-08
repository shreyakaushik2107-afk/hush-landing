// All landing-page copy lives here so you can edit it without touching components.
// Everything below is placeholder text: change the name, links, features and
// FAQ answers so they match what your app actually does.

import { Activity, Ban, Moon, ShieldCheck, Target, Timer } from 'lucide-react';

export const APP = {
  name: 'Hush',
  // Replace with your real Play Store listing (com.your.package).
  playStoreUrl: 'https://play.google.com/store/apps/details?id=com.example.hush',
  contactEmail: 'hello@example.com',
  // Google Play requires a privacy policy link for apps that use Usage Access.
  privacyUrl: '#',
  termsUrl: '#',
};

export const HERO = {
  eyebrow: 'Focus app for students · Android',
  titleTop: 'Scroll less.',
  titleEmphasis: 'Study deeper.',
  lead: `${APP.name} locks the apps that eat your evenings, runs study sessions with breaks built in, and shows you exactly where your screen time goes.`,
  notes: ['Free to download', 'No account needed', 'Works offline'],
};

export const USE_CASES = [
  'Exam prep',
  'Homework',
  'Revision',
  'Reading',
  'Online classes',
  'Coding practice',
  'Language learning',
];

export const FEATURES = [
  {
    icon: Ban,
    title: 'App blocker',
    body: 'Pick the apps that pull you in. They stay locked for as long as your study session runs.',
  },
  {
    icon: Timer,
    title: 'Focus timer',
    body: 'Pomodoro-style sessions with breaks on schedule. Go 25, 50, or set your own length.',
    tone: 'amber',
  },
  {
    icon: ShieldCheck,
    title: 'Strict mode',
    body: 'For the days you know you’ll cave. Lock a session so quitting halfway isn’t an option.',
  },
  {
    icon: Target,
    title: 'Goals & streaks',
    body: 'Set daily study targets per subject and keep a streak going that you won’t want to break.',
    tone: 'amber',
  },
  {
    icon: Activity,
    title: 'Screen time insights',
    body: 'See which apps take your hours, and watch your daily total fall week after week.',
  },
  {
    icon: Moon,
    title: 'Quiet hours',
    body: 'Schedule calm time before exams or bed, so late-night scrolling stops before it starts.',
    tone: 'amber',
  },
];

export const STEPS = [
  {
    title: 'Pick your distractions',
    body: 'Choose the apps that steal your attention: social feeds, videos, games. They lock whenever a session is running.',
  },
  {
    title: 'Start a focus session',
    body: 'Name what you’re studying, set the length, and press start. Breaks arrive on time, so you never feel trapped.',
  },
  {
    title: 'Watch your focus grow',
    body: 'Track hours per subject, keep your streak alive, and see your screen time drop week by week.',
  },
];

export const FAQS = [
  {
    q: `Is ${APP.name} free?`,
    a: 'Yes. App blocking, focus sessions and screen-time stats are free to use.',
  },
  {
    q: 'Why does it ask for Usage Access and Accessibility permissions?',
    a: `Android needs these so ${APP.name} can tell which app is open and close it if it’s on your blocked list during a session. They’re used only for blocking and for your screen-time stats.`,
  },
  {
    q: 'What if I really need my phone during a session?',
    a: 'Calls and the apps you allow always work. You can also end a session early, unless you switched on Strict Mode for that session.',
  },
  {
    q: 'Does my data leave my phone?',
    a: 'Your app usage and focus history are stored on your device. No ads, and your data is never sold.',
  },
  {
    q: 'Which Android versions are supported?',
    a: `${APP.name} runs on Android 8.0 (Oreo) and newer.`,
  },
];
