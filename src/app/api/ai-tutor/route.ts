import { NextRequest, NextResponse } from "next/server";
import { findLessonById } from "@/lib/lessons";
import { getUserFromRequest } from "@/lib/auth";

interface AiRequest {
  message: string;
  lessonId: string;
}

function buildResponse(message: string, lessonId: string): string {
  const lesson = findLessonById(lessonId);
  const msg = message.toLowerCase().trim();

  if (!lesson)
    return "Kechirasiz, bu darsni topolmadim. Iltimos sahifani yangilang.";

  // Word lookup
  const wordQueries = [
    "nima degani",
    "what does",
    "meaning of",
    "translate",
    "ma'nosi",
    "tarjimasi",
    "inglizcha",
    "uzbekcha",
  ];
  for (const q of wordQueries) {
    if (msg.includes(q)) {
      for (const w of lesson.words) {
        const eng = w.english.toLowerCase();
        const uzb = w.uzbek.toLowerCase();
        if (msg.includes(eng) || msg.includes(uzb)) {
          return `"${w.english}" so'zi o'zbekcha "${w.uzbek}" degani. Misol: The word "${w.english}" is used in English. 💡`;
        }
      }
      return `Bu darsda ${lesson.words.length} ta so'z bor: ${lesson.words.map((w) => `${w.english} (${w.uzbek})`).join(", ")}. Qaysi so'zni so'rayapsiz?`;
    }
  }

  // Grammar questions
  if (
    msg.includes("grammar") ||
    msg.includes("grammatika") ||
    msg.includes("qoida") ||
    msg.includes("rule")
  ) {
    return `📘 Bugungi grammatika: "${lesson.grammar.title}"\n\nQoida: ${lesson.grammar.rule}\n\nMisollar:\n${lesson.grammar.examples.map((e, i) => `${i + 1}. ${e}`).join("\n")}`;
  }

  // Example requests
  if (msg.includes("misol") || msg.includes("example")) {
    const examples = lesson.grammar.examples;
    return `Bu darsning grammatika misollar:\n${examples.map((e, i) => `${i + 1}. ${e}`).join("\n")}\n\nQoidasi: ${lesson.grammar.rule}`;
  }

  // Reading questions
  if (
    msg.includes("reading") ||
    msg.includes("hikoya") ||
    msg.includes("matn") ||
    msg.includes("passage")
  ) {
    return `📖 Bugungi reading:\n\n"${lesson.reading.passage}"\n\nBu matnda ${lesson.reading.questions.length} ta savol bor. O'qib, tushunishga harakat qiling! 🎯`;
  }

  // Words list
  if (
    msg.includes("so'zlar") ||
    msg.includes("words") ||
    msg.includes("vocabulary") ||
    msg.includes("lug'at")
  ) {
    return `📚 Bugungi ${lesson.words.length} ta so'z:\n${lesson.words.map((w, i) => `${i + 1}. ${w.english} — ${w.uzbek}`).join("\n")}`;
  }

  // Help / what to do
  if (
    msg.includes("nima") &&
    (msg.includes("qilish") || msg.includes("qila"))
  ) {
    return `Bu darsda qilish kerak:\n1. 📚 10 ta yangi so'z o'rganish\n2. 📖 Reading matni o'qish\n3. 📘 Grammatika qoidasini o'rganish: "${lesson.grammar.title}"\n4. ✅ Mini practice yechish\n\nBoshlang! 🚀`;
  }

  // Goal
  if (msg.includes("maqsad") || msg.includes("goal") || msg.includes("bugun")) {
    return `Bugungi dars maqsadi: "${lesson.goal}"\n\nGrammatika: ${lesson.grammar.title}\n\nSo'zlar soni: ${lesson.words.length}\n\nHarakatga kiring! 💪`;
  }

  // Greeting
  if (
    msg.includes("salom") ||
    msg.includes("hello") ||
    msg.includes("hi") ||
    msg.includes("hey")
  ) {
    return `Salom! 👋 Men "${lesson.title}" darsi uchun AI o'qituvchiman.\n\nMendan so'rashingiz mumkin:\n• So'z ma'nosi (misol: "cat nima degani?")\n• Grammatika qoidasi\n• Reading matni\n• Bugungi so'zlar ro'yxati\n\nNima o'rganishni xohlaysiz? 😊`;
  }

  // Difficulty
  if (
    msg.includes("qiyin") ||
    msg.includes("tushunmadim") ||
    msg.includes("difficult") ||
    msg.includes("confus")
  ) {
    return `Tushunib olish qiyin tuyulyaptimi? Xavotirlanmang! 😊\n\nQoidani yana ko'rib chiqing: ${lesson.grammar.rule}\n\nMisollar:\n${lesson.grammar.examples
      .slice(0, 2)
      .map((e, i) => `${i + 1}. ${e}`)
      .join("\n")}\n\nKonkret savollaringizni so'rang — yordam beraman! 🤝`;
  }

  // Praise / encouragement
  if (
    msg.includes("rahmat") ||
    msg.includes("thanks") ||
    msg.includes("thank you") ||
    msg.includes("yaxshi")
  ) {
    return "Marhamat! 😊 Davom eting, siz ajoyib o'qiyapsiz! Har kun bitta dars — 30 kunda ingliz tilini bilib olasiz! 🌟💪";
  }

  // Default - provide lesson overview
  return `"${lesson.title}" darsi haqida savolingizga javob berishga harakat qilaman. 🤔\n\nAniqlash uchun so'rang:\n• "So'z ro'yxatini ko'rsat"\n• "Grammatika qoidasi nima?"\n• "Misol ber"\n• "Reading matni ko'rsat"\n\nYoki konkret so'zni so'rang: "${lesson.words[0]?.english} nima degani?"`;
}

export async function POST(req: NextRequest) {
  try {
    const authUser = getUserFromRequest(req);
    if (!authUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = (await req.json()) as AiRequest;
    const { message, lessonId } = body;

    if (!message || !lessonId) {
      return NextResponse.json(
        { error: "message and lessonId required" },
        { status: 400 },
      );
    }

    const reply = buildResponse(message, lessonId);
    return NextResponse.json({ reply });
  } catch {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
