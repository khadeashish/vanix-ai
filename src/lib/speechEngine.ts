import { NativeLang } from "@/data/curriculum";

export interface GrammarRuleFix {
  pattern: RegExp;
  wrongLabel: string;
  replacement: string;
  explanation: Record<NativeLang, string>;
}

const INDIAN_ENGLISH_RULES: GrammarRuleFix[] = [
  {
    pattern: /\bdidn'?t\s+went\b/i,
    wrongLabel: "didn't went",
    replacement: "didn't go",
    explanation: {
      hi: "'didn't' ke baad hamesha base verb (go) aata hai, past form (went) nahi.",
      gu: "'didn't' pachi hamesha base verb (go) aave, 'went' nahi.",
      ta: "'didn't' piragu eppothum base verb (go) varum, 'went' illai.",
      te: "'didn't' tarvata eppudu base verb (go) ravali, 'went' kadu.",
      mr: "'didn't' nantar nehmi base verb (go) yete, 'went' nahi.",
    },
  },
  {
    pattern: /\brevert\s+back\b/i,
    wrongLabel: "revert back",
    replacement: "reply / get back to you",
    explanation: {
      hi: "'Revert' ka matlab hi wapas jawaab dena hota hai — 'back' lagana redundant hai. 'Get back to you' zyada natural hai.",
      gu: "'Revert' sathe 'back' na lagay. 'Get back to you' vadhare natural lage che.",
      ta: "'Revert' udan 'back' serkka thevai illai. 'Get back to you' இயல்பாக irukkum.",
      te: "'Revert' tho 'back' vadakudadu. 'Get back to you' chala natural ga untundi.",
      mr: "'Revert' sobat 'back' vaparu naka. 'Get back to you' jasta natural vatate.",
    },
  },
  {
    pattern: /\bmyself\s+([A-Z][a-z]+|\w+)/i,
    wrongLabel: "myself ...",
    replacement: "I am $1",
    explanation: {
      hi: "Apna intro kabhi 'Myself [Name]' se shuru mat karo — 'I am [Name]' ya 'My name is [Name]' bolo.",
      gu: "Intro kyarey 'Myself' thi shuru na karo — 'I am' ke 'My name is' bolo.",
      ta: "Arimugam seiyumpothu 'Myself' solla koodathu — 'I am' allathu 'My name is' sollunga.",
      te: "Introduction lo 'Myself' anakudadu — 'I am' leda 'My name is' cheppandi.",
      mr: "Olakh detana 'Myself' mhanu naka — 'I am' kivha 'My name is' vapara.",
    },
  },
  {
    pattern: /\bdiscuss\s+about\b/i,
    wrongLabel: "discuss about",
    replacement: "discuss",
    explanation: {
      hi: "'Discuss' ke andar hi 'ke baare mein' shamil hota hai, isliye 'about' hata do.",
      gu: "'Discuss' pachi 'about' na lagay — seedhu 'discuss the plan' bolo.",
      ta: "'Discuss' piragu 'about' serkka koodathu — neradiyaga topic sollunga.",
      te: "'Discuss' tarvata 'about' pettakudadu — direct ga topic cheppandi.",
      mr: "'Discuss' nantar 'about' lavu naka — direct topic bola.",
    },
  },
  {
    pattern: /\bmore\s+better\b/i,
    wrongLabel: "more better",
    replacement: "much better",
    explanation: {
      hi: "'Better' khud comparative hai, isliye 'more better' galat hai — 'much better' bolo.",
      gu: "'More better' khotu che — 'much better' vaparo.",
      ta: "'More better' thavaru — 'much better' endru sollunga.",
      te: "'More better' tappu — 'much better' ani cheppandi.",
      mr: "'More better' chukiche aahe — 'much better' mhana.",
    },
  },
  {
    pattern: /\btoday\s+morning\b/i,
    wrongLabel: "today morning",
    replacement: "this morning",
    explanation: {
      hi: "Natural English mein 'today morning' nahi, 'this morning' bolte hain.",
      gu: "'Today morning' ni jagya-e 'this morning' bolvu.",
      ta: "'Today morning' badhilaga 'this morning' sollunga.",
      te: "'Today morning' badulu 'this morning' vadandi.",
      mr: "'Today morning' aivaji 'this morning' mhana.",
    },
  },
  {
    pattern: /\breturn\s+back\b/i,
    wrongLabel: "return back",
    replacement: "return",
    explanation: {
      hi: "'Return' ke saath 'back' lagana double ho jata hai — sirf 'return' bolo.",
      gu: "'Return' sathe 'back' na vapro — fakt 'return' bolo.",
      ta: "'Return' udan 'back' thevai illai.",
      te: "'Return' tho 'back' avasaram ledu.",
      mr: "'Return' sobat 'back' vaparu naka.",
    },
  },
  {
    pattern: /\bdo\s+the\s+needful\b/i,
    wrongLabel: "do the needful",
    replacement: "take care of this / handle this",
    explanation: {
      hi: "'Do the needful' outdated office phrase hai — global calls par 'Could you please take care of this?' zyada sharp lagta hai.",
      gu: "'Do the needful' joonu phrase che — 'take care of this' vadhare modern lage che.",
      ta: "'Do the needful' pazhaiya vazhakku — 'take care of this' modern-aga irukkum.",
      te: "'Do the needful' old phrase — 'take care of this' modern ga untundi.",
      mr: "'Do the needful' june vatate — 'take care of this' modern aahe.",
    },
  },
  {
    pattern: /\bi\s+am\s+having\s+(a\s+)?(car|bike|brother|sister|doubt|question|experience)\b/i,
    wrongLabel: "I am having ...",
    replacement: "I have $1$2",
    explanation: {
      hi: "Ownership ya doubt batane ke liye 'I am having' nahi, simple 'I have' bolo.",
      gu: "Koi vastu ke doubt mate 'I am having' nahi, 'I have' vaparo.",
      ta: "'I am having' badhilaga 'I have' endru sollunga.",
      te: "'I am having' badulu 'I have' vadandi.",
      mr: "'I am having' aivaji 'I have' mhana.",
    },
  },
  {
    pattern: /\bone\s+of\s+my\s+friend\b/i,
    wrongLabel: "one of my friend",
    replacement: "one of my friends",
    explanation: {
      hi: "'One of my...' ke baad hamesha plural noun ('friends') aata hai.",
      gu: "'One of my...' pachi hamesha plural ('friends') aave.",
      ta: "'One of my...' piragu plural ('friends') varanum.",
      te: "'One of my...' tarvata plural ('friends') ravali.",
      mr: "'One of my...' nantar plural ('friends') yete.",
    },
  },
];

const FILLER_REGEX = /\b(umm+|uhh+|err+|actually|basically|like|you know|matlab)\b/gi;

export interface AnalysisResult {
  original: string;
  corrected: string;
  hasMistake: boolean;
  mistakeLabel?: string;
  explanation: string;
  proUpgrade: string;
  fillers: string[];
  wordCount: number;
  clarityScore: number;
  aiReply: string;
}

export function analyzeSpokenSentence(
  input: string,
  nativeLang: NativeLang
): AnalysisResult {
  const trimmed = input.trim();
  const words = trimmed.split(/\s+/).filter(Boolean);
  const fillerMatches = trimmed.match(FILLER_REGEX) || [];
  const fillers = fillerMatches.map((f) => f.toLowerCase());

  let corrected = trimmed;
  let hasMistake = false;
  let mistakeLabel: string | undefined;
  let explanation = "";

  for (const rule of INDIAN_ENGLISH_RULES) {
    if (rule.pattern.test(corrected)) {
      hasMistake = true;
      mistakeLabel = rule.wrongLabel;
      corrected = corrected.replace(rule.pattern, rule.replacement);
      explanation = rule.explanation[nativeLang];
      break;
    }
  }

  // Capitalize first letter cleanly
  if (corrected.length > 0) {
    corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
    if (!/[.!?]$/.test(corrected)) {
      corrected += ".";
    }
  }

  if (!hasMistake) {
    const cleanPraise: Record<NativeLang, string> = {
      hi: "Bahut badhiya! Grammar clean hai — ab isko aur confident executive tone mein bolne ka try karo.",
      gu: "Khob saras! Grammar clean che — have ene vadhare confident tone ma bolvani practice karo.",
      ta: "Super! Grammar sariyaga ullathu — innum confident-aga pesa pazhagunga.",
      te: "Chala bagundi! Grammar correct ga undi — inka confident ga matladataniki try cheyandi.",
      mr: "Khup chhan! Grammar barobar aahe — aata ajun confident tone madhe bolnyacha sarav kara.",
    };
    explanation = fillers.length > 0
      ? `${cleanPraise[nativeLang]} (Tip: ${fillers.length} filler word detected: "${fillers.join(", ")}" — 1 second pause le lo instead!)`
      : cleanPraise[nativeLang];
  }

  const proUpgrade = hasMistake
    ? corrected
    : words.length < 6
      ? `${corrected.replace(/\.$/, "")}, and I'd be happy to share more details.`
      : `Clearly put! Native polish: "${corrected}"`;

  const baseScore = hasMistake ? 74 : 92;
  const fillerPenalty = Math.min(fillers.length * 5, 20);
  const lengthBonus = words.length >= 8 ? 4 : 0;
  const clarityScore = Math.max(55, Math.min(99, baseScore - fillerPenalty + lengthBonus));

  const followUps = [
    "Great point! Can you give me one real example from your work or daily routine?",
    "Nice energy! Now try saying the upgraded version out loud once — how would you expand on that in a meeting?",
    "Love the clarity. If someone asked you 'Why does that matter?', how would you reply in two sentences?",
  ];
  const aiReply = hasMistake
    ? `I caught a tiny tweak! Try saying: "${corrected}" — Now repeat it once, and tell me what happened next.`
    : followUps[words.length % followUps.length];

  return {
    original: trimmed,
    corrected,
    hasMistake,
    mistakeLabel,
    explanation,
    proUpgrade,
    fillers,
    wordCount: words.length,
    clarityScore,
    aiReply,
  };
}

export function speakText(text: string, rate = 1.0): void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-IN";
    utterance.rate = rate;
    utterance.pitch = 1.02;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find((v) => v.lang.includes("en-IN")) ||
      voices.find((v) => v.lang.includes("en-GB")) ||
      voices.find((v) => v.lang.includes("en"));
    if (preferred) utterance.voice = preferred;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignore browser synthesis errors gracefully
  }
}

export function generatePanicRescue(hinglishInput: string): {
  casual: string;
  office: string;
  confident: string;
} {
  const lower = hinglishInput.toLowerCase();
  if (lower.includes("meeting") || lower.includes("time") || lower.includes("reschedule")) {
    return {
      casual: "Hey, can we push our meeting by a bit? Something came up.",
      office: "Apologies for the short notice — could we reschedule our meeting to a slightly later slot?",
      confident: "I need to shift our meeting slot so I can give it my full focus. Does tomorrow at 11 AM work?",
    };
  }
  if (lower.includes("price") || lower.includes("cost") || lower.includes("paisa") || lower.includes("discount")) {
    return {
      casual: "Can we work something out on the price?",
      office: "Could you share if there's any flexibility on the pricing for a longer commitment?",
      confident: "I see strong value here — if we lock in a quarterly plan, what's the best rate you can offer?",
    };
  }
  if (lower.includes("sorry") || lower.includes("late") || lower.includes("delay")) {
    return {
      casual: "So sorry I'm running a few minutes late!",
      office: "My apologies for the slight delay — I'll be joining in five minutes.",
      confident: "Thanks for your patience — I'm stepping in right now and ready to dive straight into the agenda.",
    };
  }
  return {
    casual: `Hey, just wanted to say: "${hinglishInput}" — let's keep it simple and sort it out.`,
    office: `I'd like to share a quick update regarding "${hinglishInput}" so we stay completely aligned.`,
    confident: `Here's the key point on "${hinglishInput}" — let's lock in the next step today.`,
  };
}
