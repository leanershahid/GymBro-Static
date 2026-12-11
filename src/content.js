// All marketing copy lives here so it can be edited without touching layout.
import { Card, Door, Calendar, Chart, Trophy, Cart, Heart, Building, Lock, Chat, Users, Dumbbell, Shield, Wrench, Bell } from './components/Icons.jsx';


export const navLinks = [
  { href: '#apps', label: 'Product' },
  { href: '#features', label: 'Features' },
  { href: '#modules', label: 'All modules' },
  { href: '#for', label: 'Who it’s for' },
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

// Every module, grouped the way owners think about the gym.
export const modules = [
  {
    icon: Users, group: 'Members',
    items: [
      ['Member profiles', 'Photo, contact details, notes, documents, tags and a full activity timeline for every member.'],
      ['Membership plans', 'Plans with any price and duration, add-ons, discount codes and pricing rules.'],
      ['Freeze, upgrade & renew', 'Pause a membership, move a member to a better plan or renew it, with the right invoice raised.'],
      ['Self-service sign-up', 'Members pick a plan and pay in the app, or send a request that staff approve.'],
      ['Bulk member import', 'Bring your existing member list across in one go when you switch to GymBro.'],
      ['Corporate accounts', 'Group members under a company, with one billing view for the whole account.'],
    ],
  },
  {
    icon: Card, group: 'Payments',
    items: [
      ['Online payments', 'UPI, cards and net banking through Razorpay, straight from the member app.'],
      ['Invoices', 'Invoices with tax (such as GST), PDF download and one-tap send to the member.'],
      ['Front-desk payments', 'Record cash or card payments taken at reception against the right invoice.'],
      ['Gym shop', 'Sell supplements, merch and add-ons, with orders managed from the dashboard.'],
      ['Grace periods', 'Choose how many days a member can train after a missed payment before access stops.'],
    ],
  },
  {
    icon: Door, group: 'Attendance & access',
    items: [
      ['Face check-in', 'Members check in by face at the door or from the app.'],
      ['Door & turnstile devices', 'Each scanner gets its own key that you can issue, rotate or revoke.'],
      ['Access rules', 'Expired or unpaid members are refused at the door automatically.'],
      ['Opening hours', 'Weekly hours per branch, plus holiday and special-day exceptions.'],
    ],
  },
  {
    icon: Chat, group: 'Communication',
    items: [
      ['WhatsApp messaging', 'Connect WhatsApp and send broadcasts to members, filtered by audience.'],
      ['Announcements', 'Schedule in-app announcements for one branch or every branch, and see who read them.'],
      ['Push notifications', 'Class and PT reminders 24 hours and 2 hours before they start.'],
      ['Trainer messages', 'Direct chat between trainers and their clients.'],
      ['Lead management', 'Capture enquiries, follow up, score leads and convert them to members.'],
    ],
  },
  {
    icon: Dumbbell, group: 'Training & health',
    items: [
      ['Workout plans', 'Trainers build weekly plans once and assign them to any number of clients.'],
      ['Workout logging', 'Sets, reps, weight, rest timer, history and automatic personal records.'],
      ['Classes & PT sessions', 'Timetables, capacity, waitlists, booking rules and personal-training sessions.'],
      ['AI coach', 'Answers members’ form and plan questions between sessions.'],
      ['Progress tracking', 'Body measurements, weight and a training journal so progress is visible.'],
      ['Health screening & waivers', 'Members fill a health questionnaire and sign waivers in the app before training.'],
    ],
  },
  {
    icon: Building, group: 'Business',
    items: [
      ['Owner dashboard', 'Collections, members, check-ins and dues at a glance.'],
      ['Multi-branch', 'Every location in one account, each with its own staff, devices and facilities.'],
      ['Staff roles', 'Turn each module on or off per staff member or trainer, enforced on the server.'],
      ['Facilities & equipment', 'Track equipment and maintenance; members report broken machines by QR code.'],
      ['Incident log', 'Record incidents on the gym floor with a full audit trail.'],
      ['Member support desk', 'Members raise requests in the app; staff assign, reply and resolve them.'],
    ],
  },
];

// Types of fitness business GymBro is built for.
export const segments = [
  { title: 'Gyms & fitness centres', text: 'Memberships, payments, door access, staff and every branch in one place.' },
  { title: 'Personal trainers', text: 'Build plans, log PT sessions, message clients and watch their progress.' },
  { title: 'Fitness & group studios', text: 'Class timetables, capacity limits, waitlists and booking rules.' },
  { title: 'Yoga & Pilates studios', text: 'Class bookings with reminders, plus health questionnaires and waivers signed in the app.' },
  { title: 'CrossFit & training boxes', text: 'Workouts of the week, personal records, challenges and leaderboards.' },
  { title: 'Gym chains', text: 'Run many branches from one login, with per-branch staff, hours and devices.' },
];

// Everyday problems and how GymBro answers each one.
export const problems = [
  { pain: 'Registers, spreadsheets and paperwork', fix: 'Members, payments and check-ins live in one system that you can open from a phone.' },
  { pain: 'Chasing members for fees', fix: 'Members pay online, invoices go out in one tap, and unpaid memberships stop at the door.' },
  { pain: 'Not knowing who still trains', fix: 'Every check-in is recorded, so you see who comes in and whose plan is running out.' },
  { pain: 'Stuck at the front desk', fix: 'Face check-in and self-service sign-up let the gym run while you are somewhere else.' },
];

// Services GymBro connects to.
export const integrations = [
  { title: 'Razorpay', text: 'UPI, cards and net banking. A membership goes live as soon as payment clears.' },
  { title: 'WhatsApp', text: 'Broadcasts and messages to members from the dashboard.' },
  { title: 'Face & door devices', text: 'Face scanners and turnstiles connect with their own revocable device keys.' },
  { title: 'Push notifications', text: 'Reminders and announcements reach members on Android and iOS.' },
  { title: 'Single sign-on', text: 'Staff can sign in with your organisation’s identity provider.' },
  { title: 'Bulk import', text: 'Bring members and equipment lists across when you switch.' },
];

// Security and privacy points.
export const security = [
  { icon: Shield, title: 'Two-factor sign-in', text: 'Turn on 2FA for staff, with recovery codes and trusted devices. Owners can require it for everyone.' },
  { icon: Lock, title: 'Separate data per gym', text: 'Each gym’s data is kept apart from every other gym’s, and staff only see the modules they are granted.' },
  { icon: Heart, title: 'Members own their data', text: 'Members can download a copy of their data or ask for their account to be deleted from the app.' },
  { icon: Bell, title: 'Consent & waivers', text: 'Signed waivers and consents are versioned and kept with the member record.' },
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
  { q: 'Can members freeze or upgrade their membership?', a: 'Yes. Staff can freeze, unfreeze, upgrade, downgrade or renew a membership, and the matching invoice is raised for the change.' },
  { q: 'Does GymBro add GST to invoices?', a: 'Yes. Set a tax percentage on each plan, such as 18% GST, and it is added to every invoice for that plan. Invoices can be downloaded as PDFs.' },
  { q: 'Can I message members on WhatsApp?', a: 'Yes. Connect your WhatsApp account in settings, then send broadcasts to all members or a chosen group from the dashboard.' },
  { q: 'Can members book classes and PT sessions?', a: 'Yes. Members book from the app within your capacity and booking rules, join a waitlist when a class is full, and get reminders 24 hours and 2 hours before it starts.' },
  { q: 'Can I bring my existing members across?', a: 'Yes. Members can be imported in bulk, and we help you move your existing list when you set up.' },
  { q: 'Is it only for gyms?', a: 'No. GymBro also suits personal trainers, yoga and Pilates studios, CrossFit boxes, group fitness studios and multi-branch chains.' },
  { q: 'Is our gym’s data secure?', a: 'Each gym’s data is kept separate, staff see only the modules they are granted, and two-factor sign-in can be required for staff. Members can export or delete their own data.' },
  { q: 'Can I control what trainers and staff can see?', a: "Every module (leads, members, billing and so on) can be switched on or off for each person, and the server blocks anything they haven't been granted." },
];

export const memberSizes = ['Under 100', '100 – 300', '300 – 1,000', '1,000+'];
