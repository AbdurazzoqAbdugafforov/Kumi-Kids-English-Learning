import type { LessonContent } from "@/lib/lessons";

export interface KidsFlashcardVisual {
  word: string;
  visual: string;
}

export interface KidsPhonicsItem {
  letter: string;
  sound: string;
  action: string;
  writingHint: string;
}

export interface KidsStoryQuestion {
  prompt: string;
  options: string[];
  answer: string;
}

export interface KidsToolkit {
  focusWords: string[];
  flashcardVisuals: KidsFlashcardVisual[];
  listenRepeatWords: string[];
  colorPalette: { name: string; hex: string }[];
  uxGuide: {
    navigation: string[];
    fonts: string[];
    audioGuide: string[];
  };
  gameIdeas: string[];
  badge: { name: string; idea: string };
  encouragement: string[];
  parentTips: string[];
  phonics: KidsPhonicsItem[];
  story: {
    title: string;
    lines: string[];
    sceneIdeas: string[];
    questions: KidsStoryQuestion[];
  };
}

const soundByLetter: Record<string, string> = {
  A: "/æ/",
  B: "/b/",
  C: "/k/",
  D: "/d/",
  E: "/e/",
  F: "/f/",
  G: "/g/",
  H: "/h/",
  I: "/ɪ/",
  J: "/dʒ/",
  K: "/k/",
  L: "/l/",
  M: "/m/",
  N: "/n/",
  O: "/ɒ/",
  P: "/p/",
  Q: "/kw/",
  R: "/r/",
  S: "/s/",
  T: "/t/",
  U: "/ʌ/",
  V: "/v/",
  W: "/w/",
  X: "/ks/",
  Y: "/j/",
  Z: "/z/",
};

const actionByLetter: Record<string, string> = {
  A: "Olma tishlaganday qo'l harakati",
  B: "To'pni sakratganday ikki marta pastga urish",
  C: "Qo'l bilan yarim oy chizish",
  D: "Nog'ora urayotganday stolga yengil urish",
  E: "Kulib qo'lni quloq oldiga olib eshitish",
  F: "Barg uchayotganday puflash",
  G: "Dumaloq chizib 'go-go' deyish",
  H: "Qo'lni yuqoriga ko'tarib salom berish",
  I: "Bitta barmoqni ko'rsatish",
  J: "Ilgak chizganday pastga qayirish",
  K: "Qo'l bilan 'kick' harakati",
  L: "Burchak shakli ko'rsatish",
  M: "Labni yopib 'mmm' deyish",
  N: "Burun yoniga barmoq olib 'nnn' deyish",
  O: "Og'izni katta dumaloq qilish",
  P: "Pufak portlaganday 'p-p-p'",
  Q: "Tez 'kw' deyib qo'lni oldinga uzatish",
  R: "Mashina yurayotganday 'rrrr'",
  S: "Ilon kabi qo'lni sirg'alitish",
  T: "Til uchini urib 't-t-t'",
  U: "Kubok ko'targanday yuqoriga harakat",
  V: "G'alaba belgisi bilan 'v'",
  W: "To'lqin chizganday qo'lni tebratish",
  X: "Qo'llarni kesishgan holatga keltirish",
  Y: "Yo-yo aylantirganday harakat",
  Z: "Havoga Z chizish",
};

const writingHintByLetter: Record<string, string> = {
  A: "Tepada uchrashgan ikki chiziq + o'rtada chiziq",
  B: "Uzun tayoq va ikki do'mboqcha",
  C: "Ochilgan doira",
  D: "Tayoq + katta yarim doira",
  E: "Taroq kabi uchta chiziq",
  F: "E ga o'xshaydi, pastki chiziqsiz",
  G: "C ichiga kichik chiziq",
  H: "Ikki tayoq, o'rtada ko'prik",
  I: "Bitta tik chiziq",
  J: "Pastga tushib ilgak bo'ladi",
  K: "Tayoq va ikki qiya qo'l",
  L: "Burchakcha",
  M: "Ikki tog'cha",
  N: "Bir tog'cha",
  O: "Shirin do'mboqcha",
  P: "Tayoq ustida bitta pufakcha",
  Q: "O ga kichik dumcha qo'shiladi",
  R: "P dan keyin oyoqcha",
  S: "Ilon yo'li",
  T: "Soyabon ustuni",
  U: "Pastdan aylangan kubok",
  V: "Pastda uchrashgan ikki qiya chiziq",
  W: "Ikki V yonma-yon",
  X: "Kesishgan ikki tayoq",
  Y: "Tepada shoxlanib pastga bitta tayoq",
  Z: "Yuqori-pastki chiziq va qiya bog'lanish",
};

const badgeBank = [
  { name: "Little Listener", idea: "Quloqcha + oltin yulduz" },
  { name: "Word Explorer", idea: "Lupa + rangli harf kubiklari" },
  { name: "Brave Repeater", idea: "Mikrofon + qalqon" },
  { name: "Phonics Ninja", idea: "Harf + chaqmoq" },
  { name: "Story Star", idea: "Kitob + porloq yulduz" },
];

const encouragement = [
  "Great try!",
  "You are learning fast!",
  "Almost there, superstar!",
  "Let's do it together!",
  "One more time, you can do it!",
];

const parentTips = [
  "Har kuni 7 daqiqa: eshitish → qaytarish → rasmni tanlash tartibida mashq qiling.",
  "Xato uchun urishmang, avval maqtov bering, keyin to'g'ri variantni audio bilan qaytaring.",
  "Matnni majburlamang, avval tovush va rasmni mustahkamlab keyin harfga o'ting.",
];

function normalizeWord(raw: string) {
  const cleaned = raw.includes("-") ? (raw.split("-").at(-1) ?? raw) : raw;
  return cleaned.trim().toLowerCase();
}

function visualForWord(word: string) {
  return `Katta rangli ${word} rasmi, oq fon, qalin kontur, bitta kulgili emoji bilan.`;
}

function paletteForDay(day: number) {
  const palettes = [
    [
      { name: "Sun Yellow", hex: "#FFD93D" },
      { name: "Mint Green", hex: "#6BCB77" },
      { name: "Sky Blue", hex: "#4D96FF" },
      { name: "Soft Pink", hex: "#FF8FAB" },
    ],
    [
      { name: "Orange Pop", hex: "#FFB703" },
      { name: "Aqua", hex: "#2EC4B6" },
      { name: "Lavender", hex: "#B8B8FF" },
      { name: "Cream", hex: "#FFF8E7" },
    ],
  ];
  return palettes[day % 2];
}

export function buildKidsLessonToolkit(lesson: LessonContent): KidsToolkit {
  const focusWords = lesson.words
    .slice(0, 5)
    .map((item) => normalizeWord(item.english));

  const flashcardVisuals = focusWords.map((word) => ({
    word,
    visual: visualForWord(word),
  }));

  const uniqueLetters = Array.from(
    new Set(
      focusWords
        .map((word) => word[0]?.toUpperCase())
        .filter((letter): letter is string => Boolean(letter)),
    ),
  ).slice(0, 4);

  const phonics = uniqueLetters.map((letter) => ({
    letter,
    sound: soundByLetter[letter] ?? "/sound/",
    action: actionByLetter[letter] ?? "Qo'l bilan harfni havoga chizing",
    writingHint:
      writingHintByLetter[letter] ?? "Harf shaklini katta qilib chizing",
  }));

  const firstWord = focusWords[0] ?? "cat";
  const secondWord = focusWords[1] ?? "dog";

  const storyLines = [
    `Tom sees a ${firstWord}.`,
    `The ${firstWord} is happy.`,
    `A ${secondWord} comes to play.`,
    `Tom, ${firstWord}, and ${secondWord} jump together.`,
    "They smile and say bye-bye.",
  ];

  const sceneIdeas = [
    `Tom ekranning chap tomonida, yonida ${firstWord} rasmi paydo bo'ladi.`,
    `${firstWord} ustida kichik yulduzcha animatsiyasi yonadi.`,
    `${secondWord} yugurib kiradi va dumini qimirlatadi.`,
    "Uchovlon sakrash animatsiyasi bo'ladi.",
    "Yakunida quyosh va tabassum stikerlari chiqadi.",
  ];

  const storyQuestions: KidsStoryQuestion[] = [
    {
      prompt: "Who comes to play?",
      options: [secondWord, firstWord, "book"],
      answer: secondWord,
    },
    {
      prompt: "How do they feel?",
      options: ["happy", "sad", "angry"],
      answer: "happy",
    },
  ];

  return {
    focusWords,
    flashcardVisuals,
    listenRepeatWords: focusWords,
    colorPalette: paletteForDay(lesson.day),
    uxGuide: {
      navigation: [
        "Navigatsiyada matndan ko'ra ikonka tugmalarni ishlating (🎧, 🖼, 🎤, ⭐).",
        "Har ekranda bitta asosiy action qoldiring, ortiqcha tugmalarni yashiring.",
        "Progressni katta nuqta yoki bosqich badge bilan ko'rsating.",
      ],
      fonts: [
        "Sans-serif, x-height baland shrift ishlating.",
        "Body matnni kamida 18px, sarlavhani 24px+ qiling.",
        "Semibold/Bold va keng line-height o'qishni yengillashtiradi.",
      ],
      audioGuide: [
        "Har ekran boshida 1 marta qisqa ovozli yo'l-yo'riq bering.",
        "Har bo'limda qayta eshitish tugmasi bo'lsin.",
        "Sekin/oddiy tezlik rejimi bilan audio tempni boshqarish imkonini bering.",
      ],
    },
    gameIdeas: [
      "Sound → Picture: audio eshitib mos rasmni tanla",
      "Pop the Word: aytilgan so'z pufagini bos",
      "Shadow Match: rasmni soyasi bilan bog'la",
    ],
    badge: badgeBank[(lesson.day - 1) % badgeBank.length],
    encouragement,
    parentTips,
    phonics,
    story: {
      title: "Mini Story Time",
      lines: storyLines,
      sceneIdeas,
      questions: storyQuestions,
    },
  };
}
