// All marketing copy lives here so it can be edited without touching layout.
import { Card, Door, Calendar, Chart, Trophy, Cart, Heart, Building, Lock } from './components/Icons.jsx';

// Where demo requests are sent. Replace with your real sales address before going live.
export const CONTACT_EMAIL = 'hello@gymbro.app';

export const navLinks = [
  { href: '#apps', label: 'Product' },
  { href: '#features', label: 'Features' },
  { href: '#how', label: 'How it works' },
  { href: '#faq', label: 'FAQ' },
];

export const heroProof = ['Web, Android & iOS', 'UPI & card payments via Razorpay', 'Multi-branch ready'];

export const stats = [
  { value: '3 apps', label: 'Owner, trainer & member in one' },
  { value: '1 tap', label: "To start today's workout" },
  { value: '0 cash', label: 'Chasing: members pay online' },
  { value: '24/7', label: 'Door access with device keys' },
];

export const apps = [
  {
    tag: 'Owners',
    title: 'Run the whole gym from one dashboard',
    text: 'Every member, invoice, check-in and lead, across every branch.',
    points: ['Plans, memberships & auto-renewal', 'Invoices and online payments', 'Leads pipeline and conversion', 'Staff roles and module permissions', 'Branches, facilities & a gym shop'],
  },
  {
    tag: 'Trainers',
    title: 'Coach more clients in less time',
    text: "Build plans once, assign them in seconds, and see who's on track.",
    points: ['Weekly plan builder', 'Assign workouts to clients', 'Client progress and history', 'Classes and PT sessions', 'Direct messages with clients'],
  },
  {
    tag: 'Members',
    title: 'A reason to open the app every day',
    text: 'Their plan, their progress and their gym, in their pocket.',
    points: ["Today's workout in one tap", 'Log sets, beat personal records', 'Book classes and pay dues online', 'Face check-in at the door', 'AI coach, challenges & social feed'],
  },
];

export const showcase = [
  {
    img: '/assets/plan-feed-4x5.png',
    alt: "Member app showing a weekly training plan with today's Push workout",
    eyebrow: 'Weekly plans',
    title: ['Train with', 'a plan.'],
    text: "Members see their week at a glance (what's done, what's next, what's rest) and start today's session with a single tap. Trainers build the split once and assign it to as many clients as they like.",
    points: ['Week-by-week progression', 'Rest days and extra sessions from the trainer', 'Weekly completion ring that keeps people coming back'],
  },
  {
    img: '/assets/log-feed-4x5.png',
    alt: 'Member app logging sets, reps and weight during a workout',
    eyebrow: 'Workout logging',
    title: ['Every rep', 'counts.'],
    text: "Fast set-by-set logging with the last session's numbers right there. Personal records are tracked automatically, so progress is something members can see.",
    points: ['Sets, reps, weight and rest timer', 'Full history and personal records', 'Built-in exercise library'],
  },
  {
    img: '/assets/coach-feed-4x5.png',
    alt: 'Trainer app assigning a workout to a client',
    eyebrow: 'Coaching',
    title: ['Your coach,', 'in your pocket.'],
    text: 'Trainers assign workouts, set due dates and leave notes. Members get them instantly, and the AI coach fills the gaps between sessions.',
    points: ['Assigned workouts with notes and due dates', 'AI coach for form tips and plan questions', 'Messages between trainer and client'],
  },
];

export const features = [
  { icon: Card, title: 'Memberships & billing', text: 'Plans, invoices, auto-renewal and online payments by UPI or card. Overpayments are refunded automatically.' },
  { icon: Door, title: 'Smart door access', text: 'Face check-in and turnstile devices with their own revocable keys. Unpaid or expired members are refused at the door.' },
  { icon: Calendar, title: 'Classes & booking', text: 'Timetables, capacity, booking rules and PT sessions, all bookable from the member app.' },
  { icon: Chart, title: 'Leads & growth', text: 'Capture enquiries, follow up, score leads and convert them to members in one click.' },
  { icon: Trophy, title: 'Challenges & community', text: 'Gym-wide challenges, leaderboards and a social feed that turn members into regulars.' },
  { icon: Cart, title: 'Gym shop', text: 'Sell supplements, merch and add-ons in the app, with orders managed from the dashboard.' },
  { icon: Heart, title: 'Health tracking', text: 'Body measurements, weight and health metrics so members and trainers see real change.' },
  { icon: Building, title: 'Multi-branch', text: 'Run several locations from one account, each with its own staff, devices and facilities.' },
  { icon: Lock, title: 'Roles & permissions', text: 'Switch modules on or off for each staff member and trainer. The server enforces it too.' },
];

export const steps = [
  { title: 'Set up your gym', text: 'Add your branches, membership plans, classes and trainers. We help you import existing members.' },
  { title: 'Invite your members', text: 'Members download the app, sign up and pay online. Their membership goes live the moment payment clears.' },
  { title: 'Open the doors', text: 'Connect your face scanners or turnstiles with device keys, and let GymBro handle access, renewals and reminders.' },
];

export const faqs = [
  { q: 'Which devices does GymBro run on?', a: 'The owner dashboard runs in any modern browser. Trainers and members use the GymBro app on Android and iOS, or on the web.' },
  { q: 'How do members pay?', a: 'Online through Razorpay by UPI, card or net banking, right from the member app. You can also record cash or card payments taken at the front desk.' },
  { q: "What happens when a membership isn't paid?", a: "You choose a grace period (0 to 30 days). After that, the member is refused at check-in and at the door until the invoice is paid, so unpaid renewals don't turn into free months." },
  { q: 'Does it work with our door scanners and turnstiles?', a: 'Yes. Each scanner gets its own device key that you can issue, rotate or revoke from Attendance settings, and members can also check in by face from the app.' },
  { q: 'We have more than one branch. Is that supported?', a: 'Yes. Manage every branch from one account, with separate staff, facilities and access devices for each location.' },
  { q: 'Can I control what trainers and staff can see?', a: "Every module (leads, members, billing and so on) can be switched on or off for each person, and the server blocks anything they haven't been granted." },
];

export const memberSizes = ['Under 100', '100 – 300', '300 – 1,000', '1,000+'];
