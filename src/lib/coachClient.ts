import { NativeLang, TrackLevel } from "@/data/curriculum";
import { analyzeSpokenSentence, AnalysisResult } from "@/lib/speechEngine";

export interface CoachResponse extends AnalysisResult {
  engine: "gemini-2.5-flash" | "vanix-local-engine";
}

export async function runCoachAnalysis(
  message: string,
  nativeLang: NativeLang,
  level: TrackLevel
): Promise<CoachResponse> {
  const localAnalysis = analyzeSpokenSentence(message, nativeLang);
  let storedKey = "";
  try {
    if (typeof window !== "undefined") {
      storedKey = localStorage.getItem("vanix_gemini_api_key") || "";
    }
  } catch {
    // Ignore storage errors
  }
  const apiKey = storedKey.trim() || process.env.NEXT_PUBLIC_GEMINI_API_KEY;

  if (apiKey) {
    try {
      const prompt = `You are Meera AI, a warm Indian Spoken English coach (next-level upgrade over Supernova AI).
Learner level: ${level}. Native explanation language code: ${nativeLang}.
Learner said: "${message}"
Return STRICT JSON with keys:
- "corrected": corrected natural English version
- "hasMistake": boolean
- "explanation": 1-2 short sentences in native language (${nativeLang}, written in easy Roman script/Hinglish if hi/gu/mr/ta/te) explaining why
- "proUpgrade": a sharper, confident native-sounding upgrade
- "aiReply": warm 1-2 sentence conversational follow-up question in English to keep them speaking.`;

      const geminiRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: "application/json" },
          }),
        }
      );

      if (geminiRes.ok) {
        const data = await geminiRes.json();
        const rawText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (rawText) {
          const parsed = JSON.parse(rawText);
          return {
            ...localAnalysis,
            corrected: parsed.corrected || localAnalysis.corrected,
            hasMistake:
              typeof parsed.hasMistake === "boolean"
                ? parsed.hasMistake
                : localAnalysis.hasMistake,
            explanation: parsed.explanation || localAnalysis.explanation,
            proUpgrade: parsed.proUpgrade || localAnalysis.proUpgrade,
            aiReply: parsed.aiReply || localAnalysis.aiReply,
            engine: "gemini-2.5-flash",
          };
        }
      }
    } catch {
      // Gracefully fall back to built-in offline bilingual engine
    }
  }

  return {
    ...localAnalysis,
    engine: "vanix-local-engine",
  };
}
