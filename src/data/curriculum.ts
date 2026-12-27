export type NativeLang = "hi" | "gu" | "ta" | "te" | "mr";
export type TrackLevel = "beginner" | "pro" | "ielts";

export interface NativeLangMeta {
  code: NativeLang;
  label: string;
  nativeName: string;
  greeting: string;
}

export const NATIVE_LANGUAGES: NativeLangMeta[] = [
  {
    code: "hi",
    label: "Hindi / Hinglish",
    nativeName: "हिन्दी",
    greeting: "Namaste! Aaj kis topic par English practice karni hai? Bina hesitation ke bolo!",
  },
  {
    code: "gu",
    label: "Gujarati",
    nativeName: "ગુજરાતી",
    greeting: "Kem cho! Aaje English bolvani practice sharu kariye. Koi pan bhool thase to hu saral bhasha ma samjhavis!",
  },
  {
    code: "ta",
    label: "Tamil",
    nativeName: "தமிழ்",
    greeting: "Vanakkam! Indru English pesi pazhagalam. Thavaru vanthal naan Tamil-il thelivaga vilakkuven!",
  },
  {
    code: "te",
    label: "Telugu",
    nativeName: "తెలుగు",
    greeting: "Namaskaram! Eeroju English matladadam practice cheddam. Mistake jarigithe Telugu lo clear ga cheptanu!",
  },
  {
    code: "mr",
    label: "Marathi",
    nativeName: "मराठी",
    greeting: "Namaskar! Aaj English bolnyacha sarav karuya. Chook zali tar mi Marathi madhe soppya bhashet sangen!",
  },
];

export interface PatternBlock {
  part: string;
  example: string;
  color: string;
}

export interface GrammarBlueprint {
  id: string;
  track: TrackLevel;
  title: string;
  formula: string;
  blocks: PatternBlock[];
  explanations: Record<NativeLang, string>;
  commonMistake: { wrong: string; right: string };
  listenSentence: string;
}

export const GRAMMAR_BLUEPRINTS: GrammarBlueprint[] = [
  {
    id: "bp-1",
    track: "beginner",
    title: "Past Action Without Confusion (Did + Base Verb)",
    formula: "Subject + didn't + Verb (1st form) + Object",
    blocks: [
      { part: "Subject", example: "I", color: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40" },
      { part: "Negative Past", example: "didn't", color: "bg-rose-500/20 text-rose-300 border-rose-500/40" },
      { part: "Base Verb (V1)", example: "go", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" },
      { part: "Time / Place", example: "to the office yesterday.", color: "bg-amber-500/20 text-amber-300 border-amber-500/40" },
    ],
    explanations: {
      hi: "Jab sentence mein 'didn't' aa jaye, toh verb hamesha 1st form (go, eat, call) mein rehta hai — 'didn't went' mat bolo!",
      gu: "Jyare 'didn't' vapray tyare verb hamesha base form (go, eat, call) ma aave — 'didn't went' na bolvu.",
      ta: "'didn't' vanthaal verb eppothum base form-il (go, eat) irukkanum — 'didn't went' solla koodathu.",
      te: "'didn't' vachinappudu verb eppudu base form lo (go, eat) undali — 'didn't went' anakudadu.",
      mr: "'didn't' aalyavar verb nehmi pahilya roopat (go, eat) rahate — 'didn't went' bolu naka.",
    },
    commonMistake: {
      wrong: "I didn't went to the client meeting yesterday.",
      right: "I didn't go to the client meeting yesterday.",
    },
    listenSentence: "I didn't go to the office yesterday because I had a client call.",
  },
  {
    id: "bp-2",
    track: "pro",
    title: "Polite Professional Request (Could you please...)",
    formula: "Could you + Action + by + Deadline?",
    blocks: [
      { part: "Polite Opener", example: "Could you please", color: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40" },
      { part: "Clear Action", example: "share the updated deck", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" },
      { part: "Deadline", example: "by 5 PM today?", color: "bg-amber-500/20 text-amber-300 border-amber-500/40" },
    ],
    explanations: {
      hi: "Office ya client calls par 'Send me fast' ya 'Do the needful' rude ya purana lagta hai. 'Could you please...' instant executive tone deta hai.",
      gu: "Office ke client call par 'Do the needful' ni jagya-e 'Could you please...' vadhare professional lage che.",
      ta: "Office-il 'Send me fast' enbathai vida 'Could you please...' migavum mariyathaiyaga irukkum.",
      te: "Office lo 'Do the needful' kante 'Could you please...' chala professional ga vinipistundi.",
      mr: "Office madhe 'Send me fast' peksha 'Could you please...' adhik professional vatate.",
    },
    commonMistake: {
      wrong: "Kindly revert back and do the needful fast.",
      right: "Could you please reply with the updated file by 5 PM?",
    },
    listenSentence: "Could you please share the updated proposal before our 4 PM review?",
  },
  {
    id: "bp-3",
    track: "ielts",
    title: "Structuring Opinions (Band 8 Connector)",
    formula: "While [Counterpoint], I firmly believe that [Core Point] because [Reason].",
    blocks: [
      { part: "Balanced Opener", example: "While remote work reduces commute stress,", color: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40" },
      { part: "Clear Stance", example: "I firmly believe that hybrid teams perform better", color: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40" },
      { part: "Evidence", example: "because face-to-face brainstorming builds faster trust.", color: "bg-amber-500/20 text-amber-300 border-amber-500/40" },
    ],
    explanations: {
      hi: "IELTS ya leadership interviews mein sirf 'Yes, I agree' bolne se score kam rehta hai. 'While..., I firmly believe...' complex sentence bonus deta hai.",
      gu: "IELTS ke interview ma 'While..., I firmly believe...' vaparva thi tamaro fluency score vadhe che.",
      ta: "IELTS-il 'While..., I firmly believe...' endru pesinaal Band 8+ complex structure score kidaikkum.",
      te: "IELTS interview lo 'While..., I firmly believe...' use chesthe Band score perugutundi.",
      mr: "IELTS kivha interview madhe 'While..., I firmly believe...' mule tumcha score vadhato.",
    },
    commonMistake: {
      wrong: "Actually I think hybrid work is more better than work from home.",
      right: "While remote work saves time, I firmly believe hybrid work is much better for collaboration.",
    },
    listenSentence: "While remote work reduces commute stress, I firmly believe that hybrid teams perform better.",
  },
];

export interface JumbleDrill {
  id: string;
  track: TrackLevel;
  nativePrompt: Record<NativeLang, string>;
  correctSentence: string;
  words: string[];
  tip: string;
}

export const JUMBLE_DRILLS: JumbleDrill[] = [
  {
    id: "j-1",
    track: "beginner",
    nativePrompt: {
      hi: "Main kal client ko call nahi kar paaya.",
      gu: "Hu kale client ne call na kari shakyo.",
      ta: "Ennal netru client-ku call panna mudiyavillai.",
      te: "Nenu ninna client ki call cheyalekapoyanu.",
      mr: "Mi kal client la call karu shaklo nahi.",
    },
    correctSentence: "I couldn't call the client yesterday",
    words: ["yesterday", "couldn't", "the", "I", "client", "call"],
    tip: "'couldn't' ke baad hamesha base verb 'call' aata hai.",
  },
  {
    id: "j-2",
    track: "pro",
    nativePrompt: {
      hi: "Kya hum kal subah 11 baje is project par baat kar sakte hain?",
      gu: "Shu aapne kale savare 11 vage aa project par vaat kari shakiye?",
      ta: "Naalai kaalai 11 manikku intha project pattri pesalama?",
      te: "Manam repu udayam 11 gantalaku ee project gurinchi matladukovacha?",
      mr: "Apan udya sakali 11 vajta ya project var bolu shakto ka?",
    },
    correctSentence: "Can we discuss this project tomorrow at 11 AM",
    words: ["project", "at 11 AM", "Can", "discuss", "tomorrow", "we", "this"],
    tip: "'discuss' ke baad 'about' nahi lagate — seedha 'discuss this project' bolo!",
  },
  {
    id: "j-3",
    track: "ielts",
    nativePrompt: {
      hi: "Mera sabse bada strong point yeh hai ki main pressure mein shant rehta hoon.",
      gu: "Mari sauthi moti khubi e che ke hu pressure ma shant rahu chu.",
      ta: "Ennudaiya periya balam ennavendral naan azhutthathil amaidhiyaga iruppen.",
      te: "Naa pedda strength entante nenu pressure lo kuda calm ga untanu.",
      mr: "Mazi sarvat mothi takad mhanje mi pressure madhe shant rahato.",
    },
    correctSentence: "My biggest strength is staying calm under pressure",
    words: ["pressure", "is", "My", "calm", "strength", "staying", "biggest", "under"],
    tip: "'under pressure' ek natural native collocation hai — 'in pressure' se bachna chahiye.",
  },
];

export interface StressWord {
  id: string;
  word: string;
  syllables: string[];
  stressedIndex: number;
  ipa: string;
  indianTrap: string;
  example: string;
}

export const STRESS_LAB_WORDS: StressWord[] = [
  {
    id: "sw-1",
    word: "Development",
    syllables: ["de", "VEL", "op", "ment"],
    stressedIndex: 1,
    ipa: "/dɪˈvel.əp.mənt/",
    indianTrap: "Avoid stressing 'dev' (DEV-lop-ment). Push energy onto the 2nd syllable: de-VEL-op-ment.",
    example: "Our product development cycle is now twice as fast.",
  },
  {
    id: "sw-2",
    word: "Comfortable",
    syllables: ["COMF", "ter", "bul"],
    stressedIndex: 0,
    ipa: "/ˈkʌmf.tə.bəl/",
    indianTrap: "Say 3 smooth beats ('COMF-ter-bul'), not 4 heavy beats ('com-for-TAY-bul').",
    example: "I feel much more comfortable speaking in client meetings now.",
  },
  {
    id: "sw-3",
    word: "Pronunciation",
    syllables: ["pruh", "nun", "see", "AY", "shun"],
    stressedIndex: 3,
    ipa: "/prəˌnʌn.siˈeɪ.ʃən/",
    indianTrap: "Notice it is 'nun' (not 'noun'). Stress falls sharply on AY.",
    example: "Clear pronunciation builds instant credibility in interviews.",
  },
  {
    id: "sw-4",
    word: "Career",
    syllables: ["kuh", "REER"],
    stressedIndex: 1,
    ipa: "/kəˈrɪər/",
    indianTrap: "Don't confuse with 'carrier'. Hold the second syllable cleanly: kuh-REER.",
    example: "Strong communication skills can accelerate your career growth.",
  },
  {
    id: "sw-5",
    word: "Entrepreneur",
    syllables: ["on", "truh", "pruh", "NUR"],
    stressedIndex: 3,
    ipa: "/ˌɒn.trə.prəˈnɜːr/",
    indianTrap: "Starts with an 'on' sound, not 'enter'. Land firmly on the final NUR.",
    example: "She is a first-generation entrepreneur from Gujarat.",
  },
];

export interface RoleplayScenario {
  id: string;
  title: string;
  category: string;
  level: TrackLevel;
  badge: string;
  counterpartRole: string;
  context: string;
  turns: {
    aiPrompt: string;
    hint: string;
    sampleProReply: string;
  }[];
}

export const ROLEPLAY_SCENARIOS: RoleplayScenario[] = [
  {
    id: "rp-hr",
    title: "HR Job Interview — Tell Me About Yourself",
    category: "Career & Interviews",
    level: "pro",
    badge: "Most Popular",
    counterpartRole: "Hiring Manager at a Tech Startup",
    context: "You are in the opening 2 minutes of a job interview. Avoid saying 'Myself [Name]' and structure your intro cleanly.",
    turns: [
      {
        aiPrompt: "Welcome! Thanks for joining today. Let's start simply — could you walk me through your background and what excites you about this role?",
        hint: "Use: Current role/background -> 1 measurable achievement -> why this company.",
        sampleProReply: "Thank you for having me. I'm a sales and operations specialist with three years of experience helping local businesses grow, and I'm excited to bring that hands-on execution to your team.",
      },
      {
        aiPrompt: "That sounds solid. Tell me about a time a client or teammate disagreed with you — how did you handle it?",
        hint: "Use STAR: Situation -> Action -> Positive Result.",
        sampleProReply: "Once a client was hesitant about our onboarding timeline. Instead of pushing back, I broke the rollout into two smaller milestones, which built their trust and closed the deal within a week.",
      },
      {
        aiPrompt: "Great approach. Finally, where do you see yourself adding the biggest impact in your first 90 days?",
        hint: "Mention quick wins + learning the product deeply.",
        sampleProReply: "In my first 90 days, I'd focus on mastering your product workflow, shadowing top performers, and improving conversion rates on warm leads.",
      },
    ],
  },
  {
    id: "rp-sales",
    title: "Client Sales Pitch & Objection Handling",
    category: "Business & Sales",
    level: "pro",
    badge: "High Impact",
    counterpartRole: "Busy Clinic / Business Owner",
    context: "You have 60 seconds to pitch a digital growth or financing solution to a skeptical business owner.",
    turns: [
      {
        aiPrompt: "I only have two minutes between appointments. Why should I switch from what I'm already doing?",
        hint: "Lead with their pain point + ROI, not product jargon.",
        sampleProReply: "I completely respect your time. Most owners I speak with lose high-value inquiries simply because follow-ups happen too late — we automate that in under 60 seconds so you capture more bookings without extra staff.",
      },
      {
        aiPrompt: "Sounds interesting, but honestly your pricing feels a bit high for us right now.",
        hint: "Acknowledge -> Reframe cost as ROI -> Offer low-risk pilot.",
        sampleProReply: "That's a fair concern. Even two extra converted clients a month cover the entire plan — how about we start with a focused 14-day pilot so you can see the numbers firsthand?",
      },
    ],
  },
  {
    id: "rp-ielts",
    title: "IELTS Speaking Part 2 — Cue Card Challenge",
    category: "IELTS / Advanced",
    level: "ielts",
    badge: "Band 8+ Target",
    counterpartRole: "IELTS Examiner",
    context: "Speak smoothly with structured connectors ('What stood out to me...', 'Looking back...') and avoid filler words.",
    turns: [
      {
        aiPrompt: "Describe a skill you learned recently that helped you in your work or daily life. Say what it is, how you learned it, and why it matters to you.",
        hint: "Use clear signposting: First..., What surprised me most..., Overall...",
        sampleProReply: "A skill I recently developed is structured storytelling for short-form videos. I learned it by analyzing high-retention creators daily, and it has dramatically improved how clearly I communicate complex ideas.",
      },
      {
        aiPrompt: "Interesting! Do you think AI tools will replace traditional language teachers in the next decade?",
        hint: "Give a balanced answer using 'While..., I believe...'",
        sampleProReply: "While AI tutors make daily speaking practice affordable and judgment-free, I believe human mentors will remain valuable for nuanced cultural coaching and emotional accountability.",
      },
    ],
  },
  {
    id: "rp-standup",
    title: "Daily Office Standup Update",
    category: "Workplace",
    level: "beginner",
    badge: "Daily Habit",
    counterpartRole: "Engineering / Team Lead",
    context: "Give a crisp 30-second update: Yesterday, Today, and Blockers.",
    turns: [
      {
        aiPrompt: "Good morning! Quick round-table — what did you wrap up yesterday, and what's on your plate today?",
        hint: "Keep it tight: 'Yesterday I completed..., today I'm working on..., no blockers.'",
        sampleProReply: "Good morning everyone. Yesterday I finalized the onboarding screens, and today I'm testing the voice feedback flow. No major blockers right now.",
      },
      {
        aiPrompt: "Awesome. Will that be ready for QA before 5 PM?",
        hint: "Give a clear, realistic commitment.",
        sampleProReply: "Yes, I'm on track to push the build by 4:30 PM and I'll drop a quick summary in the team channel.",
      },
    ],
  },
  {
    id: "rp-bpo",
    title: "Customer Support Escalation Handling",
    category: "Customer Success",
    level: "beginner",
    badge: "Calm Under Fire",
    counterpartRole: "Frustrated Customer",
    context: "De-escalate an angry customer with empathy, ownership, and a clear next step.",
    turns: [
      {
        aiPrompt: "I was charged twice for my subscription and nobody replied to my email for two days! This is unacceptable.",
        hint: "Empathize first -> Take ownership -> State exact fix timeline.",
        sampleProReply: "I completely understand how frustrating a duplicate charge is, and I'm sorry for the delay. I'm checking your billing record right now and will initiate the refund within the next ten minutes.",
      },
      {
        aiPrompt: "Okay, how long will it take for the money to show up in my bank account?",
        hint: "Give an exact timeframe + confirmation promise.",
        sampleProReply: "Once processed, it typically reflects in 3 to 5 business days. I'll also email you the refund reference ID immediately so you can track it easily.",
      },
    ],
  },
  {
    id: "rp-cafe",
    title: "Ordering Coffee & Small Talk Abroad",
    category: "Everyday Life",
    level: "beginner",
    badge: "Starter Friendly",
    counterpartRole: "Friendly Barista",
    context: "Practice natural polite ordering without sounding robotic.",
    turns: [
      {
        aiPrompt: "Hey there! Welcome in — what can I get started for you today?",
        hint: "Use 'Could I get a...' or 'I'd love a...' instead of 'Give me...'",
        sampleProReply: "Hi! Could I get a medium iced latte with less sugar, please?",
      },
      {
        aiPrompt: "Sure thing! Would you like that for here or to go, and anything to eat with it?",
        hint: "Respond naturally and politely.",
        sampleProReply: "To go, please — and I'm good on food, thank you!",
      },
    ],
  },
];

export interface PanicRescueItem {
  id: string;
  hinglish: string;
  casual: string;
  office: string;
  confident: string;
}

export const PANIC_RESCUE_PRESETS: PanicRescueItem[] = [
  {
    id: "pr-1",
    hinglish: "Main kal meeting mein nahi aa paunga, thoda urgent kaam hai.",
    casual: "Hey, I won't be able to make it to tomorrow's meeting — something urgent came up.",
    office: "Apologies, I have an urgent conflict tomorrow and won't be able to attend the meeting. Could we reschedule or review the notes async?",
    confident: "Something urgent just came up for tomorrow's slot. Let's move our sync to Thursday at 11 AM so I can give it my full attention.",
  },
  {
    id: "pr-2",
    hinglish: "Mujhe thoda time chahiye isko verify karne ke liye.",
    casual: "Give me a bit of time to double-check this.",
    office: "Could I take a couple of hours to verify these numbers before we finalize?",
    confident: "Let me validate the exact figures and get back to you with a confirmed update by 4 PM.",
  },
  {
    id: "pr-3",
    hinglish: "Aap thoda dheere bol sakte ho? Mujhe samajh nahi aaya.",
    casual: "Sorry, could you slow down a little? I missed that part.",
    office: "Pardon me, could you please repeat that a bit more slowly so I make sure I capture every detail?",
    confident: "Just to make sure we're aligned, could you walk me through that last point once more?",
  },
  {
    id: "pr-4",
    hinglish: "Main aapko shaam tak update bhej doonga.",
    casual: "I'll send you an update by tonight.",
    office: "I'll share a detailed status update with you before end of day.",
    confident: "You'll have the complete update in your inbox by 6 PM today.",
  },
];

export interface SrsCard {
  id: string;
  pattern: string;
  hindiMeaning: string;
  example: string;
  dayStage: number; // 1, 2, 4, 7, 14, 30
  mastered: boolean;
}

export const INITIAL_SRS_CARDS: SrsCard[] = [
  {
    id: "srs-1",
    pattern: "didn't + Base Verb (V1)",
    hindiMeaning: "Past negative mein hamesha verb ka 1st form (didn't go, didn't know)",
    example: "I didn't realize the deadline was moved up.",
    dayStage: 1,
    mastered: false,
  },
  {
    id: "srs-2",
    pattern: "discuss + Topic (No 'about')",
    hindiMeaning: "'Discuss' ke baad 'about' nahi lagate",
    example: "Let's discuss the Q3 marketing plan.",
    dayStage: 2,
    mastered: false,
  },
  {
    id: "srs-3",
    pattern: "I'm [Name] (Not 'Myself [Name]')",
    hindiMeaning: "Self-intro hamesha 'I am' ya 'My name is' se shuru karo",
    example: "Hi everyone, I'm Ashish and I lead product growth.",
    dayStage: 4,
    mastered: false,
  },
  {
    id: "srs-4",
    pattern: "Could you please... by [Time]?",
    hindiMeaning: "Polite aur clear professional request",
    example: "Could you please confirm the final quote by 3 PM?",
    dayStage: 7,
    mastered: false,
  },
  {
    id: "srs-5",
    pattern: "While [X], I firmly believe [Y]",
    hindiMeaning: "Balanced executive / IELTS Band 8 opinion structure",
    example: "While automation saves time, human judgment still wins complex deals.",
    dayStage: 14,
    mastered: false,
  },
  {
    id: "srs-6",
    pattern: "Reply / Get back to you (Not 'Revert back')",
    hindiMeaning: "'Revert back' redundant hai — seedha 'get back to you' bolo",
    example: "I'll review your message and get back to you shortly.",
    dayStage: 30,
    mastered: false,
  },
];

export interface ReaItem {
  id: string;
  category: "method" | "voice" | "monetization" | "upgrade";
  dimension: string;
  supernova: string;
  vanixUpgrade: string;
}

export const SUPERNOVA_REA_BENCHMARK: ReaItem[] = [
  {
    id: "rea-1",
    category: "method",
    dimension: "Core Learning Loop",
    supernova: "5-step SuperFluency Method (Rule -> Jumbles -> Guided Chat -> Free Speaking -> Spaced Repetition Days 1, 2, 4, 7, 14, 30).",
    vanixUpgrade: "Keeps the proven 5-step retention engine AND adds Syllable Stress Lab + 60s Live Filler-Word Counter inside the daily loop.",
  },
  {
    id: "rea-2",
    category: "method",
    dimension: "Curriculum Ceiling",
    supernova: "Strong for beginners; users report content feels repetitive after 3–4 months and too basic for near-fluent or IELTS prep.",
    vanixUpgrade: "3 Adaptive Tracks (Beginner, Office/Sales Pro, IELTS Band 8+) with dynamic multi-turn roleplay arenas.",
  },
  {
    id: "rea-3",
    category: "voice",
    dimension: "Pronunciation & Accent",
    supernova: "Tuned for Indian accents, but users report Miss Nova sometimes marks wrong pronunciations right (or vice versa) on heavy regional accents.",
    vanixUpgrade: "Visual Syllable Stress Lab (e.g., de-VEL-op-ment, COMF-ter-bul) + adjustable TTS speed (0.85x / 1.0x / 1.15x) + instant Red->Green diff.",
  },
  {
    id: "rea-4",
    category: "voice",
    dimension: "Hesitation & Hinglish Rescue",
    supernova: "Explains mistakes after you speak in 12 Indian languages; Android Accessibility Voice Bubble coaches inside other apps.",
    vanixUpgrade: "Adds 1-tap Hinglish Panic Rescue mid-conversation (Casual, Office Pro, Confident options) + live 'umm/actually/basically' filler tracker.",
  },
  {
    id: "rea-5",
    category: "monetization",
    dimension: "Pricing & Billing Friction",
    supernova: "First lesson free; Premium ~₹499/mo or ₹1,999/yr (App Store ₹99–₹2,499). Top complaint: auto-renewal hard to cancel in-app + strict refunds + aggressive push notifications.",
    vanixUpgrade: "Transparent zero-dark-pattern model, local-first Mistake Vault & SRS review, and customizable gentle reminder toggle.",
  },
  {
    id: "rea-6",
    category: "upgrade",
    dimension: "Progress Visibility",
    supernova: "Chapter progress & daily streak tracking.",
    vanixUpgrade: "Live 5-Axis Fluency Radar (Clarity, Fluency, Grammar, Vocabulary, Confidence) + replayable Mistake Vault.",
  },
];
