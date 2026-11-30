import type { LessonContent } from "@/shared/curriculum/lessons";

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
  A: "Make a hand motion like biting an apple",
  B: "Bounce a ball by tapping down twice",
  C: "Draw a half-moon with your hand",
  D: "Tap the table lightly like a drum",
  E: "Smile and bring your hand near your ear to listen",
  F: "Blow like a leaf flying away",
  G: "Draw a circle and say 'go-go'",
  H: "Raise your hand and say hello",
  I: "Show one finger",
  J: "Curl down like a hook",
  K: "Make a 'kick' motion with your hand",
  L: "Show a corner shape",
  M: "Close your lips and say 'mmm'",
  N: "Bring a finger near your nose and say 'nnn'",
  O: "Make your mouth into a big circle",
  P: "Say 'p-p-p' like a popping bubble",
  Q: "Say 'kw' quickly and stretch your hand forward",
  R: "Say 'rrrr' like a moving car",
  S: "Slide your hand like a snake",
  T: "Tap the tip of your tongue and say 't-t-t'",
  U: "Move upward like lifting a cup",
  V: "Say 'v' with a victory sign",
  W: "Wave your hand like drawing a wave",
  X: "Cross your hands",
  Y: "Move like spinning a yo-yo",
  Z: "Draw a Z in the air",
};

const writingHintByLetter: Record<string, string> = {
  A: "Two lines meeting at the top + a middle line",
  B: "A long line and two bumps",
  C: "An open circle",
  D: "A line + a big half-circle",
  E: "Three comb-like lines",
  F: "Like E, but without the bottom line",
  G: "A small line inside C",
  H: "Two lines with a bridge in the middle",
  I: "One straight line",
  J: "Curves down into a hook",
  K: "A line with two slanted arms",
  L: "A corner shape",
  M: "Two little hills",
  N: "One hill",
  O: "A round, sweet bubble",
  P: "One bubble on a stick",
  Q: "Add a tiny tail to O",
  R: "A little leg after P",
  S: "A snake path",
  T: "An umbrella pole",
  U: "A cup that curves from the bottom",
  V: "Two slanted lines meeting at the bottom",
  W: "Two Vs side by side",
  X: "Two crossing sticks",
  Y: "A split at the top with one line going down",
  Z: "A top line, bottom line, and diagonal connector",
};

const badgeBank = [
  { name: "Little Listener", idea: "Ear icon + gold star" },
  { name: "Word Explorer", idea: "Magnifier + colorful letter blocks" },
  { name: "Brave Repeater", idea: "Microphone + shield" },
  { name: "Phonics Ninja", idea: "Letter + lightning" },
  { name: "Story Star", idea: "Book + shining star" },
];

const encouragement = [
  "Great try!",
  "You are learning fast!",
  "Almost there, superstar!",
  "Let's do it together!",
  "One more time, you can do it!",
];

const parentTips = [
  "Practice for 7 minutes a day: listen → repeat → choose a picture.",
  "Do not punish mistakes; praise first, then repeat the correct answer with audio.",
  "Do not force reading too early; build sound and image recognition first, then move to letters.",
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
