export const PROJECTS = {
  verca: {
    id: 'verca',
    title: 'Verca: Cover Studio',
    subtitle: 'Record clean singing covers without restarting the whole song after every mistake',
    metaLine: 'Apple Developer Academy (Graduate Showcase 2026) · 2026 · iOS',
    icon: './assets/images/projects/verca-icon.png',
    accentBg: '#f3d9eb',
    accentInk: '#5c164e',
    accentHex: '#F3D9EB',
    paletteNote: 'Vibrant studio plum, matching Verca’s expressive vocal-note identity.',
    links: [],
    metrics: [
      { label: 'Role', value: 'Product & Dev', sub: 'Team of 5 builders' },
      { label: 'Period', value: '2026', sub: 'Graduate Showcase' },
      { label: 'Team Size', value: '5', sub: 'iOS & Audio/ML' },
      { label: 'Tech Stack', value: '5 Frameworks', sub: 'AVFoundation, CoreML, Vision' },
      { label: 'Platform', value: 'iOS', sub: 'On-device processing' },
      { label: 'Status', value: 'Showcased', sub: 'Graduate Showcase #14' }
    ],
    preview: {
      screen: './assets/images/projects/verca-screen.jpg',
      screenAlt: 'Verca: Cover Studio preview cover interface',
      collageScreens: [
        './assets/images/projects/verca-transpose.png',
        './assets/images/projects/verca-range.png',
        './assets/images/projects/verca-pitch.png'
      ]
    },
    caseStudy: [
      {
        heading: 'Problem Statement',
        body: 'Aspiring song cover creators often spend hours re-recording an entire song from scratch whenever they miss a note, lose timing, or struggle with an original key outside their vocal range.'
      },
      {
        heading: 'Solution & Key Features',
        body: 'Verca helps creators fit any song to their vocal range with a quick guided test, separates vocals and instrumental on-device, overlays an interactive real-time piano roll and synced lyrics over the front camera, and splits recordings into phrase clips so singers can retake only missed lines with automatic comping and clean video export.'
      },
      {
        heading: 'Tech Stack & Team',
        body: 'Built on iOS using AVFoundation, CoreML, Vision, ShazamKit, and SwiftData by a 5-person team (Anita Rutmala, Athirah Naura Rahmawati, Ikzaaz Bakhtar Abdurrahman, Muhammad Muttakin, and Zildjian Vito Sulaiman).'
      }
    ],
    history: [
      { title: 'Graduate Showcase 2026', date: '2026', desc: 'Presented Verca: Cover Studio as Showcase #14.' },
      { title: 'On-Device Audio & Video Pipeline', date: '2026', desc: 'Integrated AVFoundation, CoreML, Vision, ShazamKit, and SwiftData.' }
    ],
    notes: [
      {
        title: 'Why per-phrase retakes?',
        author: 'Ikzaaz, Developer Team',
        body: 'One missed note shouldn’t erase a great take. Splitting by phrase lets creators fix only the line they missed.'
      },
      {
        title: 'On-device key fitting',
        author: 'Ikzaaz, Developer Team',
        body: 'Measuring vocal range upfront and transposing the backing track removes the biggest barrier for beginner cover creators.'
      }
    ]
  },

  rawi: {
    id: 'rawi',
    title: 'Rawi',
    subtitle: 'Interactive Malay wisdom & branching history for Grade 5–6 students',
    metaLine: 'Apple Developer Academy (Challenge 5) · 2026 · iPadOS',
    icon: './assets/images/projects/rawi-icon.webp',
    accentBg: '#f2dcdc',
    accentInk: '#502d32',
    accentHex: '#F2DCDC',
    paletteNote: 'Warm parchment blush, chosen to feel approachable for elementary learners.',
    links: [
      { label: 'Explore prototype', url: 'https://sketch.com/s/733a7055-220d-4dea-9211-103cfe6686e2', primary: true },
      { label: 'Source code', url: 'https://github.com/zildjianvitoo/poc-c5', primary: false }
    ],
    metrics: [
      { label: 'Role', value: 'PM & Lead UX', sub: 'Product, scope & UI/UX' },
      { label: 'Period', value: '2026', sub: 'Challenge 5 · 4 weeks' },
      { label: 'Team Size', value: '5', sub: 'PM/UX, Dev, Art' },
      { label: 'Target', value: 'Grade 5–6', sub: 'Ages 10–12 learners' },
      { label: 'Platform', value: 'iPadOS', sub: 'SwiftUI prototype' },
      { label: 'Status', value: 'PoC Built', sub: 'Interactive story + code' }
    ],
    preview: {
      screen: './assets/images/projects/rawi-screen.webp',
      screenAlt: 'Rawi interactive story interface on iPadOS',
      secondaryTitle: 'Branching Narrative',
      secondaryCopy: 'Padri War dilemmas paired with Gurindam Dua Belas moral reflection.'
    },
    caseStudy: [
      {
        heading: 'Problem & Learning Objective',
        body: 'Traditional Malay literary heritage like Gurindam Dua Belas is often taught through rote memorization, leaving Grade 5–6 students disconnected from its practical moral values. Our learning objective was to help students understand and apply Gurindam values—such as integrity, empathy, and consequence-awareness—by placing them inside a relatable historical dilemma.'
      },
      {
        heading: 'Evidence & Story Selection',
        body: 'Initial learner research showed that 10–12 year olds disengage from passive text blocks but respond strongly to agency and cause-and-effect. We selected the Padri War setting because its historical tensions naturally mirror the moral choices in Gurindam Dua Belas, and chose a branching interaction model so students experience the consequences of each decision rather than just reading a summary.'
      },
      {
        heading: 'Prioritization & Team Split',
        body: 'As Product & Project Manager and Lead UI/UX Designer, I scoped the MVP down from a multi-chapter anthology to one complete, high-polish branching chapter so the team could ship a testable iPadOS proof-of-concept within the challenge window. While I owned the PRD, user flows, wireframes, and interactive Sketch prototype, the engineering team built the SwiftUI branching engine and visual assets.'
      },
      {
        heading: 'Evaluation & Result',
        body: 'We evaluated the experience through moderated playtesting with target-age learners, observing comprehension of the moral dilemma and engagement with branching choices. Students were able to articulate why they picked specific paths; however, as a short-cycle PoC, long-term retention was not measured.'
      }
    ],
    history: [
      { title: 'Moderated Playtesting & PoC', date: '2026', desc: 'Validated branching comprehension and Padri War narrative pacing with learners.' },
      { title: 'Scope Prioritization', date: '2026', desc: 'Cut multi-chapter scope to 1 polished branching chapter to hit iPadOS PoC deadline.' },
      { title: 'Discovery & Curriculum Mapping', date: '2026', desc: 'Mapped Gurindam Dua Belas moral values to Grade 5–6 reading comprehension.' }
    ],
    notes: [
      {
        title: 'Why Padri War + Branching?',
        author: 'Ikzaaz, PM & Lead UX',
        body: 'Passive reading failed our learners. Branching choices turned abstract proverbs into concrete dilemmas with visible consequences.'
      },
      {
        title: 'Scoping the MVP',
        author: 'Ikzaaz, PM & Lead UX',
        body: 'Cutting 4 planned chapters down to 1 complete interactive arc kept engineering and illustration aligned on quality.'
      },
      {
        title: 'Team Delivery',
        author: 'Ikzaaz, PM & Lead UX',
        body: 'I led product direction, IA, and UI/UX; teammates delivered the SwiftUI state machine and custom Malay-inspired artwork.'
      }
    ]
  },

  buydee: {
    id: 'buydee',
    title: 'Buydee',
    subtitle: 'A judgment-free AI space to pause and reflect on impulse purchases',
    metaLine: 'Apple Developer Academy (Challenge 4) · 2026 · iOS',
    icon: './assets/images/projects/buydee-icon.webp',
    accentBg: '#e8ebcf',
    accentInk: '#373c1d',
    accentHex: '#E8EBCF',
    paletteNote: 'Calm sage-olive, designed to lower financial guilt during reflection.',
    links: [
      { label: 'Explore prototype', url: 'https://sketch.com/s/f6603f7a-4727-46f8-ae72-5c4bf961f9ad', primary: true },
      { label: 'Source code', url: 'https://github.com/zildjianvitoo/buydee', primary: false }
    ],
    metrics: [
      { label: 'Role', value: 'Lead UI/UX', sub: 'Research & interaction' },
      { label: 'Period', value: '2026', sub: 'Challenge 4 · 4 weeks' },
      { label: 'Team Size', value: '5', sub: 'Design & iOS Devs' },
      { label: 'Core Loop', value: 'Pause', sub: 'AI reflection + goals' },
      { label: 'Platform', value: 'iOS', sub: 'SwiftUI + AI chat' },
      { label: 'Status', value: 'Shipped MVP', sub: 'Prototype + GitHub' }
    ],
    preview: {
      screen: './assets/images/projects/buydee-screen.webp',
      screenAlt: 'Buydee home and savings goal interface',
      secondaryScreen: './assets/images/projects/buydee-chat.webp',
      secondaryAlt: 'Buydee AI reflection chat interface'
    },
    caseStudy: [
      {
        heading: 'Problem & Research Insight',
        body: 'Young adults who shop impulsively often abandon strict budgeting apps because those tools feel punitive and trigger guilt. Our user research showed that users do not want another spreadsheet telling them "no"—they need a brief, nonjudgmental pause before checkout to reconnect with their personal savings goals.'
      },
      {
        heading: 'Design Decision & Iteration',
        body: 'Instead of hard spending blocks, I designed an AI-guided reflection flow with warm, nonjudgmental prompts and positive reinforcement rewards when users choose to defer a purchase. In our second iteration, we softened the prompt copy from direct financial questioning ("Do you really need this?") to goal-oriented framing ("How does this fit your Japan trip goal?"), which reduced defensive reactions during testing.'
      },
      {
        heading: 'Role Split & Result',
        body: 'As Lead UI/UX Designer, I owned the user research synthesis, conversational UX flows, visual system, and Sketch prototype, while the iOS engineering teammates implemented the SwiftUI views, local persistence, and AI chat integration. The final build demonstrated a complete pause-reflect-reward loop ready for usability testing.'
      }
    ],
    history: [
      { title: 'Prompt Tone Iteration', date: '2026', desc: 'Shifted AI reflection copy from guilt-inducing questions to goal-aligned prompts.' },
      { title: 'iOS Engineering Handoff', date: '2026', desc: 'Delivered component specs and conversational states for SwiftUI implementation.' },
      { title: 'User Research Synthesis', date: '2026', desc: 'Identified shame/guilt as the #1 reason users churn from traditional budget trackers.' }
    ],
    notes: [
      {
        title: 'Nonjudgmental by design',
        author: 'Ikzaaz, Lead UI/UX',
        body: 'Research proved guilt causes app abandonment. Framing pauses around personal goals kept reflection supportive.'
      },
      {
        title: 'Rewarding the pause',
        author: 'Ikzaaz, Lead UI/UX',
        body: 'Celebrating a skipped impulse buy with visual goal progress gave users immediate positive feedback.'
      },
      {
        title: 'Design vs. Engineering',
        author: 'Ikzaaz, Lead UI/UX',
        body: 'I led research, UX writing, and Sketch UI; teammates built the SwiftUI app and AI chat backend.'
      }
    ]
  },

  scentcy: {
    id: 'scentcy',
    title: 'Scentcy',
    subtitle: 'Personalized fragrance discovery shaped by iterative TestFlight testing',
    metaLine: 'Apple Developer Academy (Challenge 3) · 2026 · iOS',
    icon: './assets/images/projects/scentcy-icon.webp',
    accentBg: '#cfe5f0',
    accentInk: '#203f50',
    accentHex: '#CFE5F0',
    paletteNote: 'Airy mist blue, evoking clean fragrance notes and calm exploration.',
    links: [
      { label: 'Explore prototype', url: 'https://sketch.com/s/81ebd70e-b600-4d66-af18-28543a7e63b3', primary: true },
      { label: 'Source code', url: 'https://github.com/zildjianvitoo/scentcy', primary: false }
    ],
    metrics: [
      { label: 'Role', value: 'Lead UI/UX', sub: 'Discovery & testing' },
      { label: 'Participants', value: '14', sub: 'User research interviews' },
      { label: 'TestFlight', value: '46', sub: 'Beta installs' },
      { label: 'Sessions', value: '130', sub: 'Logged TestFlight runs' },
      { label: 'Feedback', value: '53', sub: 'Submitted beta entries' },
      { label: 'Status', value: 'Beta Tested', sub: 'iOS TestFlight build' }
    ],
    preview: {
      screen: './assets/images/projects/scentcy-screen.webp',
      screenAlt: 'Scentcy fragrance discovery interface on iOS',
      secondaryTitle: 'Note-Based Matching',
      secondaryCopy: 'Translated complex perfumery jargon into mood & occasion cues.'
    },
    caseStudy: [
      {
        heading: 'Problem & Research',
        body: 'Buying fragrance online or in-store is overwhelming for everyday users who do not speak perfumery jargon (top/heart/base notes). Through interviews with 14 research participants, we found that shoppers describe scents by mood, weather, and occasion rather than chemical notes.'
      },
      {
        heading: 'TestFlight Evidence & Iteration',
        body: 'We shipped a TestFlight beta that reached 46 installs, generating 130 usage sessions and 53 structured feedback entries over the testing window. The strongest finding from beta feedback was that users dropped off when asked to pick abstract scent notes upfront. In response, I redesigned the onboarding quiz around relatable scenarios (e.g., "rainy morning" or "casual hangout"), which simplified first-time discovery.'
      },
      {
        heading: 'Result & Limitations',
        body: 'The iterative TestFlight loop validated that scenario-first filtering improved quiz completion in qualitative follow-ups. As a beta-stage Academy project, long-term purchase conversion was outside our measurement scope.'
      }
    ],
    history: [
      { title: 'TestFlight Beta Synthesis', date: '2026', desc: 'Analyzed 130 sessions and 53 feedback entries from 46 beta testers.' },
      { title: 'Onboarding Redesign', date: '2026', desc: 'Replaced technical note selectors with mood and occasion-based prompts.' },
      { title: 'Generative Research', date: '2026', desc: 'Interviewed 14 participants on fragrance selection habits and pain points.' }
    ],
    notes: [
      {
        title: 'What the numbers mean',
        author: 'Ikzaaz, Lead UI/UX',
        body: '14 interviews shaped the concept; 46 TestFlight installs, 130 sessions, and 53 feedback entries came from our live beta.'
      },
      {
        title: 'Strongest finding',
        author: 'Ikzaaz, Lead UI/UX',
        body: 'Users froze at technical scent notes. Switching to mood/occasion cards removed the biggest onboarding friction.'
      }
    ]
  },

  shelfwise: {
    id: 'shelfwise',
    title: 'Shelfwise',
    subtitle: 'Smart grocery expiry tracking built from design to SwiftUI, SwiftData & Vision',
    metaLine: 'Apple Developer Academy (Final Challenge) · 2026 · iOS',
    icon: './assets/images/projects/shelfwise-icon.webp',
    accentBg: '#dbeaff',
    accentInk: '#173e6c',
    accentHex: '#DBEAFE',
    paletteNote: 'Crisp sky blue, keeping pantry urgency clear without visual clutter.',
    links: [
      { label: 'Explore prototype', url: 'https://sketch.com/s/1679a72b-3d7b-4ac1-979b-ae630ec21da5', primary: true },
      { label: 'Source code', url: 'https://github.com/ikzaazabd/Shelfwise', primary: false }
    ],
    metrics: [
      { label: 'Role', value: 'Sole Dev + UX', sub: 'End-to-end iOS & UI' },
      { label: 'Period', value: '2026', sub: 'Final Challenge (C6)' },
      { label: 'Stack', value: 'SwiftUI', sub: 'SwiftData + Vision OCR' },
      { label: 'Flow', value: 'Scan → List', sub: 'With manual fallback' },
      { label: 'Platform', value: 'iOS', sub: 'On-device processing' },
      { label: 'Status', value: 'Built App', sub: 'Functional iOS build' }
    ],
    preview: {
      screen: './assets/images/projects/shelfwise-screen.webp',
      screenAlt: 'Shelfwise grocery expiry dashboard',
      secondaryScreen: './assets/images/projects/shelfwise-list.webp',
      secondaryAlt: 'Shelfwise scan and inventory list view'
    },
    caseStudy: [
      {
        heading: 'Problem & Evidence',
        body: 'Households frequently waste groceries and medicine because they rely on memory after shopping. Our research showed that existing apps fail because manual date-picker entry is exhausting—especially for local Indonesian products missing from global barcode databases.'
      },
      {
        heading: 'Scan-to-Inventory Flow & Error States',
        body: 'I designed and built a scan-to-inventory flow using Apple Vision OCR to read printed expiration dates directly from packaging, saving items locally with SwiftData. Crucially, when lighting, faded ink, or curved packaging causes a failed or incomplete scan, the app surfaces a clear recovery modal ("Expiration date not scanned") with two immediate paths: "Scan Again" or "Add Manually" so users are never stuck.'
      },
      {
        heading: 'Contribution & Result',
        body: 'As both UI/UX Designer and Sole iOS Developer, I handled competitor analysis, user interviews, Sketch prototyping, and the full SwiftUI + SwiftData + Vision implementation. The app delivers on-device expiry tracking and timely reminders without requiring internet access.'
      }
    ],
    history: [
      { title: 'SwiftUI + Vision Build', date: '2026', desc: 'Implemented on-device OCR date extraction, SwiftData persistence, and local notifications.' },
      { title: 'Fallback & Error UX', date: '2026', desc: 'Added "Scan Again" and "Add Manually" recovery states for failed barcode/date scans.' },
      { title: 'Research & Competitor Audit', date: '2026', desc: 'Benchmarked 5 expiry apps and identified manual date entry as the primary churn driver.' }
    ],
    notes: [
      {
        title: 'Designing for scan failure',
        author: 'Ikzaaz, Designer & Sole Dev',
        body: 'OCR is never 100% on curved or faded packaging. Explicit "Scan Again" vs "Add Manually" states keep the flow reliable.'
      },
      {
        title: 'End-to-end ownership',
        author: 'Ikzaaz, Designer & Sole Dev',
        body: 'Owned everything from Miro research synthesis and Sketch UI to SwiftUI, SwiftData, and Apple Vision code.'
      }
    ]
  },

  arah: {
    id: 'arah',
    title: 'Arah',
    subtitle: 'Digital potential assessment connecting web UX with machine learning',
    metaLine: 'Capstone Project · 2025 · Web',
    icon: null,
    letter: 'A',
    accentBg: '#ccebe4',
    accentInk: '#143e39',
    accentHex: '#CCEBE4',
    paletteNote: 'Grounded teal-mint, balancing clarity with a supportive assessment tone.',
    links: [
      { label: 'Explore prototype', url: 'https://www.figma.com/design/EHXvsPFcWjI7xKTkvQsNQl/CAPSTONE-PROJECT?node-id=1-378', primary: true },
      { label: 'Source code', url: 'https://github.com/ikzaazabd/Arah', primary: false }
    ],
    metrics: [
      { label: 'Role', value: 'PM · UX · Dev', sub: 'Led 3 web developers' },
      { label: 'Period', value: '2025', sub: 'Capstone Project' },
      { label: 'Team', value: 'Cross-Func', sub: 'Web + ML teams' },
      { label: 'Platform', value: 'Web', sub: 'Full-stack + ML API' },
      { label: 'Artifact', value: 'PRD + Figma', sub: 'Scoped MVP features' },
      { label: 'Status', value: 'Delivered', sub: 'End-to-end capstone' }
    ],
    preview: {
      screen: './assets/images/projects/arah-screen.webp',
      screenAlt: 'Arah web assessment interface',
      secondaryTitle: 'ML + Web Integration',
      secondaryCopy: 'Structured questionnaire inputs mapped to ML inference endpoints.'
    },
    caseStudy: [
      {
        heading: 'Problem & Prioritization',
        body: 'Students and early-career learners often struggle to translate their interests into concrete career directions. As Project Manager, UI/UX Designer, and Full-stack Developer leading 3 web developers, I wrote the PRD and prioritized a focused, single-flow assessment over secondary community features so we could ship a reliable web-to-ML integration.'
      },
      {
        heading: 'ML Integration & Evaluation Scope',
        body: 'I coordinated API contracts between the web frontend and the machine learning team so user responses could be scored and returned as personalized direction summaries. We evaluated the system on end-to-end flow completion and response clarity, while explicitly framing the output as directional guidance rather than a clinically validated psychometric diagnosis.'
      }
    ],
    history: [
      { title: 'Web + ML Integration', date: '2025', desc: 'Connected full-stack web assessment with ML inference endpoints.' },
      { title: 'PRD & Scope Lock', date: '2025', desc: 'Prioritized core assessment + result dashboard over out-of-scope social features.' }
    ],
    notes: [
      {
        title: 'Honest evaluation scope',
        author: 'Ikzaaz, PM & Full-stack',
        body: 'The assessment gives directional career prompts; we avoided overclaiming predictive accuracy beyond capstone testing.'
      },
      {
        title: 'Cross-team alignment',
        author: 'Ikzaaz, PM & Full-stack',
        body: 'Defined clear JSON input/output contracts early so web and ML teams could build in parallel.'
      }
    ]
  },

  hydrotime: {
    id: 'hydrotime',
    title: 'HydroTime',
    subtitle: 'Research-led hydration concept grounded in daily routine interviews',
    metaLine: 'UX Research Case Study · 2024 · Android Concept',
    icon: null,
    letter: 'H',
    accentBg: '#dddffc',
    accentInk: '#333960',
    accentHex: '#DDDFFC',
    paletteNote: 'Soft periwinkle, reflecting calm, low-friction daily habit tracking.',
    links: [
      { label: 'Explore prototype', url: 'https://www.figma.com/design/UfcwtGK4VUOckfwNm8F7Fy/PUX-Team-.~.-FIXXX?node-id=173-336', primary: true }
    ],
    metrics: [
      { label: 'Role', value: 'UX Researcher', sub: 'Interviews & synthesis' },
      { label: 'Period', value: '2024', sub: 'UX Research sprint' },
      { label: 'Method', value: 'Qualitative', sub: 'User interviews + journey' },
      { label: 'Output', value: 'Persona + Flow', sub: 'Figma wireframes' },
      { label: 'Platform', value: 'Android', sub: 'Concept prototype' },
      { label: 'Status', value: 'Concept', sub: 'Research-backed UI' }
    ],
    preview: {
      screen: './assets/images/projects/hydrotime-screen.webp',
      screenAlt: 'HydroTime hydration tracking screen',
      secondaryScreen: './assets/images/projects/hydrotime-home.webp',
      secondaryAlt: 'HydroTime home and reminder flow'
    },
    caseStudy: [
      {
        heading: 'Research Questions & Participants',
        body: 'We set out to answer why busy students and office workers forget to drink water despite knowing its benefits, and what makes them mute existing reminder apps. Through qualitative interviews and journey mapping, we synthesized a primary persona of a desk-bound learner who ignores generic hourly alarms during deep focus.'
      },
      {
        heading: 'Insight to Hydration Flow',
        body: 'A key journey insight was that rigid, frequent notifications feel like interruptions, whereas contextual, one-tap logging tied to natural breaks (morning start, post-lunch) fits existing habits. I translated this finding directly into a low-friction home screen with quick-add sip presets and adjustable reminder windows.'
      }
    ],
    history: [
      { title: 'Wireframes & Prototype', date: '2024', desc: 'Translated persona and journey insights into Android Figma flows.' },
      { title: 'Persona & Journey Mapping', date: '2024', desc: 'Mapped focus-block friction and notification fatigue from user interviews.' }
    ],
    notes: [
      {
        title: 'Notification fatigue',
        author: 'Ikzaaz, UX Researcher',
        body: 'Users muted hourly alarms during class or work. Tying reminders to natural transitions solved the annoyance.'
      }
    ]
  }
};

export const PROJECT_ORDER = ['verca', 'rawi', 'buydee', 'scentcy', 'shelfwise', 'arah', 'hydrotime'];
