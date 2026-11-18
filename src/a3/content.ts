// Site content, copied from the Figma page "Website — A3 Swiss dossier (final)".
// Every number carries its source. Keep this file and the Figma frames in sync.

import SCREENS from './screens.json';

const img = (name: string) => `/img/${name}.webp`;

export type Shot = { src: string; w: number; h: number; alt: string };
export type Stat = { n: string; label: string; source: string };
export type Callout = { label: string; text: string };

export type Decision = {
  label: string;
  title: string;
  context: string;
  rejected?: [string, string];
  chosen?: [string, string];
  tradeoff?: string;
  shots?: Shot[];
};

export type Outcome = {
  tag: string;
  gauge?: { n: string; label: string; fill: number; source: string }[];
  bars?: { label: string; before: number; after: number; beforeText: string; afterText: string };
  tiles?: Stat[];
  method: string;
  callouts?: Callout[];
};

export type Section =
  | { kind: 'lede'; title: string; text: string }
  | { kind: 'list'; title: string; items: string[] }
  | { kind: 'steps'; title: string; steps: [string, string][] }
  | { kind: 'decisions'; title: string; items: Decision[] }
  | { kind: 'pairs'; title: string; items: [string, string][] }
  | { kind: 'leadership'; title: string; items: [string, string][] }
  | { kind: 'build'; title: string; items: [string, string][] }
  | { kind: 'image'; title: string; shot: Shot; caption: string }
  | { kind: 'gallery'; title: string; text?: string; flow?: { shot: Shot; caption: string }; shots: Shot[] }
  | { kind: 'outcome'; title: string; outcome: Outcome }
  | { kind: 'results'; title: string; status: Callout; listLabel: string; items: string[]; callouts?: Callout[] };

export type Tier = 'deep' | 'medium' | 'concept' | 'design';

export type Case = {
  slug: string;
  num: string;
  tier: Tier;
  name: string;
  title: string;
  accent: string; // the part of the title set in Newsreader italic
  summary: string;
  facts: [string, string][];
  brief: { problem: string; did: string; result: Stat };
  cover: { phones: Shot[] } | { wide: Shot; gauge?: { n: string; label: string; fill: number } };
  sections: Section[];
  card: { result: string; line: string; meta: string };
  /** Homepage card, built for a recruiter's first scan: what, role, status, one sourced result, one proof point. */
  tile: { eyebrow: string; stat: { n: string; label: string }; pills: { text: string; tone: 'live' | 'line' | 'draft' }[]; role: string };
  /** The decision that was the designer's own call — only where that is documented. */
  myCall?: string;
  /** Live product URL, for products I built that are live. */
  live?: string;
  /** What was the designer's own work in a team project, restated from the case study's role section. */
  myPart?: string;
  next: string;
};

export const TIER_TAG: Record<Tier, string> = {
  deep: 'Shipped work',
  medium: 'Own product',
  concept: 'Own product · concept',
  design: 'Own product · in design',
};

const phone = (name: string, alt: string): Shot => ({ src: img(name), w: 390, h: 844, alt });
const tall = (name: string, alt: string): Shot => ({ src: img(name), w: 900, h: 1949, alt });
const wide = (name: string, w: number, h: number, alt: string): Shot => ({ src: img(name), w, h, alt });
const screen = (name: string, h: number, alt: string): Shot => ({ src: img(name), w: 1440, h, alt });

export const profile = {
  name: 'Saksham Shukla',
  email: 'shuklasaksham01@gmail.com',
  linkedin: 'https://linkedin.com/in/saksham-shuklaa',
  linkedinLabel: 'linkedin.com/in/saksham-shuklaa',
  instagram: 'https://www.instagram.com/_sakshamshukla_/',
  site: 'https://www.sakshamshukla.com',
  siteLabel: 'sakshamshukla.com',
  location: 'Hyderabad, India',
  summary:
    'Product designer with 4.5+ years on AI, conversational and in-car products at Verizon and HARMAN: an agentic assistant that lifted conversion 7% in an A/B test, and in-car audio shipped in Hyundai, Skoda, BMW and Subaru vehicles. I guide two junior designers and build my own AI products.',
};

export const cases: Case[] = [
  {
    slug: 'tello',
    num: '01',
    tier: 'deep',
    name: 'tello.ai',
    title: 'A plan in 2.8 minutes, not 15.',
    accent: '2.8 minutes',
    summary:
      'An agentic assistant for Verizon’s Total Wireless. The plan-selection conversation was A/B tested and is now live on the Total Wireless site. The activation flow — one conversation instead of a 12+ screen form, reading the IMEI, SIM and PIN off the box with the camera — was prototyped, not tested.',
    facts: [
      ['Role', 'Experience Designer II'],
      ['Worked with', 'Designers, product managers and engineers'],
      ['Year', '2025'],
      ['Status', 'Plan selection live on Total Wireless · activation prototyped'],
    ],
    brief: {
      problem: 'Activation meant hunting for a 15-digit IMEI across 12+ form screens; choosing a plan took about 15 minutes.',
      did: 'Proposed a guided agent instead of an open chat; with the team, designed its plan cards (A/B tested, now live) and a camera activation flow (prototype).',
      result: { n: '+7%', label: 'conversion, with plan selection 5× faster (15 → 2.8 min)', source: 'A/B test · 2,400 users · 4 weeks' },
    },
    cover: { wide: wide('cover-tello', 1920, 1240, 'tello.ai screens: the assistant home, the guided conversation, camera scanning (prototype) and the account view') },
    sections: [
      {
        kind: 'lede',
        title: 'The problem',
        text: 'People dropped out at exactly the steps that asked them to copy numbers. The brief was an AI assistant — the risk was an open chat that leaves customers guessing what to ask.',
      },
      {
        kind: 'list',
        title: 'My role and scope',
        items: [
          'Part of a team of designers, PMs and engineers. My focus: cutting the steps a customer takes and simplifying the experience — from auditing today’s flows to high-fidelity UI.',
          'Proposed the guided-agent model — one question at a time, plans as cards, every choice pinned — over an open chat.',
          'Wrote the conversation before drawing a screen, then designed the stepper, rich cards and three scan flows (20+ states).',
          'Extended the assistant from plan selection into an agentic activation flow.',
        ],
      },
      {
        kind: 'leadership',
        title: 'How I led the work',
        items: [
          ['Set the direction', 'Proposed the guided-agent model over an open chat. It became the plan-selection flow the team A/B tested and shipped.'],
          ['Wrote the conversation first', 'Scripted every turn before any screen existed, then designed the stepper, plan cards and 20+ scan states from that script.'],
          ['Made the case to leadership', 'Took activation from a 12+ screen form to a working conversational prototype and presented it to leadership.'],
          ['Lead on the team', 'Own UX and design-system work on the team and guide two junior designers.'],
        ],
      },
      {
        kind: 'decisions',
        title: 'Key decisions',
        items: [
          {
            label: 'Decision 01 · my proposal',
            title: 'A guided agent, not an open chat.',
            context: 'Customers arrive to do one job: pick a plan and a phone, then activate. Most don’t know what to ask an assistant.',
            rejected: ['Open chat — “Ask me anything”', 'People have to guess what to type, and the happy path gets lost in back-and-forth.'],
            chosen: ['Guided agent with cards and pinned choices', 'One question at a time; plans arrive as cards and every choice stays pinned, while “ask anything” stays available.'],
            tradeoff: 'Less free-form on the first turn, in exchange for a path nobody gets lost on.',
            shots: [tall('tello-plans', 'Plans arrive as cards'), tall('tello-phones', 'The chosen phone stays pinned')],
          },
          {
            label: 'Decision 02',
            title: 'The camera does the copying.',
            context: 'The slowest steps asked people to find and type a 15-digit IMEI, a SIM number and a plan PIN.',
            rejected: ['Keep typed form fields', 'Today’s flow: long numbers copied by hand, where people stall and drop out.'],
            chosen: ['Scan the numbers off the box', 'The agent reads IMEI, SIM and PIN with the camera and fills them in.'],
            tradeoff: 'Scans can fail, so every scan offers rescan, type it in, or reach a human — one tap each.',
            shots: [tall('tello-scan', 'Scanning the IMEI'), tall('tello-pin', 'Entering the plan PIN')],
          },
        ],
      },
      {
        kind: 'steps',
        title: 'Process',
        steps: [
          ['Audit', 'Mapped today’s flows: 12+ form screens'],
          ['Script', 'Wrote the conversation before the UI'],
          ['Design', 'Scanning, stepper, rich cards · 20+ states'],
          ['Tell the story', 'Prototype for leadership'],
        ],
      },
      {
        kind: 'outcome',
        title: 'Outcome',
        outcome: {
          tag: 'A/B test · 2,400 users · 4 weeks',
          bars: { label: 'Time to choose a plan', before: 15, after: 2.8, beforeText: '15 min', afterText: '2.8 min' },
          tiles: [
            { n: '+7%', label: 'conversion', source: 'A/B test vs existing flow' },
            { n: '+12%', label: 'customer satisfaction', source: 'Post-purchase CSAT survey' },
            { n: '−6%', label: 'funnel drop-off', source: 'A/B test vs existing flow' },
          ],
          method:
            'Random split against the existing flow over 4 weeks; CSAT from a post-purchase survey. Four weeks can include novelty effects. The activation flow was prototyped, not A/B tested. These are team results; my part is under “My role and scope”.',
        },
      },
      {
        kind: 'pairs',
        title: 'What I learned',
        items: [['Agents still need structure', 'Steppers, pinned facts and cards are what make an AI flow feel trustworthy — not the chat itself.']],
      },
      {
        kind: 'pairs',
        title: 'What I’d do next',
        items: [
          ['Check the lift holds', 'Four weeks can include novelty effects. I would re-read conversion after the novelty window before scaling the pattern.'],
          ['Test activation', 'Put the camera activation prototype through the same A/B rigour as plan selection.'],
        ],
      },
    ],
    tile: { eyebrow: 'tello.ai · Verizon · Total Wireless', stat: { n: '+7%', label: 'Conversion · A/B test' }, pills: [{ text: 'Live on Total Wireless', tone: 'live' }, { text: '5× faster plan selection', tone: 'line' }], role: 'Experience Designer II · 2025 · team result' },
    card: { result: '+7% conversion', line: 'A plan in 2.8 minutes, not 15.', meta: 'Plan selection A/B tested and live · Activation prototyped' },
    myCall: 'I proposed a guided agent instead of an open chat: one question at a time, plans as cards, every choice pinned — trading a free-form first turn for a path nobody gets lost on.',
    myPart: 'I wrote the conversation before any screen existed, then designed the stepper, rich cards and three scan flows (20+ states) that cut the steps a customer takes.',
    next: 'bang-olufsen',
  },
  {
    slug: 'darpan',
    live: 'https://darpan-ai.com',
    num: '06',
    tier: 'medium',
    name: 'DarpanAI',
    title: 'From an idea to a finished reel, with no editing.',
    accent: 'no editing.',
    summary:
      'DarpanAI is an AI video director for everyday creators in India. Say what your video is about in Hindi, Hinglish or English; it plans the shots, coaches you out loud, scores every take and edits the reel for you.',
    facts: [
      ['Role', 'Founder & product designer'],
      ['Type', 'Independent product · 0 → 1'],
      ['Languages', 'Hindi, Hinglish, English'],
      ['Status', 'Live since Oct 2026 · 6 paying creators'],
    ],
    brief: {
      problem: 'Everyday creators know what they want to say, not what to shoot — and most give up at editing.',
      did: 'Designed an AI director that plans five shots, coaches out loud, scores every take and edits the reel.',
      result: { n: '65', label: 'creators signed up; 6 subscribed at ₹299/month and 32 reels were finished', source: 'Admin dashboard · 5 Nov 2026' },
    },
    cover: {
      phones: [
        phone('darpan-plan', 'Your shot plan'),
        phone('darpan-check', 'Live check before recording'),
        phone('darpan-report', 'Take report with a score'),
        phone('darpan-ready', 'Your video is ready'),
      ],
    },
    sections: [
      {
        kind: 'lede',
        title: 'The problem',
        text: 'Home cooks, shop owners and students know what they want to say. Planning, delivery and editing are three separate skills, so most attempts end in long unplanned takes full of “umm” and “matlab” — and an unfinished edit.',
      },
      {
        kind: 'list',
        title: 'My role and scope',
        items: [
          'Defined the product loop: plan → check → record → report → keep → make.',
          'Designed the 9-screen MVP flow and the journey map of what the user does, what Darpan does and how each step should feel.',
          'Wrote the in-app copy, including spoken coaching in Hindi and a take report that explains every score.',
        ],
      },
      {
        kind: 'leadership',
        title: 'How I led the work',
        items: [
          ['Defined the product loop', 'Plan → check → record → report → keep → make, mapped as a journey of what the creator and Darpan each do.'],
          ['Made the trade-off', 'Fully automatic editing: creators give up fine control in exchange for finishing a reel.'],
          ['Wrote the product voice', 'In-app copy, including spoken coaching in Hindi and a take report that explains every score.'],
          ['Launched and measured', '65 creators in two weeks and 6 paying, then named retention as the next problem to solve.'],
        ],
      },
      {
        kind: 'decisions',
        title: 'Key decisions',
        items: [
          {
            label: 'Decision 01',
            title: 'Start from the idea, not a template.',
            context: 'The first screen has to turn “Mummy’s mango pickle recipe” into something filmable — in whatever language the creator speaks.',
            rejected: ['Pick a format first', 'A template fits the format, not the person’s idea, and adds a choice before anything is filmed.'],
            chosen: ['Say or type the idea; templates as a shortcut', 'Darpan writes a 5-shot plan — hook, ingredients, mixing, taste test, ending — with a line to say for each.'],
            tradeoff: 'The first screen has to understand free-form Hindi, Hinglish or English input.',
            shots: [phone('darpan-start', 'What’s your video about?'), phone('darpan-plan', 'Your shot plan')],
          },
          {
            label: 'Decision 02',
            title: 'Coach out loud, then go quiet.',
            context: 'Light and framing are easiest to fix before the take; delivery is easiest when nobody interrupts.',
            rejected: ['Spoken tips during recording', 'Talking over the creator breaks their delivery mid-take.'],
            chosen: ['Speak tips before, stay silent during', '“Turn toward the window. Your face is dark.” — then only small on-screen tips while recording.'],
            tradeoff: 'Some fixes wait until the take ends.',
            shots: [phone('darpan-check', 'Spoken check before recording')],
          },
          {
            label: 'Decision 03',
            title: 'Score the take, not the person.',
            context: 'First-time creators need to know what to fix next, not just that something was wrong.',
            tradeoff:
              'Each take gets a score out of 10 and only the top two fixes — filler words, speed (130–150/min), pauses, light — and the best take is kept automatically.',
            shots: [phone('darpan-report', 'Take report'), phone('darpan-done', 'Shot done, best take kept')],
          },
          {
            label: 'Decision 04',
            title: 'Editing disappears.',
            context: 'Editing is where most first attempts stop.',
            tradeoff:
              'Darpan cuts dead seconds, joins the best takes, adds Hinglish captions and exports one MP4 — creators give up fine control in exchange for finishing.',
            shots: [phone('darpan-ready', 'Your video is ready')],
          },
        ],
      },
      {
        kind: 'steps',
        title: 'Process',
        steps: [
          ['Start', 'Say or type the idea'],
          ['Plan', '5 shots with a line each'],
          ['Check · Record', 'Spoken tips, then silence'],
          ['Report · Keep', 'Score each take, keep the best'],
          ['Make', 'Cut, join, caption, export'],
        ],
      },
      {
        kind: 'image',
        title: 'The journey, mapped',
        shot: wide('darpan-journey', 2400, 502, 'Journey map: what the creator does, what Darpan does and how each step should feel'),
        caption: 'What the creator does, what Darpan does, and how each step should feel — from idea to posted reel.',
      },
      {
        kind: 'results',
        title: 'Early results',
        status: { label: 'Launch data · Admin dashboard, 5 Nov 2026', text: 'Live since October 2026. 70 sign-ups — 65 after removing developer accounts — and 61 of them came on a single day, 24 Oct.' },
        listLabel: 'What the dashboard shows',
        items: [
          '65 creators signed up, after removing 5 developer accounts.',
          '6 creators subscribed to Pro at ₹299/month — ₹1,794 so far.',
          '152 scripts → 266 recorded takes (average score 7.1/10) → 32 finished reels, none failed.',
          'Only 2 creators recorded a take this week. Retention, not sign-up, is the next problem to design for.',
        ],
        callouts: [
          {
            label: 'Hypothesis to test · A guided second reel · Not built',
            text: 'My hypothesis: creators stop after their first reel because Darpan’s loop ends at export — nothing guides them to the next one. What I intend to test: a guided second reel. Every finished reel ends with the next idea already planned (three follow-up topics from the same niche) and a reminder when it’s ready to shoot. It works if more creators start a second script within 7 days of their first reel.',
          },
        ],
      },
    ],
    tile: { eyebrow: 'DarpanAI · AI video director', stat: { n: '65', label: 'Creators in 2 weeks' }, pills: [{ text: 'Live · 6 paying creators', tone: 'live' }, { text: '32 reels finished', tone: 'line' }], role: 'Founder & product designer · 2026' },
    card: { result: '6 paying creators', line: 'An AI video director that plans, coaches and edits.', meta: 'Independent · 0 → 1 · Live' },
    myCall: 'I decided Darpan starts from the creator’s own words rather than a template, and that editing is fully automatic — trading fine control for finished reels.',
    next: 'relayos',
  },
  {
    slug: 'bang-olufsen',
    num: '02',
    tier: 'deep',
    name: 'Bang & Olufsen',
    title: 'Shaping sound by feel, not by equaliser.',
    accent: 'by feel,',
    summary:
      'A new in-vehicle audio interaction model for Audio by Bang & Olufsen, shipped in Hyundai and Skoda vehicles: one feel-based gesture instead of three layers of sliders, AI tuning in plain words, and sign-in with a single QR code.',
    facts: [
      ['Role', 'Experience Designer, HARMAN'],
      ['Worked with', 'Bang & Olufsen, Hyundai, HARMAN engineering'],
      ['Year', '2024'],
      ['Status', 'Shipped · Hyundai, Skoda'],
    ],
    brief: {
      problem: 'Premium audio meant an equaliser three layers deep — meaningless to most drivers and distracting at speed.',
      did: 'Designed one feel-based gesture, AI tuning in plain words and one-QR sign-in, then tested it in the car.',
      result: { n: '−40%', label: 'interaction time; navigation from 3 layers to 1', source: 'In-car prototype sessions · 98 participants' },
    },
    cover: { wide: wide('bo-beosonic', 2400, 1500, 'Beosonic: one dot on two feel-based axes'), gauge: { n: '−40%', label: 'Interaction time', fill: 40 } },
    sections: [
      {
        kind: 'lede',
        title: 'The problem',
        text: 'Bass, treble and fader, three layers deep. Most drivers never touch them, and the ones who do take their eyes off the road — so the hardware’s quality goes unnoticed.',
      },
      {
        kind: 'list',
        title: 'My role and scope',
        items: [
          'Aligned with Bang & Olufsen in a 2-day workshop, then explored the gesture model and two experience tiers.',
          'Designed Beosonic, AI sound tuning and the sign-in flow, approved section by section.',
          'Tested in the car with live sound and ambient light, and fed six fixes back into the spec.',
        ],
      },
      {
        kind: 'leadership',
        title: 'How I led the work',
        items: [
          ['Aligned two brands', 'Aligned with Bang & Olufsen in a 2-day workshop, then had each section approved with them before it moved on.'],
          ['Settled a debate with evidence', 'When engineering wanted to keep the equaliser, I proposed testing both on the same tasks. The gesture model cut interaction time 40%.'],
          ['Designed the whole system', 'Beosonic, AI sound tuning and one-QR sign-in, with light behaviour specified for every state.'],
          ['Closed the loop in the car', 'Tested with live sound and light in the vehicle and fed six fixes back into the spec before launch.'],
        ],
      },
      {
        kind: 'decisions',
        title: 'Key decisions',
        items: [
          {
            label: 'Decision 01',
            title: 'Move one dot to shape sound.',
            context: 'Drivers need to change the sound at arm’s length, in a moving car, without understanding audio engineering.',
            rejected: ['Equaliser sliders — bass, treble, fader', 'Three layers deep, meaningless to most drivers and distracting at speed.'],
            chosen: ['One dot on two feel-based axes', 'Bright–Warm and Relaxed–Energetic: the dot is the sound, with safe preset modes underneath.'],
            tradeoff: 'Presets don’t autosave — tap to load, long-press to save — so favourites are never silently overwritten.',
            shots: [wide('bo-beosonic', 2400, 1500, 'Beosonic sound circle')],
          },
          {
            label: 'Decision 02',
            title: 'Ask for a sound in plain words.',
            context: 'AI tuning had to help drivers, not hide what changed.',
            tradeoff: '“I want an AC/DC sound mode” lands on the same circle, so the AI answer teaches the manual control — and one tap undoes any AI change.',
            shots: [wide('bo-ai', 2400, 1500, 'An AI sound request shown on the same circle')],
          },
          {
            label: 'Decision 03',
            title: 'Sign in without typing in a car.',
            context: 'AI tuning, B&O Radio and favourites need an account, but nobody should type on a car screen.',
            rejected: ['Type credentials on the car screen', 'Slow, error-prone and unsafe in a vehicle.'],
            chosen: ['One QR code installs the app and pairs the car', 'Benefits are shown before the ask.'],
            tradeoff: 'Two tiers: fully useful signed out; signing in visibly adds AI tuning, B&O Radio and favourites.',
            shots: [wide('bo-signin', 2400, 1303, 'QR sign-in')],
          },
        ],
      },
      {
        kind: 'steps',
        title: 'Process',
        steps: [
          ['Align', '2-day workshop with B&O'],
          ['Explore', 'Gesture model and two tiers'],
          ['Design', 'Section-by-section approvals'],
          ['Test & refine', 'In the car, with live light'],
        ],
      },
      {
        kind: 'outcome',
        title: 'Outcome',
        outcome: {
          tag: 'In-car prototype sessions · 98 participants',
          gauge: [
            { n: '−40%', label: 'Interaction time', fill: 40, source: 'In-car sessions vs 3-layer model' },
            { n: '76%', label: 'Satisfaction', fill: 76, source: 'In-car prototype sessions' },
            { n: '−10%', label: 'Driver distraction', fill: 10, source: 'In-car sessions vs 3-layer model' },
          ],
          bars: { label: 'Navigation depth to change sound', before: 3, after: 1, beforeText: '3 layers', afterText: '1 layer' },
          method:
            'Compared against the previous 3-layer audio settings model, in the car with live sound and ambient light, before launch. 98 participants took part in the in-car prototype sessions. Beosonic, AI tuning and QR sign-in all shipped in Hyundai and Skoda vehicles; no production analytics are shown.',
        },
      },
      {
        kind: 'pairs',
        title: 'What I learned',
        items: [
          ['Test where it’s used', 'In the car, the light lagged the screen, so light timing was tied to transitions — one of six fixes that only showed up in the vehicle.'],
          ['Specify every state', 'Light behaviour was specified for every state, from start-up to soundscapes, so engineering never had to guess.'],
        ],
      },
      {
        kind: 'pairs',
        title: 'What I’d do next',
        items: [
          ['Measure it in production', 'With Beosonic now in Hyundai and Skoda vehicles, I would measure how often drivers use the dot versus presets.'],
        ],
      },
    ],
    tile: { eyebrow: 'Audio by Bang & Olufsen · HARMAN', stat: { n: '−40%', label: 'Interaction time' }, pills: [{ text: 'Shipped in Hyundai & Skoda', tone: 'live' }, { text: '98 in-car participants', tone: 'line' }], role: 'Experience Designer · 2024' },
    card: { result: '−40% interaction time', line: 'Shaping in-car sound by feel, not equaliser.', meta: 'Shipped in Hyundai and Skoda vehicles' },
    myCall: 'When an engineer wanted to keep the traditional equaliser, I proposed testing both against the same tasks instead of arguing — and the team prototyped one gesture-based control, with the advanced settings kept within reach. In testing it cut interaction time 40% against the 3-layer model, and it shipped.',
    myPart: 'I designed Beosonic, AI sound tuning and the QR sign-in, then tested them in the car with live sound and light, and fed six fixes back into the spec.',
    next: 'harman-kardon',
  },
  {
    slug: 'bracket',
    live: 'https://use-bracket.com',
    num: '05',
    tier: 'medium',
    name: 'Bracket',
    title: 'An AI memory people can trust.',
    accent: 'trust.',
    summary:
      'An AI memory for freelancers and small teams. It detects decisions — scope, dates, prices — inside email and Slack threads, then asks a human before updating anything.',
    facts: [
      ['Role', 'Founder & product designer'],
      ['Year', '2026 – now'],
      ['Scope', '173 screens · 53 components · 11 flows'],
      ['Status', 'Live since Oct 2026 · #9 on Product Hunt'],
    ],
    brief: {
      problem: 'Scope, date and price decisions get lost in email and Slack threads; nobody can say later who agreed to what.',
      did: 'Built an AI loop that detects changes, then asks a human before updating anything — with the source for every claim.',
      result: { n: '#9', label: 'on Product Hunt; live at v0.4', source: 'Product Hunt launch · 1 Oct 2026' },
    },
    cover: { wide: wide('overview', 2400, 1560, 'Bracket overview: what needs you, separated from what just happened') },
    sections: [
      {
        kind: 'lede',
        title: 'The problem',
        text: 'Freelancers and small teams agree scope, dates and prices in threads. When something changes, nobody can find what was decided — or prove who agreed to it.',
      },
      {
        kind: 'list',
        title: 'My contribution',
        items: [
          'Led product strategy, research and design from concept to launch.',
          'Designed human-in-the-loop AI workflows: every AI claim shows its source and confidence.',
          'Built a tokenised design system (53 components) and 173 screens with clickable prototypes for handoff.',
        ],
      },
      {
        kind: 'leadership',
        title: 'How I led the work',
        items: [
          ['Set the principles', '“Humans control change” and “Every claim has evidence” were used to test every layout.'],
          ['Made the risky call', 'Ruled out auto-applying AI changes until real accept rates earn automation, category by category.'],
          ['Built the system', 'A 53-component tokenised design system and 173 screens with clickable prototypes.'],
          ['Read the data honestly', 'Reported that 1 of 15 workspaces is active and planned the next experiment around onboarding.'],
        ],
      },
      {
        kind: 'decisions',
        title: 'Key decision',
        items: [
          {
            label: 'Decision 01',
            title: 'No auto-apply.',
            context: 'The AI can detect a changed price or date in a thread. The question was whether to apply it automatically.',
            rejected: ['Auto-apply detected changes', 'One silently wrong price poisons every answer that depends on it.'],
            chosen: ['One deliberate click per change', 'Source on the left, AI interpretation on the right, confidence on every claim — nothing changes until a person accepts.'],
            tradeoff: 'More clicks today. The plan is to earn automation category by category, using real accept rates.',
            shots: [wide('review', 2400, 1560, 'Change review screen')],
          },
          {
            label: 'Highlight 02',
            title: 'Only decisions get your attention.',
            context: 'The overview splits “needs you” from “just happened”, so nothing urgent hides in a feed.',
            shots: [wide('attention', 2400, 1560, 'Overview: needs you vs just happened')],
          },
        ],
      },
      {
        kind: 'pairs',
        title: 'Complexity handled',
        items: [
          ['19 scenario areas, 8 principles', '“Humans control change” and “Every claim has evidence” were used to test every layout.'],
        ],
      },
      {
        kind: 'outcome',
        title: 'Outcome',
        outcome: {
          tag: 'Live since 1 Oct 2026 · v0.4',
          tiles: [
            { n: '22', label: 'sign-ups in 90 days', source: 'Admin dashboard · 90 days' },
            { n: '15', label: 'workspaces created', source: 'Admin dashboard · 90 days' },
            { n: '6', label: 'trials started', source: 'Admin dashboard · 90 days' },
            { n: '90%', label: 'review items accepted', source: 'Admin dashboard · 30 days' },
          ],
          method:
            'Bracket’s admin dashboard, 90 days to 4 Nov 2026, including my own test account. Honest read: the dashboard counts 1 of the 15 workspaces as active, and no trial has converted to paid yet — onboarding is the next problem to solve.',
          callouts: [
            {
              label: 'What I suspect · Hypothesis, not a finding',
              text: '15 workspaces were created, but only 4 Gmail accounts were connected and nobody finished the tour. My suspicion — not yet verified — is that Bracket asks for setup before it shows any value: people have to connect a source before they see a single detected decision.',
            },
            {
              label: 'How I’d investigate, then test · Planned',
              text: 'First, find out where people stop: replay the 14 sandbox sessions to see where the tour is abandoned, and talk to five people who created a workspace but never connected a source. If setup is the blocker, test a Gmail-first start that surfaces one real decision in the first session. Measure: share of new workspaces that review one decision in their first week.',
            },
          ],
        },
      },
    ],
    tile: { eyebrow: 'Bracket · AI memory for small teams', stat: { n: '#9', label: 'On Product Hunt' }, pills: [{ text: 'Live · v0.4', tone: 'live' }, { text: '90% of review items accepted', tone: 'line' }], role: 'Founder & product designer · 2026' },
    card: { result: 'Live · v0.4', line: 'An AI memory people can trust.', meta: 'Independent · Live' },
    myCall: 'I ruled out auto-applying AI-detected changes: nothing changes without one deliberate click, until real accept rates earn automation category by category.',
    next: 'darpan',
  },
  {
    slug: 'harman-kardon',
    num: '03',
    tier: 'deep',
    name: 'Harman Kardon',
    title: 'Making sound you can see.',
    accent: 'you can see.',
    summary:
      'One Audio, a connected multi-device audio experience for Harman Kardon — one app across five in-car display formats. Showcased in HARMAN’s AutoOne cockpit at CES 2024, then shipped in BMW and Subaru vehicles.',
    facts: [
      ['Role', 'Associate Experience Designer, HARMAN'],
      ['Year', '2024'],
      ['Scope', '3 cars · 5 display formats · 15-step demo'],
      ['Status', 'CES 2024 · shipped in BMW, Subaru'],
    ],
    brief: {
      problem: 'Premium audio hardware is invisible, and CES visitors get about six noisy minutes in the car.',
      did: 'Made seats, moods and light the interface, and wrote rules so one app reflows to five in-car displays.',
      result: { n: '65%', label: 'faster device setup in prototype usability testing', source: 'Prototype validation · ~2,000 US participants' },
    },
    cover: { wide: wide('oa-hero', 1920, 1080, 'One Audio home screen with Seatsonic: seats rendered in 3D with their speakers'), gauge: { n: '65%', label: 'Faster setup', fill: 65 } },
    sections: [
      {
        kind: 'lede',
        title: 'The problem',
        text: 'A 15-step guided demo of 5 minutes 40 seconds, on three cars and five display formats, for visitors who can barely hear the sound they’re meant to judge.',
      },
      {
        kind: 'list',
        title: 'My contribution',
        items: [
          'Treated the guided demo as the user journey, giving each of its 15 steps a 10–30 second time budget.',
          'Designed Home, Media, Mood, Sound and System, and the adaptation rules that let one app reflow to five display formats.',
          'Reviewed every build side by side with the design and logged pixel-level fixes through to production.',
          'Ran the prototype validation with a UX researcher: about 2,000 participants in the US.',
        ],
      },
      {
        kind: 'leadership',
        title: 'How I led the work',
        items: [
          ['Turned a demo into a journey', 'Treated the 15-step CES demo as the user journey, with a 10–30 second budget for every step.'],
          ['Designed for scale, not per car', 'Wrote adaptation rules so one app reflowed across five display formats on three cars.'],
          ['Validated at scale', 'Ran prototype validation with about 2,000 US participants alongside a UX researcher.'],
          ['Owned quality to production', 'Reviewed every build against the design, logging pixel-level fixes through to production.'],
        ],
      },
      {
        kind: 'decisions',
        title: 'Key decisions',
        items: [
          {
            label: 'Decision 01',
            title: 'Rules, not redesigns.',
            context: 'Three cars, five display formats, one design team and a fixed CES date.',
            rejected: ['A separate layout per car and display', 'Five redesigns to build, QA and keep in sync before the show.'],
            chosen: ['Adaptation rules', 'Background and UI scale separately and anchor to stage positions, so one app reflows to every screen.'],
            tradeoff: 'Less per-car polish, in exchange for one consistent experience that shipped on time.',
            shots: [wide('oa-system', 1920, 1080, 'One app reflowed across display formats')],
          },
          {
            label: 'Decision 02',
            title: 'Light that listens, predictably.',
            context: 'Cabin light had to react to the music on demo hardware, every time, in front of visitors.',
            rejected: ['Real-time generated light', 'Unpredictable on demo hardware.'],
            chosen: ['Pre-rendered light video driven by music data', 'Five themes on two mechanisms: speed follows amplitude, layers follow beats.'],
            tradeoff: 'Less generative, but cinematic and reliable on the show floor.',
            shots: [wide('oa-lighting', 2400, 1625, 'Light themes driven by music data')],
          },
        ],
      },
      {
        kind: 'outcome',
        title: 'Outcome',
        outcome: {
          tag: 'Prototype usability validation (not measured at CES)',
          gauge: [
            { n: '65%', label: 'Faster setup', fill: 65, source: 'Prototype usability validation' },
            { n: '+13%', label: 'Multi-device use', fill: 13, source: 'Prototype usability validation' },
            { n: '4.2', label: 'Satisfaction / 5', fill: 84, source: 'Prototype rating' },
          ],
          method:
            'All three numbers come from prototype usability validation with about 2,000 participants in the US, which I ran with a UX researcher — not production analytics. CES 2024 was a showcase, listed as exposure rather than a measured result; the whole app later shipped in BMW and Subaru vehicles.',
        },
      },
      {
        kind: 'pairs',
        title: 'What I’d do next',
        items: [
          ['Measure it in production', 'Now that One Audio ships in BMW and Subaru vehicles, I would check whether faster setup holds outside the lab.'],
        ],
      },
    ],
    tile: { eyebrow: 'One Audio · Harman Kardon · HARMAN', stat: { n: '65%', label: 'Faster setup · prototype test' }, pills: [{ text: 'Shipped in BMW & Subaru', tone: 'live' }, { text: 'Shown at CES 2024', tone: 'line' }], role: 'Associate Experience Designer · 2024' },
    card: { result: '', line: '65% faster device setup in prototype usability testing.', meta: 'CES 2024 · Shipped in BMW and Subaru vehicles' },
    myPart: 'I treated the 15-step CES demo as the user journey, wrote the adaptation rules that let one app reflow across five in-car display formats, and ran the ~2,000-participant validation with a UX researcher.',
    next: 'plug',
  },
  {
    slug: 'relayos',
    num: '07',
    tier: 'concept',
    name: 'RelayOS',
    title: 'One voice note to recover a delayed order.',
    accent: 'delayed order.',
    summary:
      'A concept for Indian manufacturers. When an order slips, the owner sends one WhatsApp voice note. RelayOS calls the supplier, transporter and floor in their own languages, connects what each says, and sends back one recovery plan to approve.',
    facts: [
      ['Type', 'Concept · not shipped'],
      ['Surfaces', 'WhatsApp, phone calls, web app'],
      ['Languages', 'Hindi, Tamil, Telugu, English'],
      ['Scope', '46 screens · 5 prototype flows · full handoff'],
    ],
    brief: {
      problem: 'One late order means twenty phone calls in three languages, and no clear answer.',
      did: 'Designed voice AI that calls everyone in their own language and returns one plan for the owner to approve.',
      result: { n: 'Concept', label: '46 screens, 5 prototype flows and a full engineering handoff', source: 'Not shipped · not validated with users' },
    },
    cover: { wide: wide('relay-run', 1440, 1261, 'Live run view: order map, calls and the decision') },
    sections: [
      {
        kind: 'lede',
        title: 'The problem',
        text: 'The supplier knows the material, the transporter knows the truck, the floor knows the capacity — and they speak Tamil, Hindi and Telugu. Promises are made on calls and forgotten, and the owner translates all day.',
      },
      {
        kind: 'steps',
        title: 'How it works',
        steps: [
          ['Tell it', 'A voice note, or a risk alert from a check-in call'],
          ['It calls', 'Supplier in Tamil, transporter in Hindi, dispatch in Telugu'],
          ['You decide', 'One message: cause, who promised what, one decision'],
          ['It follows through', 'Checks in as each promise comes due; re-plans on a slip'],
        ],
      },
      {
        kind: 'leadership',
        title: 'How I led the work',
        items: [
          ['Set the trust rules', 'Says it is an AI on every call, only calls approved contacts, and keeps a full record of every call.'],
          ['Kept money with the owner', 'The AI never agrees a price: every money decision waits for the owner’s tap.'],
          ['Designed for real constraints', 'WhatsApp’s three-button limit, Indic scripts up to 40% longer, and offline and error states for every surface.'],
          ['Handed off completely', '46 screens, 5 prototype flows and a full engineering handoff.'],
        ],
      },
      {
        kind: 'decisions',
        title: 'Key decisions',
        items: [
          {
            label: 'Decision 01',
            title: 'The owner never leaves WhatsApp.',
            context: 'Owners run the business from their phone; their suppliers and transporters won’t install anything.',
            rejected: ['A new app or dashboard to learn', 'Adds forms and data entry; it isn’t a CRM.'],
            chosen: ['WhatsApp voice notes in, one message out', 'A voice note starts a run; the plan comes back with Approve, Reject or Call me.'],
            tradeoff: 'Designed around WhatsApp’s limits: 3 reply buttons of 20 characters, and templates outside the 24-hour window.',
            shots: [phone('relay-voice', 'Owner reports a delay by voice note'), phone('relay-plan', 'Recovery plan and approval')],
          },
          {
            label: 'Decision 02',
            title: 'Money always comes to the owner.',
            context: 'The transporter asks ₹800 extra for a Thursday pickup.',
            rejected: ['Let the AI agree prices', 'An AI committing money on the owner’s behalf breaks trust immediately.'],
            chosen: ['One decision, with the consequence spelled out', '“Approve ₹800 extra? If you reject, the earliest pickup is Monday and the order ships 3 days late.”'],
            tradeoff: 'Every money decision waits for a tap — and no reply means it waits, reminds once, then holds.',
            shots: [wide('relay-run', 1440, 1261, 'Live run view with order map, calls and decision')],
          },
        ],
      },
      {
        kind: 'pairs',
        title: 'Trust rules, designed in',
        items: [
          ['Says it’s an AI on every call', '“I’m RelayOS, an AI assistant calling for Kaveri Fabricators. This call is recorded.”'],
          ['Only calls approved contacts', 'Contacts get a forwarded intro from the owner first, and can opt out with one word.'],
          ['Full record of every call', 'Recordings and transcripts in the original language, with an English translation.'],
        ],
      },
      {
        kind: 'pairs',
        title: 'Built for the real constraints',
        items: [
          ['Indic scripts', 'Tamil and Telugu run up to ~40% longer, so every text box wraps and nothing truncates mid-word.'],
          ['Every state', 'Loading, empty, error and offline specified for every surface, plus 6 branches and 4 error flows.'],
        ],
      },
      {
        kind: 'image',
        title: 'The journey, end to end',
        shot: wide('relay-journey', 2400, 902, 'Journey map across owner, RelayOS, supplier, transporter and dispatch'),
        caption: 'From the owner’s first “hi” to a shipped order and the next morning’s digest — owner, RelayOS, supplier, transporter and dispatch.',
      },
      {
        kind: 'results',
        title: 'Validation',
        status: { label: 'Status', text: 'Concept — not shipped and not yet tested with owners. No outcome numbers are claimed.' },
        listLabel: 'What I will measure',
        items: [
          'Share of delayed orders recovered before the due date',
          'Owner effort per recovery (target: one voice note and one tap)',
          'Calls answered vs. escalated to a person',
          'Opt-outs per 100 contacts',
        ],
      },
    ],
    tile: { eyebrow: 'RelayOS · Voice AI for manufacturers', stat: { n: '46', label: 'Screens · full handoff' }, pills: [{ text: 'Concept · not shipped', tone: 'draft' }, { text: 'Hindi · Tamil · Telugu', tone: 'line' }], role: 'Independent concept' },
    card: {
      result: '',
      line: 'Voice AI that recovers a delayed order from one WhatsApp voice note — calling suppliers, transporters and the floor in their own languages.',
      meta: 'Concept — not shipped',
    },
    myCall: 'I kept the owner inside WhatsApp and ruled that the AI never agrees a price — every money decision waits for the owner’s tap.',
    next: 'tello',
  },
  {
    slug: 'plug',
    num: '04',
    tier: 'design',
    name: 'Plug',
    title: 'Every overpayment, recovered.',
    accent: 'recovered.',
    summary:
      'An AI recovery platform for finance teams, in design. Plug checks every payment for duplicate payments and unused vendor credits, explains each finding with its evidence, and recovers the money from the vendor only after a person approves. It charges 15% of what comes back, and nothing if nothing does.',
    facts: [
      ['Role', 'Founder & product designer'],
      ['Worked with', 'AI agents for product, architecture, engineering, QA and content'],
      ['Year', '2026'],
      ['Status', 'In design · launching 14 Jan 2027'],
    ],
    brief: {
      problem: 'Industry estimates put 0.8–2% of annual payments in error, and recovery audits typically take 4–6 months and keep 25–50% of what they find.',
      did: 'Designed the whole product: onboarding, findings that explain themselves, a four-way decision, vendor recovery, bank-verified fees and every failure state.',
      result: { n: '39', label: 'desktop screens across 7 flows, with loading, empty, error and partial-data states', source: 'Figma · not built or tested yet' },
    },
    cover: { wide: wide('plug-overview', 1440, 900, 'Plug overview: money found, waiting for a decision, with vendors and recovered, plus the tasks that need you') },
    sections: [
      {
        kind: 'lede',
        title: 'The problem',
        text: 'Duplicate payments and unused vendor credits hide in thousands of transactions, and finance teams rarely have time to look. The real design problem was trust: an AI that finds money and writes to your vendors has to prove every claim before anyone lets it act.',
      },
      {
        kind: 'list',
        title: 'My role and scope',
        items: [
          'Founder and product designer, working with AI agents that covered product management, architecture, engineering, QA and content. I owned the user journeys, interface design, product design system and interaction states.',
          'Framed five roles (controller, CFO, founder, AP specialist and the vendor’s AR contact) and a nine-stage journey from free leak check to fee paid — as hypotheses for usability testing.',
          'Mapped the finding lifecycle in FigJam: 15 states from “to review” to “fee paid”, and four flows including disconnected and partial data.',
          'Designed 39 desktop screens: onboarding, findings, decisions, recovery, fees, settings, failure states, and company groups in USD and INR.',
        ],
      },
      {
        kind: 'leadership',
        title: 'How I led the work',
        items: [
          ['Owned the whole product', 'Journeys, information architecture, interface, design system and every state: 39 screens across 7 flows.'],
          ['Designed for trust first', 'Every finding answers how much, why, how sure and what next, and no vendor is contacted without approval.'],
          ['Framed the research', 'Five roles and a nine-stage journey, written as hypotheses for the first usability test.'],
          ['Worked with an AI team', 'Worked with AI agents covering product, architecture, engineering, QA and content.'],
        ],
      },
      {
        kind: 'steps',
        title: 'How it works',
        steps: [
          ['Share', 'Read-only connection or uploaded exports'],
          ['Detect', 'Every payment checked; findings ranked by value'],
          ['Decide', 'Approve, reject, ask Plug or dispute'],
          ['Recover', 'Plug contacts the vendor; the fee waits until the money is verified'],
        ],
      },
      {
        kind: 'image',
        title: 'Information architecture',
        shot: wide('plug-flow-ia', 1428, 1663, 'Plug information architecture'),
        caption: 'Overview, findings, recoveries, statements, data sources and settings, with onboarding outside the main navigation and an inbox for tasks assigned to you.',
      },
      {
        kind: 'image',
        title: 'The finding lifecycle',
        shot: wide('plug-flow-lifecycle', 2400, 786, 'State diagram of a finding from to review to fee paid'),
        caption: '15 states from “to review” to “fee paid”: questions, rejections, disputes, approvals over the threshold, vendor negotiation, the 14-day check and on-hold.',
      },
      {
        kind: 'decisions',
        title: 'Key decisions',
        items: [
          {
            label: 'Decision 01',
            title: 'Every finding answers four questions.',
            context: 'A controller’s first question is whether a finding is real or a false alarm. An AI that only lists amounts pushes the checking back onto them.',
            rejected: ['A list of flagged transactions', 'Amounts without proof get ignored, or re-checked by hand.'],
            chosen: ['How much, why, how sure, what next', 'Each finding shows the amount, the evidence side by side, Plug’s confidence and the recommended step.'],
            tradeoff: 'Longer pages, in exchange for findings people can act on without redoing the work.',
            shots: [wide('plug-finding', 1440, 1347, 'Finding detail: two payments for the same invoice matched side by side, why Plug is confident, the evidence and the decision panel')],
          },
          {
            label: 'Decision 02',
            title: 'Four decisions, not two.',
            context: 'Approve or reject forces a choice when someone is only unsure, or disagrees with the amount.',
            rejected: ['Approve or reject', 'Doubt turns into a rejection, and the reason is lost.'],
            chosen: ['Approve, reject with a reason, ask Plug, or dispute', 'Each shows its consequence, including the fee, before you commit. Above a threshold (default $10,000) an approver decides.'],
            tradeoff: 'More choices on screen, in exchange for fewer wrong rejections and a reason for every one.',
            shots: [wide('plug-approver', 1440, 1234, 'Approver view of a claim over the threshold')],
          },
          {
            label: 'Decision 03',
            title: 'No fee until the money reaches you.',
            context: 'Plug is paid 15% of what it recovers, so the moment money “counts” decides whether customers trust the bill.',
            rejected: ['Bill when the vendor agrees', 'A vendor’s promise is not money in your bank.'],
            chosen: ['Bill after it lands, then a 14-day check', 'A refund counts when it reaches your bank; a credit only when it is used on a paid invoice. Then 14 days to confirm or dispute, itemised monthly.'],
            tradeoff: 'Plug waits longer to be paid, in exchange for a fee nobody has to argue about.',
            shots: [wide('plug-statement', 1440, 1124, 'Monthly statement with the fee broken down per finding')],
          },
        ],
      },
      {
        kind: 'gallery',
        title: 'Flow · Sign up and connect',
        text: 'From a free leak check to the first findings. Every branch has somewhere to go: an unverified email, access denied, invalid files and partial data.',
        flow: { shot: wide('plug-flow-signup', 2400, 417, 'Sign-up and connect flow'), caption: 'Sign up and connect, as mapped in FigJam.' },
        shots: [
          screen('plug-o1-signup', 900, 'Sign up for a free leak check'),
          screen('plug-o2-connect', 900, 'Connect accounting data, read-only'),
          screen('plug-o3-upload', 900, 'Upload files and check data coverage'),
          screen('plug-o4-running', 900, 'Leak check running — leave and come back'),
        ],
      },
      {
        kind: 'gallery',
        title: 'Flow · Review and decide',
        text: 'Findings arrive ranked by value. Each decision states its consequence before you commit, and the recovery agreement is signed once, at the first approval.',
        flow: { shot: wide('plug-flow-decide', 2270, 776, 'Review and decide flow'), caption: 'Review and decide, as mapped in FigJam.' },
        shots: [
          screen('plug-b2-list', 1108, 'Findings, sorted by value'),
          screen('plug-b3-selected', 1108, 'Two findings selected: the fee is shown before approving'),
          screen('plug-c1-agreement', 1347, 'First approval: sign the recovery agreement once'),
          screen('plug-c2-ask', 959, 'Ask Plug: a question thread on the finding'),
          screen('plug-c4-reject', 1347, 'Reject with a reason, so Plug learns'),
          screen('plug-c5-dispute', 1347, 'Dispute the amount or the evidence'),
          screen('plug-c6-after', 900, 'After approval: what happens now'),
        ],
      },
      {
        kind: 'gallery',
        title: 'Flow · Recover, verify and pay',
        text: 'Plug writes to the vendor, follows up on day 7, 14 and 21, negotiates partial offers, and only bills once the money is matched in the bank or ledger and the 14-day check has passed.',
        flow: { shot: wide('plug-flow-recover', 2143, 963, 'Recovery to fee flow'), caption: 'Recovery to fee, as mapped in FigJam.' },
        shots: [
          screen('plug-d1-recoveries', 1067, 'Recoveries by stage'),
          screen('plug-d2-vendor-disputed', 1116, 'Vendor disputed: Plug needs you'),
          screen('plug-g5-offer', 900, 'Vendor final offer below the claim: accept or refuse'),
          screen('plug-d3-arrived', 1020, 'Refund arrived: the 14-day check'),
          screen('plug-d5-pay', 941, 'Pay the fee'),
          screen('plug-d6-notifications', 900, 'Notifications'),
        ],
      },
      {
        kind: 'gallery',
        title: 'States, designed rather than left over',
        text: 'Loading, empty, errors, partial data and disconnected accounts each say what happened and what to do next.',
        flow: { shot: wide('plug-flow-partial', 2057, 676, 'Disconnected and partial data flow'), caption: 'Disconnected and partial data, as mapped in FigJam.' },
        shots: [
          screen('plug-f1-loading', 900, 'Findings: loading'),
          screen('plug-f2-nothing', 900, 'Findings: nothing needs a decision'),
          screen('plug-f3-running', 900, 'Findings: first leak check still running'),
          screen('plug-f4-error', 900, 'Findings: could not load'),
          screen('plug-f5-limited', 928, 'Finding with limited evidence (partial data)'),
          screen('plug-f6-disconnected', 900, 'Data sources: disconnected account'),
          screen('plug-f7-none', 900, 'Recoveries: none yet'),
          screen('plug-f8-denied', 913, 'Connect: access not granted'),
          screen('plug-f9-row-errors', 900, 'Upload: row errors explained'),
        ],
      },
      {
        kind: 'gallery',
        title: 'Settings and permissions',
        text: 'Five roles — owner, admin, approver, reviewer and contributor — with a dollar threshold above which an approver must decide.',
        shots: [
          screen('plug-e1-sources', 900, 'Data sources'),
          screen('plug-e2-team', 900, 'Team and roles'),
          screen('plug-e3-threshold', 900, 'Approval threshold'),
          screen('plug-e4-notifs', 1079, 'Notification settings'),
        ],
      },
      {
        kind: 'gallery',
        title: 'Company groups, USD and INR',
        text: 'One workspace can hold several companies. Dashboards switch between USD and INR; claims and statements always stay in their original currency.',
        shots: [
          screen('plug-g1-all', 900, 'Overview across all companies, in USD'),
          screen('plug-g2-switcher', 900, 'Company switcher'),
          screen('plug-g3-inr', 900, 'Findings for an India company, in INR'),
          screen('plug-g4-statement-inr', 900, 'Statement in INR, with tax at 0%'),
          screen('plug-g6-companies', 900, 'Settings: companies and currency'),
        ],
      },
      {
        kind: 'pairs',
        title: 'Trust rules, designed in',
        items: [
          ['Read-only, always', 'Plug only reads accounting and bank data. It never pays, moves or edits money; vendors refund you directly.'],
          ['Nothing behind your back', 'No vendor is contacted without approval, and every message, reply and status change is on the timeline.'],
          ['Free until the first approval', 'The leak check and every finding are free to see. The recovery agreement is signed once, at the first approval.'],
        ],
      },
      {
        kind: 'results',
        title: 'Validation',
        status: { label: 'Status', text: 'In design — not built and not yet tested with users. The research is desk research, written as hypotheses for the first usability test. No outcome numbers are claimed.' },
        listLabel: 'What the first usability test will check',
        items: [
          'Can a controller tell a real finding from a false alarm?',
          'Does an approver trust the evidence enough to let Plug contact the vendor?',
          'Is the 15% fee clear before anyone commits?',
          'Do partial data and disconnected accounts make the next step obvious?',
        ],
      },
    ],
    tile: { eyebrow: 'Plug · AI overpayment recovery', stat: { n: '39', label: 'Screens · 7 flows' }, pills: [{ text: 'In design · launching 14 Jan 2027', tone: 'draft' }, { text: 'Paid only from what it recovers', tone: 'line' }], role: 'Founder & product designer · 2026' },
    card: {
      result: '',
      line: 'An AI that finds what a company overpaid its vendors and recovers it — and is only paid once the money is back.',
      meta: 'In design · launching 14 Jan 2027',
    },
    myPart: 'I owned the journeys, interface, design system and states — 39 screens and the finding lifecycle — working with AI agents for product, architecture, engineering and content.',
    next: 'bracket',
  },
];

// Final product screens from each project's Figma file (scripts/product-screens.mjs),
// added to every case study as a screen-by-screen gallery before its results.
const PRODUCT: Record<string, { key: string; title: string; text: string }[]> = {
  tello: [{ key: 'tello', title: 'The product, screen by screen', text: 'From the first question to an activated phone: plan cards, phone selection, cart and checkout, then camera scans for the IMEI, SIM and PIN.' }],
  'bang-olufsen': [{ key: 'bang-olufsen', title: 'The product, screen by screen', text: 'The production design: Beosonic and its AI tuning, Sound Focus and QR sign-in, with the media, radio and Beoscapes around them.' }],
  'harman-kardon': [
    { key: 'harman-kardon', title: 'The product, screen by screen', text: 'The final app across Home, Media, Mood, Sound and System.' },
    { key: 'harman-kardon-formats', title: 'One app, every display', text: 'The same screens reflowed by the adaptation rules to wide, passenger and tablet displays, with no per-car redesign.' },
  ],
  bracket: [{ key: 'bracket', title: 'The product, screen by screen', text: 'From connecting a source to reviewing a change: every screen keeps the source next to what the AI concluded.' }],
  darpan: [{ key: 'darpan', title: 'The product, screen by screen', text: 'The whole loop on a phone: idea, script, coached take, take report and a finished reel.' }],
  relayos: [{ key: 'relayos', title: 'The product, screen by screen', text: 'The owner stays in WhatsApp; the web app shows the full run for anyone who wants the detail.' }],
};
for (const c of cases) {
  const extra = (PRODUCT[c.slug] ?? [])
    .map((p) => ({ kind: 'gallery' as const, title: p.title, text: p.text, shots: (SCREENS as Record<string, Shot[]>)[p.key] ?? [] }))
    .filter((g) => g.shots.length);
  if (!extra.length) continue;
  const at = c.sections.findIndex((s) => s.kind === 'outcome' || s.kind === 'results');
  c.sections.splice(at < 0 ? c.sections.length : at, 0, ...extra);
}

// What I built myself, with Claude Code, on the products that are live.
const BUILD: Record<string, [string, string][]> = {
  bracket: [
    ['Built end to end', 'I designed and built Bracket myself with Claude Code: the frontend, the backend, the AI that reads email and Slack threads, and deployment.'],
    ['Live and measured', 'Live at use-bracket.com since 1 Oct 2026 (v0.4). I track sign-ups, workspaces, connected sources and how many AI suggestions people accept: 90% over the last 30 days.'],
    ['A real product over a good demo', 'The impressive demo was auto-applying every change. I shipped one-click review instead; automation has to earn its way in from real accept rates.'],
    ['What the data changed', 'Only 1 of 15 workspaces is active and nobody finished the tour, so the next build is onboarding, not more features.'],
  ],
  darpan: [
    ['Built end to end', 'I designed and built DarpanAI myself with Claude Code: the app, the AI director that plans shots, coaches and scores takes, the automatic edit, and deployment.'],
    ['Live and measured', 'Live at darpan-ai.com since October 2026. I measure the whole loop: 152 scripts → 266 takes → 32 finished reels, from 65 creators, 6 of them on Pro.'],
    ['Quality made measurable', 'Every take is scored out of 10 on filler words, speed (130–150 words a minute), pauses and light, so a “good take” is a number, not a feeling.'],
    ['What the data changed', 'Only 2 creators recorded a take in the latest week, so the next build is a guided second reel, not more editing features.'],
  ],
};
for (const c of cases) {
  const items = BUILD[c.slug];
  if (!items) continue;
  const at = c.sections.findIndex((s) => s.kind === 'leadership');
  c.sections.splice(at < 0 ? 1 : at, 0, { kind: 'build', title: 'How I built it', items });
}

export const getCase = (slug?: string) => cases.find((c) => c.slug === slug);

export const home = {
  meta: [
    ['Role', 'Experience Designer II, Verizon'],
    ['Before', 'HARMAN, 2022–2025'],
    ['Focus', 'AI, conversational, in-car'],
    ['Experience', '4.5+ years'],
  ] as [string, string][],
  sub: 'Experience Designer II at Verizon, previously HARMAN. 4.5+ years connecting design, engineering and business: agentic AI measured in A/B tests, in-car audio shipped in Hyundai, Skoda, BMW and Subaru vehicles, and my own AI products with paying users.',
  stats: [
    { n: '+7%', label: 'conversion on tello.ai', source: 'A/B test · 2,400 users', to: 'tello' },
    { n: '−40%', label: 'in-car audio interaction time', source: 'In-car prototype · 98 participants', to: 'bang-olufsen' },
    { n: 'CES', label: 'Harman Kardon One Audio, then BMW and Subaru', source: 'Shown at CES 2024 · shipped', to: 'harman-kardon' },
    { n: '0→1', label: 'DarpanAI, live with paying users', source: 'Live since Oct 2026', to: 'darpan' },
  ],
  cards: {
    tello: [tall('tello-plans', ''), tall('tello-phones', ''), tall('tello-scan', ''), tall('tello-pin', '')],
    darpan: [phone('darpan-plan', ''), phone('darpan-report', ''), phone('darpan-ready', '')],
  },
  principles: [
    ['Business', 'I start from the number that matters.', 'Every case study says what moved, and how it was measured.'],
    ['Technology', 'I design inside real constraints.', 'WhatsApp’s button limits, five in-car displays, Indic scripts 40% longer.'],
    ['Execution', 'I see work through to the build.', 'tello.ai’s plan selection is live on Total Wireless; I reviewed every One Audio build through to production; DarpanAI and Bracket are live with users.'],
  ] as [string, string, string][],
};

export const about = {
  bio: [
    'I’m a product designer with 4.5+ years of shipping AI, conversational and in-car products — at Verizon today, and at HARMAN before that.',
    'At Verizon I design tello.ai, the AI assistant on Total Wireless. I pushed for a guided agent instead of an open chat; in the team’s A/B test conversion rose 7%, and it is now live. I own UX and the design system on my team, and guide two junior designers.',
    'At HARMAN I designed in-car audio for Bang & Olufsen and Harman Kardon that now ships in Hyundai, Skoda, BMW and Subaru vehicles — tested in the car and with prototypes before launch.',
    'Outside work I design and build my own AI products end to end with Claude Code: frontend, backend, AI and deployment. Bracket (use-bracket.com) reached #9 on Product Hunt, and DarpanAI (darpan-ai.com) has paying users.',
    'I work best where design meets engineering: writing the rules, specifying every state and reviewing builds until they match. Based in Hyderabad (IST, GMT+5:30), and open to on-site, hybrid and remote roles.',
  ],
  details: [
    ['Location', 'Hyderabad, India'],
    ['Time zone', 'IST (GMT+5:30)'],
  ] as [string, string][],
  title: 'I care about why it matters, how it’s built, and whether it ships.',
  accent: 'ships.',
  paragraphs: [
    profile.summary,
    'At Verizon I design agentic AI that is judged by conversion. At HARMAN I designed in-car experiences for Harman Kardon, Hyundai and Bang & Olufsen — work that has to hold up at arm’s length, across five displays, in a moving car.',
    'On my own I build AI products end to end: Bracket is live in v0.4, DarpanAI is an AI video director that 65 creators signed up for in its first two weeks, RelayOS is a voice-AI concept for Indian manufacturers, and Plug, an AI that recovers overpayments for finance teams, is in design.',
    'At Verizon I own UX and design-system work on my team, and for about eight months I have guided two junior designers: reviewing their work and setting what to design and how.',
    'I work closest with engineers and partners where design meets the build. On One Audio I reviewed every build side by side with the design and logged fixes through to production. With Bang & Olufsen, each section of the design was approved with them before it moved on, and testing in the car fed six fixes back into the spec. On RelayOS I specified loading, empty, error and offline states for every surface, so engineering never had to guess.',
  ],
  disagreement: {
    where: 'Audio by Bang & Olufsen · Hyundai, Skoda · HARMAN',
    title: 'Testing both options instead of arguing for one',
    paragraphs: [
      'On the Audio by Bang & Olufsen experience, an engineer wanted to keep the traditional equaliser: familiar, technically straightforward and precise. My concern was that layers of settings add cognitive load when a driver needs a quick adjustment.',
      'Rather than argue over visual preferences, I proposed evaluating both approaches against the same tasks: find a setting, adjust the sound, return to the main screen. The team agreed to prototype a simpler gesture-based control while keeping access to advanced controls.',
      'What I took from it: disagreements become productive when the team weighs user outcomes and technical constraints together, instead of defending individual solutions.',
    ],
  },
  employment: [
    {
      role: 'Experience Designer II',
      company: 'Verizon India',
      logo: 'verizon',
      dates: 'March 2025 – Present',
      start: '2025-03',
      end: null,
      place: 'Hyderabad',
      bullets: [
        'Designing tello.ai, the AI assistant on Total Wireless.',
        'Proposed a guided agent instead of an open chat, and designed its conversation, stepper and plan cards.',
        'In the team’s 4-week A/B test with 2,400 users: conversion +7%, plan selection 5× faster, CSAT +12%. Now live.',
        'Prototyped a conversational phone activation flow that replaces a 12+ screen form with camera scanning.',
        'Own UX and design-system work on my team; have guided two junior designers for about eight months.',
      ],
    },
    {
      role: 'Experience Designer',
      company: 'Harman International India',
      logo: 'harman',
      dates: 'February 2024 – February 2025',
      start: '2024-02',
      end: '2025-02',
      place: 'Bengaluru',
      bullets: [
        'Designed in-vehicle audio for Audio by Bang & Olufsen: Beosonic feel-based sound control, AI sound tuning and QR sign-in.',
        'Shipped in Hyundai and Skoda vehicles.',
        'Aligned with Bang & Olufsen in a 2-day workshop and had each section approved with them.',
        'Resolved an equaliser disagreement by testing both options: with 98 participants in the car, the gesture model cut interaction time 40% and driver distraction 10%.',
        'In-car testing with live sound and light fed six fixes into the spec.',
      ],
    },
    {
      role: 'Associate Experience Designer',
      company: 'Harman International India',
      logo: 'harman',
      dates: 'February 2022 – February 2024',
      start: '2022-02',
      end: '2024-02',
      place: 'Bengaluru',
      bullets: [
        'Designed One Audio, a connected multi-device audio app for Harman Kardon, shown in HARMAN’s AutoOne cockpit at CES 2024.',
        'Shipped in BMW and Subaru vehicles.',
        'Wrote adaptation rules so one app reflowed across five in-car display formats on three cars.',
        'Ran prototype validation with about 2,000 US participants alongside a UX researcher: 65% faster device setup, +13% multi-device use, 4.2/5.',
        'Reviewed every build against the design through to production.',
      ],
    },
  ] as { role: string; company: string; logo: 'verizon' | 'harman'; dates: string; start: string; end: string | null; place: string; bullets: string[] }[],
  experience: [
    ['2025 – Now', 'Experience Designer II', 'Verizon', 'Hyderabad'],
    ['2024 – 2025', 'Experience Designer', 'HARMAN International', 'Bengaluru'],
    ['2022 – 2024', 'Associate Experience Designer', 'HARMAN International', 'Bengaluru'],
  ] as [string, string, string, string][],
  independent: [
    ['bracket', 'An AI memory people can trust', 'Live since Oct 2026'],
    ['darpan', 'An AI video director in your pocket', 'Live · 6 paying creators'],
    ['relayos', 'Voice AI that recovers delayed orders', 'Not shipped'],
    ['plug', 'AI that recovers overpayments to vendors', 'In design'],
  ] as [string, string, string][],
  habits: [
    ['One Audio', 'Design for the real moment of use', 'At CES, the demo script was the user journey.'],
    ['tello.ai', 'Write the conversation first', 'Script the turns before drawing a screen.'],
    ['Bracket', 'Humans control change', 'AI proposes; people decide. Always with receipts.'],
    ['One Audio', 'Shipping is a design job', 'Review every build side by side, down to the pixel.'],
  ] as [string, string, string][],
  education: ['2018 – 2022', 'B.Tech, Electrical & Electronics Engineering', 'United College of Engineering & Research, Prayagraj'],
};

export const resume = {
  headline: 'Product Designer | AI, Conversational & Automotive UX',
  roles: [
    {
      role: 'Experience Designer II · Verizon',
      when: '2025 – Present · Hyderabad',
      bullets: [
        'Proposed a guided agent instead of an open chat for tello.ai, Total Wireless’s AI assistant; wrote the conversation before any screen, then designed its stepper and plan cards. In the team’s 4-week A/B test with 2,400 users, conversion rose 7%, plan selection became 5× faster (15 → 2.8 min), CSAT rose 12% and drop-off fell 6%. Now live.',
        'Prototyped a conversational phone activation flow that replaces a 12+ screen form: camera scanning for IMEI, SIM number and plan PIN across three scan flows with 20+ states; presented it to leadership.',
        'Own UX and design-system work on my team; guide two junior designers, reviewing their work and setting direction.',
      ],
    },
    {
      role: 'Experience Designer · HARMAN International',
      when: '2024 – 2025 · Bengaluru',
      bullets: [
        'Designed in-vehicle audio for Audio by Bang & Olufsen — feel-based sound control (Beosonic), AI sound tuning and QR sign-in — shipped in Hyundai and Skoda vehicles.',
        'When an engineer wanted to keep the 3-layer equaliser, proposed testing both on the same tasks; with 98 participants in the car, the 1-layer gesture model cut interaction time 40% and distraction 10%, with 76% satisfaction.',
        'Aligned with Bang & Olufsen in a 2-day workshop and had each section approved with them; in-car testing with live sound and light fed six fixes into the spec.',
      ],
    },
    {
      role: 'Associate Experience Designer · HARMAN International',
      when: '2022 – 2024 · Bengaluru',
      bullets: [
        'Designed One Audio, a connected multi-device audio app for Harman Kardon, shown in HARMAN’s AutoOne cockpit at CES 2024 and shipped in BMW and Subaru vehicles; with a UX researcher, ran prototype validation with about 2,000 US participants: 65% faster device setup, +13% multi-device use and a 4.2/5 rating.',
        'Treated the 15-step CES demo as the user journey; wrote adaptation rules so one app reflowed across five in-car display formats on three cars, and reviewed every build against the design through to production.',
      ],
    },
  ],
  independent: [
    {
      role: 'Founder & Product Designer · DarpanAI (independent product)',
      when: '2026 – Present',
      bullets: [
        'Designed and launched an AI video director for creators in India that plans shots, coaches out loud in Hindi, scores takes and edits the reel.',
        'Launched in October 2026; within two weeks 65 creators signed up, 6 subscribed to Pro at ₹299/month and 32 reels were finished.',
      ],
    },
    {
      role: 'Founder & Product Designer · Bracket (independent product)',
      when: '2026 – Present',
      bullets: [
        'Designed and launched Bracket (live, v0.4; #9 on Product Hunt), an AI memory for freelancers and small teams: it detects scope, date and price decisions in email and Slack and asks a person before changing anything.',
        'Built a 53-component tokenised design system and 173 screens with clickable prototypes.',
      ],
    },
    {
      role: 'Product Designer · Plug and RelayOS (independent products)',
      when: 'Ongoing',
      bullets: [
        'Plug (in design, launching 14 Jan 2027): AI that recovers vendor overpayments only after a person approves; 39 screens across 7 flows, every state designed.',
        'RelayOS (concept): multilingual voice AI for manufacturers that never agrees a price without the owner; 46 screens and a full engineering handoff.',
      ],
    },
  ],
  skills: [
    ['AI', 'Conversational UX, Agentic AI, Human-AI interaction'],
    ['Product design', 'Interaction design, Information architecture, Prototyping, Automotive HMI, Voice UX, UX writing, 0-to-1'],
    ['Design systems', 'Design tokens, Component libraries, Accessibility'],
    ['Research', 'Usability testing, A/B testing, User interviews'],
    ['Tools', 'Figma, FigJam, Framer, Jira, Notion, Adobe Creative Suite, Procreate'],
  ] as [string, string][],
  education: 'B.Tech, Electrical & Electronics Engineering — United College of Engineering & Research, Prayagraj · 2018 – 2022',
};
