export interface LessonWord {
  english: string;
  uzbek: string;
}

export interface LessonPracticeQuestion {
  prompt: string;
  options: string[];
  answer: string;
}

export interface LessonReading {
  passage: string;
  questions: LessonPracticeQuestion[];
}

export interface LessonGrammar {
  title: string;
  rule: string;
  examples: string[];
  exercises: LessonPracticeQuestion[];
}

export interface LessonContent {
  id: string;
  day: number;
  category: "Vocabulary" | "Grammar" | "Reading" | "Numbers" | "Alphabet";
  group:
    | "Starter Pack"
    | "Animal World"
    | "Alphabet Adventure"
    | "Numbers Adventure"
    | "Story Time";
  title: string;
  emoji: string;
  goal: string;
  videoTitle: string;
  videoUrl: string;
  videoWatchUrl: string;
  points: string[];
  words: LessonWord[];
  practice: LessonPracticeQuestion[];
  reading: LessonReading;
  grammar: LessonGrammar;
}

const BASE_LESSONS: LessonContent[] = [
  // ── DAY 1 ──────────────────────────────────────────────────────────────────
  {
    id: "alphabet-a-to-m",
    day: 1,
    category: "Alphabet",
    group: "Alphabet Adventure",
    title: "Alifbo: A dan M gacha",
    emoji: "🔠",
    goal: "Alfavitning birinchi yarmini hayvon so'zlari bilan o'rganish",
    videoTitle: "ABC Song A-M",
    videoUrl: "https://www.youtube.com/embed/eeg9jz3K2zE",
    videoWatchUrl: "https://www.youtube.com/watch?v=eeg9jz3K2zE",
    points: [
      "A is for Ant",
      "B is for Bear",
      "C is for Cat",
      "M is for Monkey",
    ],
    words: [
      { english: "A - Ant", uzbek: "A - chumoli" },
      { english: "B - Bear", uzbek: "B - ayiq" },
      { english: "C - Cat", uzbek: "C - mushuk" },
      { english: "D - Dog", uzbek: "D - it" },
      { english: "E - Elephant", uzbek: "E - fil" },
      { english: "F - Fish", uzbek: "F - baliq" },
      { english: "G - Goat", uzbek: "G - echki" },
      { english: "H - Horse", uzbek: "H - ot" },
      { english: "I - Iguana", uzbek: "I - iguana" },
      { english: "M - Monkey", uzbek: "M - maymun" },
    ],
    practice: [
      {
        prompt: "Which letter starts the word Cat?",
        options: ["C", "K", "D", "A"],
        answer: "C",
      },
      {
        prompt: "A is for…",
        options: ["Ant", "Bird", "Monkey", "Zebra"],
        answer: "Ant",
      },
      {
        prompt: "Which letter comes after D?",
        options: ["C", "E", "F", "B"],
        answer: "E",
      },
    ],
    reading: {
      passage:
        "Ali has a cat. The cat is small. The cat is white. Ali loves his cat. The cat likes fish.",
      questions: [
        {
          prompt: "What color is the cat?",
          options: ["black", "white", "brown", "orange"],
          answer: "white",
        },
        {
          prompt: "What does the cat like?",
          options: ["milk", "fish", "bread", "apples"],
          answer: "fish",
        },
        {
          prompt: "How does Ali feel about the cat?",
          options: ["afraid", "bored", "loves it", "angry"],
          answer: "loves it",
        },
      ],
    },
    grammar: {
      title: "am / is / are — kirish",
      rule: '"am" — I uchun. "is" — u (bitta) uchun. "are" — siz/biz/ular uchun.',
      examples: [
        "I am a student.",
        "The cat is small.",
        "They are friends.",
        "We are happy.",
      ],
      exercises: [
        {
          prompt: "I ___ a student.",
          options: ["am", "is", "are", "be"],
          answer: "am",
        },
        {
          prompt: "The cat ___ white.",
          options: ["am", "is", "are", "be"],
          answer: "is",
        },
        {
          prompt: "We ___ friends.",
          options: ["am", "is", "are", "be"],
          answer: "are",
        },
      ],
    },
  },
  // ── DAY 2 ──────────────────────────────────────────────────────────────────
  {
    id: "alphabet-n-to-z",
    day: 2,
    category: "Alphabet",
    group: "Alphabet Adventure",
    title: "Alifbo: N dan Z gacha",
    emoji: "🧩",
    goal: "Alfavitning ikkinchi yarmini o'rganish",
    videoTitle: "ABC Song N-Z",
    videoUrl: "https://www.youtube.com/embed/jmQjM4YH5a0",
    videoWatchUrl: "https://www.youtube.com/watch?v=jmQjM4YH5a0",
    points: [
      "N is for Nest",
      "P is for Panda",
      "T is for Tiger",
      "Z is for Zebra",
    ],
    words: [
      { english: "N - Nest", uzbek: "N - in" },
      { english: "O - Owl", uzbek: "O - boyo'g'li" },
      { english: "P - Panda", uzbek: "P - panda" },
      { english: "Q - Queen", uzbek: "Q - qirolicha" },
      { english: "R - Rabbit", uzbek: "R - quyon" },
      { english: "S - Snake", uzbek: "S - ilon" },
      { english: "T - Tiger", uzbek: "T - yo'lbars" },
      { english: "U - Umbrella", uzbek: "U - soyabon" },
      { english: "W - Whale", uzbek: "W - kit" },
      { english: "Z - Zebra", uzbek: "Z - zebra" },
    ],
    practice: [
      {
        prompt: "Z is for…",
        options: ["Zebra", "Fox", "Owl", "Panda"],
        answer: "Zebra",
      },
      {
        prompt: "Which word starts with T?",
        options: ["Tiger", "Elephant", "Owl", "Rabbit"],
        answer: "Tiger",
      },
      {
        prompt: "Which letter comes after N?",
        options: ["O", "M", "P", "Q"],
        answer: "O",
      },
    ],
    reading: {
      passage:
        "The zoo has a zebra and a tiger. The tiger is big and strong. The zebra is fast. The owl is in a tree. The rabbit is small.",
      questions: [
        {
          prompt: "Where are the animals?",
          options: ["forest", "zoo", "farm", "park"],
          answer: "zoo",
        },
        {
          prompt: "What is the tiger like?",
          options: ["small and slow", "big and strong", "funny", "white"],
          answer: "big and strong",
        },
        {
          prompt: "Where is the owl?",
          options: ["in a cage", "in water", "in a tree", "on the ground"],
          answer: "in a tree",
        },
      ],
    },
    grammar: {
      title: "am / is / are — savollar",
      rule: "Savol tuzish uchun am/is/are ni gap boshiga qo'yamiz.",
      examples: [
        "Are you a student?",
        "Is the cat white?",
        "Is she happy?",
        "Are they big?",
      ],
      exercises: [
        {
          prompt: "___ the tiger big?",
          options: ["Am", "Is", "Are", "Be"],
          answer: "Is",
        },
        {
          prompt: "___ you a student?",
          options: ["Am", "Is", "Are", "Be"],
          answer: "Are",
        },
        {
          prompt: "___ the rabbits fast?",
          options: ["Am", "Is", "Are", "Be"],
          answer: "Are",
        },
      ],
    },
  },
  // ── DAY 3 ──────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-basics",
    day: 3,
    category: "Vocabulary",
    group: "Animal World",
    title: "Hayvonlar: Asosiy So'zlar",
    emoji: "🧠",
    goal: "Birinchi hayvon so'zlarini yodlash",
    videoTitle: "First Words for Kids",
    videoUrl: "https://www.youtube.com/embed/eeg9jz3K2zE",
    videoWatchUrl: "https://www.youtube.com/watch?v=eeg9jz3K2zE",
    points: ["cat = mushuk", "dog = it", "lion = sher", "bird = qush"],
    words: [
      { english: "cat", uzbek: "mushuk" },
      { english: "dog", uzbek: "it" },
      { english: "lion", uzbek: "sher" },
      { english: "bird", uzbek: "qush" },
      { english: "fish", uzbek: "baliq" },
      { english: "frog", uzbek: "qurbaqa" },
      { english: "horse", uzbek: "ot" },
      { english: "deer", uzbek: "bug'u" },
      { english: "duck", uzbek: "o'rdak" },
      { english: "wolf", uzbek: "bo'ri" },
    ],
    practice: [
      {
        prompt: '"mushuk" in English is…',
        options: ["dog", "cat", "book", "apple"],
        answer: "cat",
      },
      {
        prompt: "Which one can fly?",
        options: ["dog", "bird", "frog", "fish"],
        answer: "bird",
      },
      {
        prompt: '"baliq" in English is…',
        options: ["frog", "horse", "fish", "duck"],
        answer: "fish",
      },
    ],
    reading: {
      passage:
        "In the forest there are many animals. The fox is clever. The rabbit is fast. The wolf is strong. The deer runs quickly. They all live together.",
      questions: [
        {
          prompt: "Where do the animals live?",
          options: ["zoo", "farm", "forest", "house"],
          answer: "forest",
        },
        {
          prompt: "What is the fox?",
          options: ["fast", "clever", "slow", "weak"],
          answer: "clever",
        },
        {
          prompt: "What is the wolf?",
          options: ["small", "funny", "strong", "lazy"],
          answer: "strong",
        },
      ],
    },
    grammar: {
      title: "am / is / are — inkor (not)",
      rule: "Inkor: am not / is not (isn't) / are not (aren't).",
      examples: [
        "I am not sad.",
        "The cat is not big.",
        "They are not tired.",
        "She is not angry.",
      ],
      exercises: [
        {
          prompt: "I ___ not a teacher.",
          options: ["am", "is", "are", "be"],
          answer: "am",
        },
        {
          prompt: "The dog ___ not small.",
          options: ["am", "is", "are", "be"],
          answer: "is",
        },
        {
          prompt: "They ___ not wolves.",
          options: ["am", "is", "are", "be"],
          answer: "are",
        },
      ],
    },
  },
  // ── DAY 4 ──────────────────────────────────────────────────────────────────
  {
    id: "animal-friends",
    day: 4,
    category: "Vocabulary",
    group: "Animal World",
    title: "Hayvon Do'stlar",
    emoji: "🐾",
    goal: "Ko'proq hayvon so'zlarini o'rganish",
    videoTitle: "Animals for Kids",
    videoUrl: "https://www.youtube.com/embed/jmQjM4YH5a0",
    videoWatchUrl: "https://www.youtube.com/watch?v=jmQjM4YH5a0",
    points: ["lion = sher", "rabbit = quyon", "monkey = maymun", "bear = ayiq"],
    words: [
      { english: "lion", uzbek: "sher" },
      { english: "rabbit", uzbek: "quyon" },
      { english: "monkey", uzbek: "maymun" },
      { english: "bird", uzbek: "qush" },
      { english: "turtle", uzbek: "toshbaqa" },
      { english: "elephant", uzbek: "fil" },
      { english: "zebra", uzbek: "zebra" },
      { english: "bear", uzbek: "ayiq" },
      { english: "fox", uzbek: "tulki" },
      { english: "giraffe", uzbek: "jirafa" },
    ],
    practice: [
      {
        prompt: '"sher" in English is…',
        options: ["lion", "tiger", "rabbit", "bird"],
        answer: "lion",
      },
      {
        prompt: '"fil" in English is…',
        options: ["elephant", "turtle", "cat", "fox"],
        answer: "elephant",
      },
      {
        prompt: "The tallest animal is the…",
        options: ["bear", "rabbit", "giraffe", "turtle"],
        answer: "giraffe",
      },
    ],
    reading: {
      passage:
        "My friend has a dog. The dog is brown. It is not big. It is friendly and playful. My friend loves his dog very much. They play together every day.",
      questions: [
        {
          prompt: "What color is the dog?",
          options: ["white", "black", "brown", "orange"],
          answer: "brown",
        },
        {
          prompt: "Is the dog big?",
          options: [
            "yes, it is very big",
            "no, it is not big",
            "yes, a little",
            "we don't know",
          ],
          answer: "no, it is not big",
        },
        {
          prompt: "What do the friend and dog do together?",
          options: ["sleep", "eat", "study", "play"],
          answer: "play",
        },
      ],
    },
    grammar: {
      title: "a / an — noaniq artikl",
      rule: '"a" — undosh tovush bilan boshlangan so\'z oldidan. "an" — unli tovush (a,e,i,o,u) bilan boshlangan so\'z oldidan.',
      examples: ["a cat", "a dog", "an elephant", "an apple"],
      exercises: [
        {
          prompt: "___ elephant is big.",
          options: ["a", "an", "the", "—"],
          answer: "an",
        },
        {
          prompt: "___ dog is friendly.",
          options: ["a", "an", "the", "—"],
          answer: "a",
        },
        {
          prompt: "I see ___ owl in the tree.",
          options: ["a", "an", "the", "—"],
          answer: "an",
        },
      ],
    },
  },
  // ── DAY 5 ──────────────────────────────────────────────────────────────────
  {
    id: "numbers-1-to-20",
    day: 5,
    category: "Numbers",
    group: "Numbers Adventure",
    title: "Raqamlar: 1 dan 20 gacha",
    emoji: "🔢",
    goal: "Bir dan yigirmaga qadar sanashni o'rganish",
    videoTitle: "Counting 1 to 20",
    videoUrl: "https://www.youtube.com/embed/usEz58BblMY",
    videoWatchUrl: "https://www.youtube.com/watch?v=usEz58BblMY",
    points: ["1 = one", "5 = five", "10 = ten", "20 = twenty"],
    words: [
      { english: "one", uzbek: "bir" },
      { english: "two", uzbek: "ikki" },
      { english: "three", uzbek: "uch" },
      { english: "four", uzbek: "to'rt" },
      { english: "five", uzbek: "besh" },
      { english: "six", uzbek: "olti" },
      { english: "seven", uzbek: "yetti" },
      { english: "eight", uzbek: "sakkiz" },
      { english: "nine", uzbek: "to'qqiz" },
      { english: "ten", uzbek: "o'n" },
    ],
    practice: [
      {
        prompt: "What comes after 9?",
        options: ["10", "11", "8", "12"],
        answer: "10",
      },
      {
        prompt: '"besh" in English is…',
        options: ["four", "six", "five", "three"],
        answer: "five",
      },
      {
        prompt: '"sakkiz" in English is…',
        options: ["seven", "eight", "nine", "six"],
        answer: "eight",
      },
    ],
    reading: {
      passage:
        "I have five apples. My sister has three books. We have ten cats in our class! My teacher gives us eight pencils. There are six windows in our room.",
      questions: [
        {
          prompt: "How many apples does the child have?",
          options: ["three", "four", "five", "six"],
          answer: "five",
        },
        {
          prompt: "How many books does the sister have?",
          options: ["two", "three", "four", "five"],
          answer: "three",
        },
        {
          prompt: "How many pencils does the teacher give?",
          options: ["six", "seven", "eight", "ten"],
          answer: "eight",
        },
      ],
    },
    grammar: {
      title: "the — aniq artikl",
      rule: '"the" — ma\'lum, tanish narsalar oldidan ishlatiladi. Hamma bilgan narsa oldida "the" qo\'yamiz.',
      examples: [
        "The sun is hot.",
        "The cat is white.",
        "Close the door.",
        "The sky is blue.",
      ],
      exercises: [
        {
          prompt: "___ sun is very hot today.",
          options: ["A", "An", "The", "—"],
          answer: "The",
        },
        {
          prompt: "Open ___ window, please.",
          options: ["a", "an", "the", "—"],
          answer: "the",
        },
        {
          prompt: "___ moon is bright tonight.",
          options: ["A", "An", "The", "—"],
          answer: "The",
        },
      ],
    },
  },
  // ── DAY 6 ──────────────────────────────────────────────────────────────────
  {
    id: "numbers-20-to-100",
    day: 6,
    category: "Numbers",
    group: "Numbers Adventure",
    title: "Raqamlar: 20 dan 100 gacha",
    emoji: "💯",
    goal: "Yuzgacha sanashni mashq qilish",
    videoTitle: "Counting to 100 for Kids",
    videoUrl: "https://www.youtube.com/embed/usEz58BblMY",
    videoWatchUrl: "https://www.youtube.com/watch?v=usEz58BblMY",
    points: ["30 = thirty", "50 = fifty", "70 = seventy", "100 = one hundred"],
    words: [
      { english: "eleven", uzbek: "o'n bir" },
      { english: "twelve", uzbek: "o'n ikki" },
      { english: "fifteen", uzbek: "o'n besh" },
      { english: "twenty", uzbek: "yigirma" },
      { english: "thirty", uzbek: "o'ttiz" },
      { english: "forty", uzbek: "qirq" },
      { english: "fifty", uzbek: "ellik" },
      { english: "sixty", uzbek: "oltmish" },
      { english: "seventy", uzbek: "yetmish" },
      { english: "one hundred", uzbek: "yuz" },
    ],
    practice: [
      {
        prompt: "What is 50 in English?",
        options: ["fifteen", "fifty", "forty", "sixty"],
        answer: "fifty",
      },
      {
        prompt: '"yuz" in English is…',
        options: ["ten", "one hundred", "ninety", "one thousand"],
        answer: "one hundred",
      },
      {
        prompt: "Which comes after 70?",
        options: ["80", "60", "90", "75"],
        answer: "80",
      },
    ],
    reading: {
      passage:
        "My school has fifty students. Our class has twenty desks. I am in room thirty. There are sixty books in our library. The school has one hundred chairs.",
      questions: [
        {
          prompt: "How many students does the school have?",
          options: ["twenty", "thirty", "fifty", "sixty"],
          answer: "fifty",
        },
        {
          prompt: "How many desks are in the class?",
          options: ["ten", "fifteen", "twenty", "thirty"],
          answer: "twenty",
        },
        {
          prompt: "How many books are in the library?",
          options: ["thirty", "fifty", "sixty", "one hundred"],
          answer: "sixty",
        },
      ],
    },
    grammar: {
      title: "a / an / the — takrorlash",
      rule: "a/an = noaniq (birinchi marta). the = aniq (tanish, ma'lum). Ba'zan artikl kerak emas: I like cats (umuman).",
      examples: [
        "I have a dog. The dog is brown.",
        "She is an engineer.",
        "I love music (not: the music).",
        "The moon is bright.",
      ],
      exercises: [
        {
          prompt: "I have ___ cat. ___ cat is grey.",
          options: ["a / The", "the / A", "an / The", "a / A"],
          answer: "a / The",
        },
        {
          prompt: "She is ___ honest person.",
          options: ["a", "an", "the", "—"],
          answer: "an",
        },
        {
          prompt: "I like ___ football. (general)",
          options: ["a", "an", "the", "—"],
          answer: "—",
        },
      ],
    },
  },
  // ── DAY 7 ──────────────────────────────────────────────────────────────────
  {
    id: "grammar-am-is-are",
    day: 7,
    category: "Grammar",
    group: "Animal World",
    title: "Grammatika: am / is / are",
    emoji: "📘",
    goal: "Hayvonlar haqida oddiy gaplar tuzish",
    videoTitle: "am / is / are for Children",
    videoUrl: "https://www.youtube.com/embed/3S5M8vYQ7F0",
    videoWatchUrl: "https://www.youtube.com/watch?v=3S5M8vYQ7F0",
    points: [
      "I am a little fox.",
      "It is a rabbit.",
      "They are birds.",
      "She is happy.",
    ],
    words: [
      { english: "I am", uzbek: "men ...man" },
      { english: "He is", uzbek: "u ... (erkak)" },
      { english: "She is", uzbek: "u ... (ayol)" },
      { english: "It is", uzbek: "u ... (narsa/hayvon)" },
      { english: "We are", uzbek: "biz ...miz" },
      { english: "They are", uzbek: "ular ..." },
      { english: "You are", uzbek: "sen/siz ..." },
      { english: "student", uzbek: "o'quvchi" },
      { english: "teacher", uzbek: "o'qituvchi" },
      { english: "friend", uzbek: "do'st" },
    ],
    practice: [
      {
        prompt: "I ___ a student.",
        options: ["am", "is", "are", "be"],
        answer: "am",
      },
      {
        prompt: "She ___ my friend.",
        options: ["am", "is", "are", "be"],
        answer: "is",
      },
      {
        prompt: "They ___ happy.",
        options: ["am", "is", "are", "be"],
        answer: "are",
      },
    ],
    reading: {
      passage:
        "This is my friend Doniyor. He is a student. He is smart and kind. His cat is small and white. They are good friends. I am also his friend.",
      questions: [
        {
          prompt: "What is Doniyor?",
          options: ["teacher", "doctor", "student", "driver"],
          answer: "student",
        },
        {
          prompt: "What is Doniyor like?",
          options: [
            "lazy and angry",
            "smart and kind",
            "sad and tired",
            "big and strong",
          ],
          answer: "smart and kind",
        },
        {
          prompt: "What is the cat like?",
          options: [
            "big and black",
            "small and white",
            "fast and brown",
            "old and grey",
          ],
          answer: "small and white",
        },
      ],
    },
    grammar: {
      title: "This / That — ko'rsatish olmoshi",
      rule: '"This" = yaqindagi narsa (bu). "That" = uzoqdagi narsa (u/o\'sha).',
      examples: [
        "This is my book.",
        "That is your bag.",
        "This cat is small.",
        "That dog is big.",
      ],
      exercises: [
        {
          prompt: "___ is my pen. (I am holding it)",
          options: ["That", "Those", "This", "These"],
          answer: "This",
        },
        {
          prompt: "___ is a big mountain. (far away)",
          options: ["This", "These", "That", "Those"],
          answer: "That",
        },
        {
          prompt: "___ is my teacher. (near me)",
          options: ["That", "Those", "These", "This"],
          answer: "This",
        },
      ],
    },
  },
  // ── DAY 8 ──────────────────────────────────────────────────────────────────
  {
    id: "reading-easy-sentences",
    day: 8,
    category: "Reading",
    group: "Story Time",
    title: "O'qish: Oson Gaplar",
    emoji: "📖",
    goal: "Qisqa hayvon gaplarini o'qish va tushunish",
    videoTitle: "Easy Reading Sentences",
    videoUrl: "https://www.youtube.com/embed/UhD2f4c1N70",
    videoWatchUrl: "https://www.youtube.com/watch?v=UhD2f4c1N70",
    points: [
      "This is a cat.",
      "The dog is big.",
      "I have a pet rabbit.",
      "These are birds.",
    ],
    words: [
      { english: "this", uzbek: "bu" },
      { english: "that", uzbek: "u / o'sha" },
      { english: "these", uzbek: "bular" },
      { english: "those", uzbek: "ular (uzoq)" },
      { english: "big", uzbek: "katta" },
      { english: "small", uzbek: "kichik" },
      { english: "have", uzbek: "ega bo'lmoq" },
      { english: "book", uzbek: "kitob" },
      { english: "red", uzbek: "qizil" },
      { english: "pet", uzbek: "uy hayvoni" },
    ],
    practice: [
      {
        prompt: '"This is a cat." What is it?',
        options: ["A dog", "A cat", "A bird", "A fish"],
        answer: "A cat",
      },
      {
        prompt: '"The dog is big." The dog is…',
        options: ["small", "big", "red", "old"],
        answer: "big",
      },
      {
        prompt: '"I have a red book." What color?',
        options: ["green", "black", "red", "blue"],
        answer: "red",
      },
    ],
    reading: {
      passage:
        "This is a book. The book is red. That is a bag. The bag is big and black. These are pencils. Those are desks. I have a small pet rabbit.",
      questions: [
        {
          prompt: "What color is the book?",
          options: ["black", "blue", "red", "green"],
          answer: "red",
        },
        {
          prompt: "What is big and black?",
          options: ["the book", "the bag", "the desk", "the rabbit"],
          answer: "the bag",
        },
        {
          prompt: "What pet does the person have?",
          options: ["cat", "dog", "rabbit", "fish"],
          answer: "rabbit",
        },
      ],
    },
    grammar: {
      title: "These / Those — ko'plik ko'rsatish",
      rule: '"These" = yaqindagi ko\'p narsalar. "Those" = uzoqdagi ko\'p narsalar.',
      examples: [
        "These are my books.",
        "Those are her pens.",
        "These cats are cute.",
        "Those birds are fast.",
      ],
      exercises: [
        {
          prompt: "___ are my friends. (near, many)",
          options: ["This", "That", "Those", "These"],
          answer: "These",
        },
        {
          prompt: "___ are big trees. (far, many)",
          options: ["This", "That", "These", "Those"],
          answer: "Those",
        },
        {
          prompt: "___ is a cool car. (far, one)",
          options: ["These", "Those", "This", "That"],
          answer: "That",
        },
      ],
    },
  },
  // ── DAY 9 ──────────────────────────────────────────────────────────────────
  {
    id: "reading-animal-story",
    day: 9,
    category: "Reading",
    group: "Story Time",
    title: "O'qish: Kichik Hayvon Hikoyasi",
    emoji: "🦊",
    goal: "Do'stlar haqidagi qisqa hikoyani o'qish",
    videoTitle: "Short Animal Story for Kids",
    videoUrl: "https://www.youtube.com/embed/vw2QHkQzPrw",
    videoWatchUrl: "https://www.youtube.com/watch?v=vw2QHkQzPrw",
    points: [
      "The fox is small.",
      "The rabbit is fast.",
      "The turtle is slow.",
      "They are friends.",
    ],
    words: [
      { english: "fox", uzbek: "tulki" },
      { english: "rabbit", uzbek: "quyon" },
      { english: "turtle", uzbek: "toshbaqa" },
      { english: "fast", uzbek: "tez" },
      { english: "slow", uzbek: "sekin" },
      { english: "friends", uzbek: "do'stlar" },
      { english: "run", uzbek: "yugurmoq" },
      { english: "jump", uzbek: "sakramoq" },
      { english: "hide", uzbek: "yashirinmoq" },
      { english: "play", uzbek: "o'ynamoq" },
    ],
    practice: [
      {
        prompt: "Who is fast in the story?",
        options: ["fox", "rabbit", "turtle", "bird"],
        answer: "rabbit",
      },
      {
        prompt: "The turtle is…",
        options: ["fast", "small", "slow", "happy"],
        answer: "slow",
      },
      {
        prompt: "At the end, they are…",
        options: ["angry", "friends", "sleepy", "hungry"],
        answer: "friends",
      },
    ],
    reading: {
      passage:
        "The fox and the rabbit are friends. The fox is clever and small. The rabbit is fast and white. The turtle is slow but kind. Every day they play, run and jump together. They are happy.",
      questions: [
        {
          prompt: "What color is the rabbit?",
          options: ["brown", "grey", "white", "yellow"],
          answer: "white",
        },
        {
          prompt: "What is the turtle like?",
          options: [
            "fast and angry",
            "slow but kind",
            "big and strong",
            "small and clever",
          ],
          answer: "slow but kind",
        },
        {
          prompt: "What do they do together?",
          options: [
            "sleep and eat",
            "study and work",
            "play, run and jump",
            "swim and fly",
          ],
          answer: "play, run and jump",
        },
      ],
    },
    grammar: {
      title: "this / that / these / those — takrorlash",
      rule: "Yaqin + bitta = This. Uzoq + bitta = That. Yaqin + ko'p = These. Uzoq + ko'p = Those.",
      examples: [
        "This is my rabbit.",
        "That fox is clever.",
        "These turtles are slow.",
        "Those rabbits are fast.",
      ],
      exercises: [
        {
          prompt: "___ are my books. (near, many)",
          options: ["This", "That", "Those", "These"],
          answer: "These",
        },
        {
          prompt: "___ is a big fox. (far, one)",
          options: ["These", "Those", "This", "That"],
          answer: "That",
        },
        {
          prompt: "___ turtle is slow. (near, one)",
          options: ["This", "That", "These", "Those"],
          answer: "This",
        },
      ],
    },
  },
  // ── DAY 10 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-colors",
    day: 10,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Ranglar",
    emoji: "🎨",
    goal: "Asosiy ranglarni ingliz tilida o'rganish",
    videoTitle: "Colors for Kids",
    videoUrl: "https://www.youtube.com/embed/yCjJyiqpAuU",
    videoWatchUrl: "https://www.youtube.com/watch?v=yCjJyiqpAuU",
    points: ["red = qizil", "blue = ko'k", "green = yashil", "yellow = sariq"],
    words: [
      { english: "red", uzbek: "qizil" },
      { english: "blue", uzbek: "ko'k" },
      { english: "green", uzbek: "yashil" },
      { english: "yellow", uzbek: "sariq" },
      { english: "white", uzbek: "oq" },
      { english: "black", uzbek: "qora" },
      { english: "orange", uzbek: "to'q sariq" },
      { english: "pink", uzbek: "pushti" },
      { english: "purple", uzbek: "binafsha" },
      { english: "brown", uzbek: "jigarrang" },
    ],
    practice: [
      {
        prompt: '"qizil" in English is…',
        options: ["red", "blue", "green", "pink"],
        answer: "red",
      },
      {
        prompt: "Which color is the sky?",
        options: ["red", "black", "blue", "green"],
        answer: "blue",
      },
      {
        prompt: '"sariq" in English is…',
        options: ["white", "yellow", "orange", "blue"],
        answer: "yellow",
      },
    ],
    reading: {
      passage:
        "The sky is blue. The grass is green. I have an orange cat and a white rabbit. My school bag is purple. My favorite color is red. What is your favorite color?",
      questions: [
        {
          prompt: "What color is the grass?",
          options: ["blue", "green", "yellow", "brown"],
          answer: "green",
        },
        {
          prompt: "What color is the cat?",
          options: ["white", "orange", "brown", "black"],
          answer: "orange",
        },
        {
          prompt: "What color is the school bag?",
          options: ["red", "blue", "purple", "green"],
          answer: "purple",
        },
      ],
    },
    grammar: {
      title: "Ko'plik -s qo'shimchasi",
      rule: "Ko'plik uchun so'z oxiriga -s qo'shamiz: cat → cats, book → books, pen → pens.",
      examples: [
        "one cat → two cats",
        "one book → three books",
        "one color → many colors",
        "one friend → five friends",
      ],
      exercises: [
        {
          prompt: "One cat → two ___ .",
          options: ["cat", "cats", "cates", "caties"],
          answer: "cats",
        },
        {
          prompt: "One book → many ___ .",
          options: ["book", "books", "bookes", "bookies"],
          answer: "books",
        },
        {
          prompt: "One bird → ten ___ .",
          options: ["bird", "birds", "birdes", "birdies"],
          answer: "birds",
        },
      ],
    },
  },
  // ── DAY 11 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-body",
    day: 11,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Tana A'zolari",
    emoji: "🧍",
    goal: "Asosiy tana a'zolarini ingliz tilida bilish",
    videoTitle: "Body Parts for Kids",
    videoUrl: "https://www.youtube.com/embed/ZanHgPprl-0",
    videoWatchUrl: "https://www.youtube.com/watch?v=ZanHgPprl-0",
    points: ["head = bosh", "eye = ko'z", "hand = qo'l", "foot = oyoq"],
    words: [
      { english: "head", uzbek: "bosh" },
      { english: "eye", uzbek: "ko'z" },
      { english: "nose", uzbek: "burun" },
      { english: "mouth", uzbek: "og'iz" },
      { english: "ear", uzbek: "quloq" },
      { english: "hand", uzbek: "qo'l" },
      { english: "foot", uzbek: "oyoq" },
      { english: "hair", uzbek: "soch" },
      { english: "leg", uzbek: "oyoq (dum)" },
      { english: "arm", uzbek: "qo'l (yuqori)" },
    ],
    practice: [
      {
        prompt: "We use this to smell things:",
        options: ["eye", "nose", "ear", "mouth"],
        answer: "nose",
      },
      {
        prompt: '"qo\'l" in English is…',
        options: ["foot", "leg", "hand", "arm"],
        answer: "hand",
      },
      {
        prompt: "We use this to see:",
        options: ["ear", "nose", "eye", "mouth"],
        answer: "eye",
      },
    ],
    reading: {
      passage:
        "I have two eyes and two ears. My nose is small and my mouth is big. I have ten fingers on my two hands. I have two legs and two feet. I can run fast with my strong legs.",
      questions: [
        {
          prompt: "How many eyes does the person have?",
          options: ["one", "two", "three", "four"],
          answer: "two",
        },
        {
          prompt: "How many fingers are there?",
          options: ["five", "eight", "ten", "twelve"],
          answer: "ten",
        },
        {
          prompt: "What can the person do with strong legs?",
          options: ["swim", "fly", "run fast", "climb"],
          answer: "run fast",
        },
      ],
    },
    grammar: {
      title: "Ko'plik -es va -ies",
      rule: "-s, -sh, -ch, -x, -o ile tugagan so'zlarga -es. -y ile tugagan (undoshdan keyin) so'zlarga -ies.",
      examples: [
        "box → boxes",
        "dish → dishes",
        "bus → buses",
        "baby → babies",
      ],
      exercises: [
        {
          prompt: "One box → two ___ .",
          options: ["boxs", "boxes", "boxies", "boxen"],
          answer: "boxes",
        },
        {
          prompt: "One baby → three ___ .",
          options: ["babys", "babyes", "babies", "babeis"],
          answer: "babies",
        },
        {
          prompt: "One dish → five ___ .",
          options: ["dishs", "dishes", "dishies", "dishens"],
          answer: "dishes",
        },
      ],
    },
  },
  // ── DAY 12 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-family",
    day: 12,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Family A'zolari",
    emoji: "👨‍👩‍👧",
    goal: "Family a'zolarini ingliz tilida tanishtirish",
    videoTitle: "Family Members for Kids",
    videoUrl: "https://www.youtube.com/embed/zMpRebGCFy4",
    videoWatchUrl: "https://www.youtube.com/watch?v=zMpRebGCFy4",
    points: [
      "mom = ona",
      "dad = ota",
      "sister = singil/opa",
      "brother = aka/uka",
    ],
    words: [
      { english: "mom", uzbek: "ona" },
      { english: "dad", uzbek: "ota" },
      { english: "sister", uzbek: "singil / opa" },
      { english: "brother", uzbek: "aka / uka" },
      { english: "grandma", uzbek: "buvi" },
      { english: "grandpa", uzbek: "bobo" },
      { english: "baby", uzbek: "chaqaloq" },
      { english: "family", uzbek: "oila" },
      { english: "uncle", uzbek: "tog'a / amaki" },
      { english: "aunt", uzbek: "xola / amma" },
    ],
    practice: [
      {
        prompt: '"ona" in English is…',
        options: ["dad", "mom", "sister", "grandma"],
        answer: "mom",
      },
      {
        prompt: "Dad's mother is my…",
        options: ["mom", "sister", "grandma", "aunt"],
        answer: "grandma",
      },
      {
        prompt: '"aka / uka" in English is…',
        options: ["sister", "dad", "brother", "baby"],
        answer: "brother",
      },
    ],
    reading: {
      passage:
        "My family has five people. My mom is kind and beautiful. My dad is tall and strong. My sister is funny and smart. My baby brother is one year old. We all love each other.",
      questions: [
        {
          prompt: "How many people are in the family?",
          options: ["three", "four", "five", "six"],
          answer: "five",
        },
        {
          prompt: "What is the dad like?",
          options: [
            "short and funny",
            "kind and beautiful",
            "tall and strong",
            "small and quiet",
          ],
          answer: "tall and strong",
        },
        {
          prompt: "How old is the baby brother?",
          options: ["two", "one", "three", "four"],
          answer: "one",
        },
      ],
    },
    grammar: {
      title: "Noto'g'ri ko'pliklar (Irregular Plurals)",
      rule: "Ba'zi so'zlar -s olmaydi, o'zi o'zgaradi.",
      examples: [
        "man → men",
        "woman → women",
        "child → children",
        "foot → feet",
      ],
      exercises: [
        {
          prompt: "One man → two ___ .",
          options: ["mans", "men", "manes", "mannies"],
          answer: "men",
        },
        {
          prompt: "One child → three ___ .",
          options: ["childs", "childrens", "children", "childer"],
          answer: "children",
        },
        {
          prompt: "One tooth → many ___ .",
          options: ["tooths", "teeth", "toothes", "teeths"],
          answer: "teeth",
        },
      ],
    },
  },
  // ── DAY 13 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-food",
    day: 13,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Taom va Ichimliklar",
    emoji: "🍎",
    goal: "Kundalik taom va ichimliklarni ingliz tilida aytish",
    videoTitle: "Food and Drinks for Kids",
    videoUrl: "https://www.youtube.com/embed/5PG1mUvU-so",
    videoWatchUrl: "https://www.youtube.com/watch?v=5PG1mUvU-so",
    points: ["bread = non", "milk = sut", "apple = olma", "water = suv"],
    words: [
      { english: "bread", uzbek: "non" },
      { english: "milk", uzbek: "sut" },
      { english: "apple", uzbek: "olma" },
      { english: "water", uzbek: "suv" },
      { english: "rice", uzbek: "guruch / palov" },
      { english: "egg", uzbek: "tuxum" },
      { english: "banana", uzbek: "banan" },
      { english: "juice", uzbek: "sharbat" },
      { english: "sugar", uzbek: "shakar" },
      { english: "salt", uzbek: "tuz" },
    ],
    practice: [
      {
        prompt: '"sut" in English is…',
        options: ["water", "juice", "milk", "tea"],
        answer: "milk",
      },
      {
        prompt: "Which one is a fruit?",
        options: ["bread", "rice", "egg", "banana"],
        answer: "banana",
      },
      {
        prompt: '"tuxum" in English is…',
        options: ["bread", "egg", "milk", "juice"],
        answer: "egg",
      },
    ],
    reading: {
      passage:
        "Every morning I eat bread and drink milk. I also eat an egg. For lunch I eat rice. Bananas are my favorite fruit. I always drink water. Sugar and salt are in the kitchen.",
      questions: [
        {
          prompt: "What does the person eat for breakfast?",
          options: [
            "rice and juice",
            "bread and milk",
            "egg and banana",
            "sugar and salt",
          ],
          answer: "bread and milk",
        },
        {
          prompt: "What is their favorite fruit?",
          options: ["apple", "orange", "banana", "grape"],
          answer: "banana",
        },
        {
          prompt: "What does the person always drink?",
          options: ["juice", "milk", "tea", "water"],
          answer: "water",
        },
      ],
    },
    grammar: {
      title: "Sifatlar (Adjectives) — kirish",
      rule: "Sifatlar narsalarni tasvirlaydi. Sifat ot oldidan keladi: big cat, fresh apple.",
      examples: ["a big cat", "fresh bread", "sweet banana", "cold water"],
      exercises: [
        {
          prompt: "The ___ apple is delicious. (mazali)",
          options: ["run", "red", "eat", "have"],
          answer: "red",
        },
        {
          prompt: "I like ___ water.",
          options: ["running", "cold", "eating", "happy"],
          answer: "cold",
        },
        {
          prompt: "She has a ___ dress.",
          options: ["sing", "beautiful", "jump", "play"],
          answer: "beautiful",
        },
      ],
    },
  },
  // ── DAY 14 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-school",
    day: 14,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Maktab Jihozlari",
    emoji: "🎒",
    goal: "Maktabdagi narsalar nomini o'rganish",
    videoTitle: "School Supplies for Kids",
    videoUrl: "https://www.youtube.com/embed/0TgLtF3PMOc",
    videoWatchUrl: "https://www.youtube.com/watch?v=0TgLtF3PMOc",
    points: [
      "pencil = qalam",
      "book = kitob",
      "desk = parta",
      "teacher = o'qituvchi",
    ],
    words: [
      { english: "pencil", uzbek: "qalam" },
      { english: "book", uzbek: "kitob" },
      { english: "desk", uzbek: "parta" },
      { english: "teacher", uzbek: "o'qituvchi" },
      { english: "student", uzbek: "o'quvchi" },
      { english: "bag", uzbek: "sumka" },
      { english: "ruler", uzbek: "chizg'ich" },
      { english: "eraser", uzbek: "o'chirg'ich" },
      { english: "pen", uzbek: "ruchka" },
      { english: "notebook", uzbek: "daftar" },
    ],
    practice: [
      {
        prompt: '"qalam" in English is…',
        options: ["pen", "pencil", "ruler", "book"],
        answer: "pencil",
      },
      {
        prompt: "Who teaches in school?",
        options: ["student", "teacher", "doctor", "driver"],
        answer: "teacher",
      },
      {
        prompt: '"sumka" in English is…',
        options: ["desk", "book", "bag", "eraser"],
        answer: "bag",
      },
    ],
    reading: {
      passage:
        "My school bag is heavy today. It has five books, two pencils, one ruler and an eraser. My teacher gives us many notebooks. I write with a blue pen. I love going to school.",
      questions: [
        {
          prompt: "Why is the bag heavy?",
          options: [
            "it has stones",
            "it has five books and more",
            "it is made of iron",
            "it has water",
          ],
          answer: "it has five books and more",
        },
        {
          prompt: "What does the teacher give?",
          options: ["pencils", "rulers", "notebooks", "bags"],
          answer: "notebooks",
        },
        {
          prompt: "What color is the pen?",
          options: ["red", "black", "blue", "green"],
          answer: "blue",
        },
      ],
    },
    grammar: {
      title: "Sifat + Ot — tartib",
      rule: "Ingliz tilida sifat DOIM ot oldida keladi: a big red bag (not: a red bag big).",
      examples: [
        "a new black pen",
        "a small white cat",
        "a big yellow bus",
        "a beautiful red flower",
      ],
      exercises: [
        {
          prompt: "Choose the correct order:",
          options: [
            "a bag blue big",
            "a big blue bag",
            "a blue bag big",
            "blue a big bag",
          ],
          answer: "a big blue bag",
        },
        {
          prompt: "Choose the correct order:",
          options: [
            "cat small white a",
            "a small white cat",
            "a white cat small",
            "small white the cat",
          ],
          answer: "a small white cat",
        },
        {
          prompt: "___ apple is on the table.",
          options: ["big red the", "The big red", "The red big", "Red the big"],
          answer: "The big red",
        },
      ],
    },
  },
  // ── DAY 15 ─────────────────────────────────────────────────────────────────
  {
    id: "grammar-this-that",
    day: 15,
    category: "Grammar",
    group: "Starter Pack",
    title: "Grammatika: This / That / These / Those",
    emoji: "👆",
    goal: "Yaqin va uzoq narsalarni ko'rsatishni mustahkamlash",
    videoTitle: "This That These Those for Kids",
    videoUrl: "https://www.youtube.com/embed/RlZCm5jf5GE",
    videoWatchUrl: "https://www.youtube.com/watch?v=RlZCm5jf5GE",
    points: [
      "This is my book. (yaqin)",
      "That is your bag. (uzoq)",
      "These are pencils.",
      "Those are desks.",
    ],
    words: [
      { english: "this", uzbek: "bu (yaqin, bitta)" },
      { english: "that", uzbek: "u (uzoq, bitta)" },
      { english: "these", uzbek: "bular (yaqin, ko'p)" },
      { english: "those", uzbek: "ular (uzoq, ko'p)" },
      { english: "here", uzbek: "bu yerda" },
      { english: "there", uzbek: "u yerda" },
      { english: "near", uzbek: "yaqin" },
      { english: "far", uzbek: "uzoq" },
      { english: "big", uzbek: "katta" },
      { english: "small", uzbek: "kichik" },
    ],
    practice: [
      {
        prompt: "___ is my pen. (I'm holding it)",
        options: ["That", "Those", "This", "These"],
        answer: "This",
      },
      {
        prompt: "___ are my friends. (far, many)",
        options: ["This", "That", "These", "Those"],
        answer: "Those",
      },
      {
        prompt: "___ are apples. (near, many)",
        options: ["This", "That", "Those", "These"],
        answer: "These",
      },
    ],
    reading: {
      passage:
        "Look at that beautiful bird in the sky! This little rabbit near me is so cute. These tall trees here are very old. Those red flowers over there are for my mom. I love nature.",
      questions: [
        {
          prompt: "Where is the bird?",
          options: ["on the ground", "in water", "in the sky", "on a tree"],
          answer: "in the sky",
        },
        {
          prompt: "What is the rabbit like?",
          options: [
            "big and fast",
            "little and cute",
            "old and slow",
            "strong and tall",
          ],
          answer: "little and cute",
        },
        {
          prompt: "Who are the red flowers for?",
          options: ["the teacher", "a friend", "themselves", "their mom"],
          answer: "their mom",
        },
      ],
    },
    grammar: {
      title: "Qarama-qarshi sifatlar",
      rule: "Inglizda ko'p sifatlarning qarama-qarshisi bor. Ularni juft holda o'rganish osonroq.",
      examples: ["big ↔ small", "hot ↔ cold", "fast ↔ slow", "old ↔ new"],
      exercises: [
        {
          prompt: "Opposite of 'big' is…",
          options: ["tall", "small", "heavy", "long"],
          answer: "small",
        },
        {
          prompt: "Opposite of 'hot' is…",
          options: ["warm", "sunny", "cold", "dry"],
          answer: "cold",
        },
        {
          prompt: "Opposite of 'fast' is…",
          options: ["quick", "loud", "slow", "dark"],
          answer: "slow",
        },
      ],
    },
  },
  // ── DAY 16 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-home",
    day: 16,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Uy va Mebel",
    emoji: "🏠",
    goal: "Uy va mebel so'zlarini ingliz tilida bilish",
    videoTitle: "House and Furniture for Kids",
    videoUrl: "https://www.youtube.com/embed/nFfGNUG0EX4",
    videoWatchUrl: "https://www.youtube.com/watch?v=nFfGNUG0EX4",
    points: ["house = uy", "bed = karavot", "table = stol", "door = eshik"],
    words: [
      { english: "house", uzbek: "uy" },
      { english: "bed", uzbek: "karavot" },
      { english: "table", uzbek: "stol" },
      { english: "chair", uzbek: "stul" },
      { english: "window", uzbek: "deraza" },
      { english: "door", uzbek: "eshik" },
      { english: "kitchen", uzbek: "oshxona" },
      { english: "room", uzbek: "xona" },
      { english: "sofa", uzbek: "divan" },
      { english: "bathroom", uzbek: "hammom" },
    ],
    practice: [
      {
        prompt: '"karavot" in English is…',
        options: ["chair", "table", "bed", "sofa"],
        answer: "bed",
      },
      {
        prompt: "We cook food in the…",
        options: ["room", "bed", "window", "kitchen"],
        answer: "kitchen",
      },
      {
        prompt: '"deraza" in English is…',
        options: ["door", "window", "wall", "floor"],
        answer: "window",
      },
    ],
    reading: {
      passage:
        "Our house is not big but it is cozy. My room has a bed, a desk and a window with curtains. The kitchen is clean and bright. In the living room there is a big sofa. I love our house.",
      questions: [
        {
          prompt: "What is in the room?",
          options: [
            "sofa and TV",
            "bed, desk and window",
            "table and chairs",
            "bathroom and sink",
          ],
          answer: "bed, desk and window",
        },
        {
          prompt: "What describes the kitchen?",
          options: [
            "dark and small",
            "noisy and dirty",
            "clean and bright",
            "big and brown",
          ],
          answer: "clean and bright",
        },
        {
          prompt: "What is in the living room?",
          options: ["a bed", "a big sofa", "a desk", "a window"],
          answer: "a big sofa",
        },
      ],
    },
    grammar: {
      title: "have — I / you / we / they",
      rule: '"have" — men, sen, biz, ular uchun ishlatiladi.',
      examples: [
        "I have a dog.",
        "You have a nice house.",
        "We have two rooms.",
        "They have a big kitchen.",
      ],
      exercises: [
        {
          prompt: "I ___ a new pencil.",
          options: ["has", "have", "is", "are"],
          answer: "have",
        },
        {
          prompt: "We ___ a big house.",
          options: ["has", "is", "have", "are"],
          answer: "have",
        },
        {
          prompt: "They ___ three cats.",
          options: ["has", "is", "have", "am"],
          answer: "have",
        },
      ],
    },
  },
  // ── DAY 17 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-days",
    day: 17,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Hafta Kunlari",
    emoji: "📅",
    goal: "Hafta kunlarini ingliz tilida aytishni o'rganish",
    videoTitle: "Days of the Week Song",
    videoUrl: "https://www.youtube.com/embed/mXMofxtDPUQ",
    videoWatchUrl: "https://www.youtube.com/watch?v=mXMofxtDPUQ",
    points: ["Monday = Dushanba", "Friday = Juma", "Sunday = Yakshanba"],
    words: [
      { english: "Monday", uzbek: "Dushanba" },
      { english: "Tuesday", uzbek: "Seshanba" },
      { english: "Wednesday", uzbek: "Chorshanba" },
      { english: "Thursday", uzbek: "Payshanba" },
      { english: "Friday", uzbek: "Juma" },
      { english: "Saturday", uzbek: "Shanba" },
      { english: "Sunday", uzbek: "Yakshanba" },
      { english: "week", uzbek: "hafta" },
      { english: "today", uzbek: "bugun" },
      { english: "weekend", uzbek: "dam olish kuni" },
    ],
    practice: [
      {
        prompt: "The first day of the week is…",
        options: ["Sunday", "Friday", "Monday", "Tuesday"],
        answer: "Monday",
      },
      {
        prompt: '"Juma" in English is…',
        options: ["Thursday", "Saturday", "Friday", "Wednesday"],
        answer: "Friday",
      },
      {
        prompt: "Which day comes after Saturday?",
        options: ["Monday", "Friday", "Sunday", "Tuesday"],
        answer: "Sunday",
      },
    ],
    reading: {
      passage:
        "Monday is my first day of school. On Friday I am very happy because it is the last school day. On Saturday and Sunday I play games and rest. Sunday is my favorite day because my family goes to the park.",
      questions: [
        {
          prompt: "Why is Friday a happy day?",
          options: [
            "it is the first day",
            "it is the last school day",
            "there is a test",
            "school starts",
          ],
          answer: "it is the last school day",
        },
        {
          prompt: "What does the family do on Sunday?",
          options: [
            "go to school",
            "go to work",
            "go to the park",
            "stay home",
          ],
          answer: "go to the park",
        },
        {
          prompt: "What does the child do on weekends?",
          options: [
            "study and work",
            "play games and rest",
            "cook and clean",
            "swim and run",
          ],
          answer: "play games and rest",
        },
      ],
    },
    grammar: {
      title: "has — he / she / it",
      rule: '"has" — u (erkak), u (ayol), u (narsa/hayvon) uchun ishlatiladi.',
      examples: [
        "She has a cat.",
        "He has a new bag.",
        "My sister has blue eyes.",
        "The dog has a big tail.",
      ],
      exercises: [
        {
          prompt: "She ___ a blue dress.",
          options: ["have", "are", "has", "is"],
          answer: "has",
        },
        {
          prompt: "He ___ a fast car.",
          options: ["have", "are", "is", "has"],
          answer: "has",
        },
        {
          prompt: "The cat ___ green eyes.",
          options: ["have", "has", "are", "am"],
          answer: "has",
        },
      ],
    },
  },
  // ── DAY 18 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-time",
    day: 18,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Vaqt va Kun Qismlari",
    emoji: "⏰",
    goal: "Kun qismlarini va vaqt so'zlarini bilish",
    videoTitle: "Parts of the Day for Kids",
    videoUrl: "https://www.youtube.com/embed/9FiCL8RLNqc",
    videoWatchUrl: "https://www.youtube.com/watch?v=9FiCL8RLNqc",
    points: ["morning = ertalab", "afternoon = tushdan keyin", "night = kecha"],
    words: [
      { english: "morning", uzbek: "ertalab" },
      { english: "afternoon", uzbek: "tushdan keyin" },
      { english: "evening", uzbek: "kechqurun" },
      { english: "night", uzbek: "kecha" },
      { english: "today", uzbek: "bugun" },
      { english: "tomorrow", uzbek: "ertaga" },
      { english: "yesterday", uzbek: "kecha (o'tgan kun)" },
      { english: "clock", uzbek: "soat" },
      { english: "hour", uzbek: "soat (vaqt birligi)" },
      { english: "minute", uzbek: "daqiqa" },
    ],
    practice: [
      {
        prompt: "We wake up in the…",
        options: ["night", "evening", "morning", "afternoon"],
        answer: "morning",
      },
      {
        prompt: '"ertaga" in English is…',
        options: ["today", "yesterday", "tomorrow", "now"],
        answer: "tomorrow",
      },
      {
        prompt: "The sun sets in the…",
        options: ["morning", "evening", "night", "afternoon"],
        answer: "evening",
      },
    ],
    reading: {
      passage:
        "In the morning I wash my face and eat breakfast. In the afternoon I study at school. In the evening I do homework and read books. At night I sleep for eight hours. Every day has twenty-four hours.",
      questions: [
        {
          prompt: "What does the person do in the morning?",
          options: ["study", "sleep", "wash face and eat", "do homework"],
          answer: "wash face and eat",
        },
        {
          prompt: "What does the person do in the evening?",
          options: [
            "eat breakfast",
            "go to school",
            "homework and read",
            "wash face",
          ],
          answer: "homework and read",
        },
        {
          prompt: "How many hours does a day have?",
          options: ["twelve", "twenty", "twenty-four", "thirty"],
          answer: "twenty-four",
        },
      ],
    },
    grammar: {
      title: "have / has — takrorlash + qisqa javoblar",
      rule: '"Do you have...? Yes, I do. / No, I don\'t." — have uchun. "Does she have...? Yes, she does. / No, she doesn\'t."',
      examples: [
        "Do you have a clock? Yes, I do.",
        "Does she have time? No, she doesn't.",
        "Do they have books? Yes, they do.",
        "Does he have a watch? Yes, he does.",
      ],
      exercises: [
        {
          prompt: "___ you have a pencil? Yes, I ___ .",
          options: ["Does/does", "Do/do", "Is/am", "Are/are"],
          answer: "Do/do",
        },
        {
          prompt: "___ she have a cat? No, she ___ .",
          options: ["Do/don't", "Does/doesn't", "Is/isn't", "Are/aren't"],
          answer: "Does/doesn't",
        },
        {
          prompt: "___ they have a car? Yes, they ___ .",
          options: ["Does/does", "Is/do", "Do/do", "Have/have"],
          answer: "Do/do",
        },
      ],
    },
  },
  // ── DAY 19 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-weather",
    day: 19,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Ob-havo",
    emoji: "🌤️",
    goal: "Ob-havo so'zlarini ingliz tilida bilish va ishlatish",
    videoTitle: "Weather for Kids",
    videoUrl: "https://www.youtube.com/embed/CnbI4WxQWNE",
    videoWatchUrl: "https://www.youtube.com/watch?v=CnbI4WxQWNE",
    points: [
      "sunny = quyoshli",
      "rainy = yomg'irli",
      "cold = sovuq",
      "hot = issiq",
    ],
    words: [
      { english: "sunny", uzbek: "quyoshli" },
      { english: "rainy", uzbek: "yomg'irli" },
      { english: "cloudy", uzbek: "bulutli" },
      { english: "windy", uzbek: "shamolyli" },
      { english: "cold", uzbek: "sovuq" },
      { english: "hot", uzbek: "issiq" },
      { english: "snow", uzbek: "qor" },
      { english: "storm", uzbek: "bo'ron" },
      { english: "warm", uzbek: "iliq" },
      { english: "foggy", uzbek: "tumanli" },
    ],
    practice: [
      {
        prompt: "When the sun shines it is…",
        options: ["rainy", "cloudy", "sunny", "windy"],
        answer: "sunny",
      },
      {
        prompt: '"sovuq" in English is…',
        options: ["hot", "warm", "cold", "sunny"],
        answer: "cold",
      },
      {
        prompt: "White flakes fall from the sky. It is…",
        options: ["rain", "wind", "snow", "fog"],
        answer: "snow",
      },
    ],
    reading: {
      passage:
        "Today is a sunny day. The sky is clear and blue. Yesterday it was rainy and cold. I wore my jacket. Last week there was a big storm. I love sunny warm weather. Summer is my favorite season.",
      questions: [
        {
          prompt: "What is the weather like today?",
          options: ["rainy", "cloudy", "sunny", "stormy"],
          answer: "sunny",
        },
        {
          prompt: "What was the weather yesterday?",
          options: [
            "sunny and hot",
            "rainy and cold",
            "windy and warm",
            "foggy and cool",
          ],
          answer: "rainy and cold",
        },
        {
          prompt: "What is the favorite season?",
          options: ["winter", "spring", "autumn", "summer"],
          answer: "summer",
        },
      ],
    },
    grammar: {
      title: "can — qobiliyat",
      rule: '"can" — nima qila olishingni bildiradi. Can + fe\'lning oddiy shakli (infinitive without to).',
      examples: [
        "I can swim.",
        "She can draw.",
        "They can run fast.",
        "He can speak English.",
      ],
      exercises: [
        {
          prompt: "I ___ swim very well.",
          options: ["cans", "can", "is", "am"],
          answer: "can",
        },
        {
          prompt: "She ___ draw beautiful pictures.",
          options: ["can", "cans", "is", "has"],
          answer: "can",
        },
        {
          prompt: "They ___ run fast.",
          options: ["cans", "is", "are", "can"],
          answer: "can",
        },
      ],
    },
  },
  // ── DAY 20 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-clothes",
    day: 20,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Kiyimlar",
    emoji: "👕",
    goal: "Kiyim-kechak nomlarini ingliz tilida o'rganish",
    videoTitle: "Clothes for Kids",
    videoUrl: "https://www.youtube.com/embed/gMFRDkN6HLo",
    videoWatchUrl: "https://www.youtube.com/watch?v=gMFRDkN6HLo",
    points: [
      "shirt = ko'ylak",
      "pants = shim",
      "shoes = oyoq kiyim",
      "hat = shapka",
    ],
    words: [
      { english: "shirt", uzbek: "ko'ylak" },
      { english: "pants", uzbek: "shim" },
      { english: "shoes", uzbek: "oyoq kiyim" },
      { english: "hat", uzbek: "shapka" },
      { english: "dress", uzbek: "ko'ylak (qizlar)" },
      { english: "jacket", uzbek: "kurtka" },
      { english: "socks", uzbek: "paypoq" },
      { english: "gloves", uzbek: "qo'lqop" },
      { english: "scarf", uzbek: "sharf" },
      { english: "boots", uzbek: "etik" },
    ],
    practice: [
      {
        prompt: "We wear these on our feet:",
        options: ["hat", "gloves", "shoes", "jacket"],
        answer: "shoes",
      },
      {
        prompt: '"shapka" in English is…',
        options: ["hat", "dress", "shirt", "socks"],
        answer: "hat",
      },
      {
        prompt: "We wear this when it is cold:",
        options: ["socks", "jacket", "dress", "shirt"],
        answer: "jacket",
      },
    ],
    reading: {
      passage:
        "Today I wear a red shirt and blue pants. My shoes are white. It is cold outside so I put on my jacket, scarf and gloves. In winter I also wear boots. I like wearing colorful clothes.",
      questions: [
        {
          prompt: "What color is the shirt?",
          options: ["blue", "white", "green", "red"],
          answer: "red",
        },
        {
          prompt: "Why does the person put on a jacket?",
          options: [
            "it looks nice",
            "it is cold outside",
            "it is new",
            "it is a gift",
          ],
          answer: "it is cold outside",
        },
        {
          prompt: "What does the person wear in winter?",
          options: ["sandals", "boots", "flip flops", "slippers"],
          answer: "boots",
        },
      ],
    },
    grammar: {
      title: "can't / cannot — qila olmaslik",
      rule: '"can\'t" yoki "cannot" — nima qila olmasligingni bildiradi.',
      examples: [
        "I can't fly.",
        "He cannot drive a car.",
        "We can't see the moon today.",
        "She can't dance but she can sing.",
      ],
      exercises: [
        {
          prompt: "I ___ fly. (I am not a bird!)",
          options: ["can", "can't", "is", "are"],
          answer: "can't",
        },
        {
          prompt: "He ___ drive. (He is only 10.)",
          options: ["can", "has", "cannot", "is"],
          answer: "cannot",
        },
        {
          prompt: "Fish ___ walk on land.",
          options: ["can", "can't", "has", "have"],
          answer: "can't",
        },
      ],
    },
  },
  // ── DAY 21 ─────────────────────────────────────────────────────────────────
  {
    id: "grammar-have-has",
    day: 21,
    category: "Grammar",
    group: "Starter Pack",
    title: "Grammatika: Can — savollar",
    emoji: "✋",
    goal: "Can bilan savol va javob tuzishni o'rganish",
    videoTitle: "Can Questions for Kids",
    videoUrl: "https://www.youtube.com/embed/DGbC1_AJHIA",
    videoWatchUrl: "https://www.youtube.com/watch?v=DGbC1_AJHIA",
    points: ["Can you swim?", "Yes, I can.", "Can he drive?", "No, he can't."],
    words: [
      { english: "can you", uzbek: "siz/sen ...a olasizmi?" },
      { english: "can he", uzbek: "u ...a oladi?" },
      { english: "can she", uzbek: "u ...a oladi? (ayol)" },
      { english: "yes, I can", uzbek: "ha, men ...a olaman" },
      { english: "no, I can't", uzbek: "yo'q, men ...a olmayman" },
      { english: "swim", uzbek: "suzmoq" },
      { english: "drive", uzbek: "haydamoq" },
      { english: "cook", uzbek: "pishirmoq" },
      { english: "speak", uzbek: "gapirmoq" },
      { english: "write", uzbek: "yozmoq" },
    ],
    practice: [
      {
        prompt: "___ you swim?",
        options: ["Does", "Is", "Can", "Do"],
        answer: "Can",
      },
      {
        prompt: "Can she sing? Yes, she ___ .",
        options: ["can't", "can", "is", "does"],
        answer: "can",
      },
      {
        prompt: "Can he fly? No, he ___ .",
        options: ["can", "can't", "isn't", "doesn't"],
        answer: "can't",
      },
    ],
    reading: {
      passage:
        "My brother can play the guitar very well. He can also sing beautiful songs. But he can't dance at all! I can dance but I can't sing. Can you sing? Can your friend dance? Everyone has different talents.",
      questions: [
        {
          prompt: "What can the brother do?",
          options: [
            "dance and cook",
            "play guitar and sing",
            "swim and run",
            "draw and write",
          ],
          answer: "play guitar and sing",
        },
        {
          prompt: "What can't the brother do?",
          options: ["sing", "play guitar", "dance", "speak"],
          answer: "dance",
        },
        {
          prompt: "What can the person do?",
          options: ["sing", "dance", "play guitar", "cook"],
          answer: "dance",
        },
      ],
    },
    grammar: {
      title: "Can — savol tuzish",
      rule: "Savol: Can + subject + fe'l? Javob: Yes, [sub] can. / No, [sub] can't.",
      examples: [
        "Can you swim?",
        "Can she drive a car?",
        "Can they speak French?",
        "Can he cook well?",
      ],
      exercises: [
        {
          prompt: "___ you speak English?",
          options: ["Does", "Do", "Is", "Can"],
          answer: "Can",
        },
        {
          prompt: "___ she play the piano? Yes, she ___ .",
          options: ["Can/can", "Does/does", "Is/is", "Do/do"],
          answer: "Can/can",
        },
        {
          prompt: "___ they run fast? No, they ___ .",
          options: ["Can/can", "Do/don't", "Can/can't", "Is/isn't"],
          answer: "Can/can't",
        },
      ],
    },
  },
  // ── DAY 22 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-sports",
    day: 22,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Sport va Faoliyat",
    emoji: "⚽",
    goal: "Sport va harakat so'zlarini ingliz tilida bilish",
    videoTitle: "Sports and Actions for Kids",
    videoUrl: "https://www.youtube.com/embed/R7dJ5JgDnEU",
    videoWatchUrl: "https://www.youtube.com/watch?v=R7dJ5JgDnEU",
    points: [
      "run = yugurmoq",
      "jump = sakramoq",
      "swim = suzmoq",
      "play = o'ynamoq",
    ],
    words: [
      { english: "run", uzbek: "yugurmoq" },
      { english: "jump", uzbek: "sakramoq" },
      { english: "swim", uzbek: "suzmoq" },
      { english: "play", uzbek: "o'ynamoq" },
      { english: "draw", uzbek: "chizmoq" },
      { english: "read", uzbek: "o'qimoq" },
      { english: "sing", uzbek: "qo'shiq aytmoq" },
      { english: "dance", uzbek: "raqsga tushmoq" },
      { english: "kick", uzbek: "tepmoq" },
      { english: "catch", uzbek: "ushlash" },
    ],
    practice: [
      {
        prompt: '"yugurmoq" in English is…',
        options: ["jump", "swim", "run", "play"],
        answer: "run",
      },
      {
        prompt: "We do this in water:",
        options: ["run", "jump", "swim", "draw"],
        answer: "swim",
      },
      {
        prompt: '"qo\'shiq aytmoq" in English is…',
        options: ["dance", "sing", "draw", "read"],
        answer: "sing",
      },
    ],
    reading: {
      passage:
        "I play football every Saturday. My friend can kick the ball very hard. We run on the big green field and jump over the small obstacles. I love sports. My favorite sport is swimming.",
      questions: [
        {
          prompt: "When does the person play football?",
          options: ["Sunday", "Friday", "every Saturday", "every day"],
          answer: "every Saturday",
        },
        {
          prompt: "What can the friend do with the ball?",
          options: [
            "catch it well",
            "kick it very hard",
            "draw it",
            "sing about it",
          ],
          answer: "kick it very hard",
        },
        {
          prompt: "What is the favorite sport?",
          options: ["football", "running", "swimming", "dancing"],
          answer: "swimming",
        },
      ],
    },
    grammar: {
      title: "Oddiy hozirgi zamon — I / you / we / they",
      rule: "I, you, we, they + fe'lning oddiy shakli. Har kuni takrorlanadigian harakat uchun.",
      examples: [
        "I like football.",
        "You play every day.",
        "We go to school.",
        "They run in the park.",
      ],
      exercises: [
        {
          prompt: "I ___ football every day.",
          options: ["likes", "like", "liking", "liked"],
          answer: "like",
        },
        {
          prompt: "We ___ to school on Mondays.",
          options: ["goes", "going", "go", "went"],
          answer: "go",
        },
        {
          prompt: "They ___ in the park every morning.",
          options: ["runs", "running", "run", "ran"],
          answer: "run",
        },
      ],
    },
  },
  // ── DAY 23 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-emotions",
    day: 23,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "His-Tuyg'ular",
    emoji: "😊",
    goal: "His-tuyg'ularni ingliz tilida ifodalash",
    videoTitle: "Feelings and Emotions for Kids",
    videoUrl: "https://www.youtube.com/embed/aPrTqGneenI",
    videoWatchUrl: "https://www.youtube.com/watch?v=aPrTqGneenI",
    points: [
      "happy = xursand",
      "sad = xafa",
      "angry = g'azablangan",
      "tired = charchagan",
    ],
    words: [
      { english: "happy", uzbek: "xursand" },
      { english: "sad", uzbek: "xafa" },
      { english: "angry", uzbek: "g'azablangan" },
      { english: "tired", uzbek: "charchagan" },
      { english: "hungry", uzbek: "och" },
      { english: "scared", uzbek: "qo'rqqan" },
      { english: "excited", uzbek: "hayajonlangan" },
      { english: "surprised", uzbek: "hayron bo'lgan" },
      { english: "bored", uzbek: "zerikkan" },
      { english: "proud", uzbek: "g'ururli" },
    ],
    practice: [
      {
        prompt: "I smile when I am…",
        options: ["sad", "angry", "happy", "scared"],
        answer: "happy",
      },
      {
        prompt: '"xafa" in English is…',
        options: ["happy", "sad", "tired", "angry"],
        answer: "sad",
      },
      {
        prompt: "My stomach hurts when I am…",
        options: ["tired", "hungry", "happy", "excited"],
        answer: "hungry",
      },
    ],
    reading: {
      passage:
        "My friend Zara is very excited today. She feels happy because she got a new puppy. The puppy is small and funny. Zara is never bored with her new pet. I am also happy for her. I feel proud of my friend.",
      questions: [
        {
          prompt: "Why is Zara excited?",
          options: [
            "she got good marks",
            "she got a new puppy",
            "it is her birthday",
            "school is over",
          ],
          answer: "she got a new puppy",
        },
        {
          prompt: "What is the puppy like?",
          options: [
            "big and scary",
            "old and slow",
            "small and funny",
            "tall and smart",
          ],
          answer: "small and funny",
        },
        {
          prompt: "How does the narrator feel?",
          options: [
            "sad and scared",
            "tired and bored",
            "happy and proud",
            "angry and surprised",
          ],
          answer: "happy and proud",
        },
      ],
    },
    grammar: {
      title: "Oddiy hozirgi zamon — he / she / it (+ -s / -es)",
      rule: "He, she, it bilan fe'lga -s yoki -es qo'shamiz.",
      examples: [
        "She likes apples.",
        "He goes to school.",
        "It runs fast.",
        "She watches TV every evening.",
      ],
      exercises: [
        {
          prompt: "She ___ apples.",
          options: ["like", "likes", "liking", "liked"],
          answer: "likes",
        },
        {
          prompt: "He ___ to school.",
          options: ["go", "goes", "going", "gone"],
          answer: "goes",
        },
        {
          prompt: "The dog ___ every morning.",
          options: ["run", "running", "runs", "ran"],
          answer: "runs",
        },
      ],
    },
  },
  // ── DAY 24 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-transport",
    day: 24,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Transport",
    emoji: "🚗",
    goal: "Transport vositalarini ingliz tilida bilish",
    videoTitle: "Transport for Kids",
    videoUrl: "https://www.youtube.com/embed/8dAnlGGvHnc",
    videoWatchUrl: "https://www.youtube.com/watch?v=8dAnlGGvHnc",
    points: [
      "car = mashina",
      "bus = avtobus",
      "plane = samolyot",
      "boat = qayiq",
    ],
    words: [
      { english: "car", uzbek: "mashina" },
      { english: "bus", uzbek: "avtobus" },
      { english: "train", uzbek: "poyezd" },
      { english: "plane", uzbek: "samolyot" },
      { english: "boat", uzbek: "qayiq" },
      { english: "bicycle", uzbek: "velosiped" },
      { english: "taxi", uzbek: "taksi" },
      { english: "truck", uzbek: "yuk mashinasi" },
      { english: "motorbike", uzbek: "mototsikl" },
      { english: "helicopter", uzbek: "vertolyot" },
    ],
    practice: [
      {
        prompt: "This flies in the sky:",
        options: ["car", "boat", "plane", "bus"],
        answer: "plane",
      },
      {
        prompt: '"poyezd" in English is…',
        options: ["bus", "train", "truck", "taxi"],
        answer: "train",
      },
      {
        prompt: "We ride this on water:",
        options: ["car", "bicycle", "truck", "boat"],
        answer: "boat",
      },
    ],
    reading: {
      passage:
        "My dad drives a car to work every day. My mom takes the bus. I ride my bicycle to school. On holidays our family travels by train. Sometimes we fly in a plane to visit grandparents. There are many ways to travel.",
      questions: [
        {
          prompt: "How does dad go to work?",
          options: ["by bus", "by train", "by car", "by bicycle"],
          answer: "by car",
        },
        {
          prompt: "How does the child go to school?",
          options: ["by car", "by bus", "by train", "by bicycle"],
          answer: "by bicycle",
        },
        {
          prompt: "How does the family travel on holidays?",
          options: ["by car", "by bus", "by train", "by plane"],
          answer: "by train",
        },
      ],
    },
    grammar: {
      title: "Chastotlik so'zlari (Frequency adverbs)",
      rule: "always / usually / sometimes / never — harakat qanchalik tez-tez bo'lishini bildiradi.",
      examples: [
        "I always eat breakfast.",
        "She usually takes the bus.",
        "They sometimes play games.",
        "He never misses school.",
      ],
      exercises: [
        {
          prompt: "I ___ eat breakfast. (har doim)",
          options: ["never", "sometimes", "always", "usually"],
          answer: "always",
        },
        {
          prompt: "She ___ takes the bus. (ba'zan)",
          options: ["always", "never", "usually", "sometimes"],
          answer: "sometimes",
        },
        {
          prompt: "He ___ misses class. (hech qachon)",
          options: ["always", "never", "usually", "sometimes"],
          answer: "never",
        },
      ],
    },
  },
  // ── DAY 25 ─────────────────────────────────────────────────────────────────
  {
    id: "vocabulary-nature",
    day: 25,
    category: "Vocabulary",
    group: "Starter Pack",
    title: "Tabiat",
    emoji: "🌳",
    goal: "Tabiat elementlarini ingliz tilida o'rganish",
    videoTitle: "Nature Words for Kids",
    videoUrl: "https://www.youtube.com/embed/A8LG4kNbkTs",
    videoWatchUrl: "https://www.youtube.com/watch?v=A8LG4kNbkTs",
    points: ["tree = daraxt", "flower = gul", "sun = quyosh", "river = daryo"],
    words: [
      { english: "tree", uzbek: "daraxt" },
      { english: "flower", uzbek: "gul" },
      { english: "sun", uzbek: "quyosh" },
      { english: "moon", uzbek: "oy" },
      { english: "star", uzbek: "yulduz" },
      { english: "river", uzbek: "daryo" },
      { english: "mountain", uzbek: "tog'" },
      { english: "sky", uzbek: "osmon" },
      { english: "cloud", uzbek: "bulut" },
      { english: "grass", uzbek: "o't" },
    ],
    practice: [
      {
        prompt: "It shines at night:",
        options: ["sun", "river", "moon", "mountain"],
        answer: "moon",
      },
      {
        prompt: '"daraxt" in English is…',
        options: ["flower", "grass", "tree", "bush"],
        answer: "tree",
      },
      {
        prompt: "Water flows in a…",
        options: ["mountain", "sky", "river", "cloud"],
        answer: "river",
      },
    ],
    reading: {
      passage:
        "On clear nights I look at the sky. I can see the moon and many bright stars. The river near our house is clean and cold. The tall mountains are beautiful in winter with snow. I love nature and the fresh air of the forest.",
      questions: [
        {
          prompt: "What can the person see on clear nights?",
          options: [
            "the sun and clouds",
            "the moon and stars",
            "the river and fish",
            "the trees and flowers",
          ],
          answer: "the moon and stars",
        },
        {
          prompt: "What is the river like?",
          options: [
            "dirty and warm",
            "deep and dark",
            "clean and cold",
            "small and slow",
          ],
          answer: "clean and cold",
        },
        {
          prompt: "When are the mountains beautiful?",
          options: [
            "in summer",
            "in spring",
            "in autumn",
            "in winter with snow",
          ],
          answer: "in winter with snow",
        },
      ],
    },
    grammar: {
      title: "Do you...? — ha/yo'q savollari",
      rule: '"Do" + I/you/we/they + fe\'l? Savol tuzishning asosiy usuli.',
      examples: [
        "Do you like football?",
        "Do they speak English?",
        "Do we have homework?",
        "Do you live here?",
      ],
      exercises: [
        {
          prompt: "___ you like trees?",
          options: ["Does", "Is", "Do", "Are"],
          answer: "Do",
        },
        {
          prompt: "___ they study English every day?",
          options: ["Does", "Do", "Is", "Are"],
          answer: "Do",
        },
        {
          prompt: "Do you have a bike? Yes, I ___ .",
          options: ["does", "am", "do", "have"],
          answer: "do",
        },
      ],
    },
  },
  // ── DAY 26 ─────────────────────────────────────────────────────────────────
  {
    id: "grammar-simple-present",
    day: 26,
    category: "Grammar",
    group: "Starter Pack",
    title: "Grammatika: Oddiy Hozirgi Zamon",
    emoji: "📝",
    goal: "Oddiy hozirgi zamon gaplarini tuzishni mustahkamlash",
    videoTitle: "Simple Present Tense for Kids",
    videoUrl: "https://www.youtube.com/embed/L3TzKFM5Boc",
    videoWatchUrl: "https://www.youtube.com/watch?v=L3TzKFM5Boc",
    points: [
      "I eat bread.",
      "She reads a book.",
      "They play football.",
      "He runs fast.",
    ],
    words: [
      { english: "eat", uzbek: "yemoq" },
      { english: "drink", uzbek: "ichmoq" },
      { english: "sleep", uzbek: "uxlamoq" },
      { english: "study", uzbek: "o'qimoq / o'rganmoq" },
      { english: "work", uzbek: "ishlash" },
      { english: "cook", uzbek: "pishirmoq" },
      { english: "clean", uzbek: "tozalamoq" },
      { english: "buy", uzbek: "sotib olmoq" },
      { english: "sell", uzbek: "sotmoq" },
      { english: "every day", uzbek: "har kuni" },
    ],
    practice: [
      {
        prompt: "She ___ milk every morning.",
        options: ["drink", "drinks", "drank", "drinking"],
        answer: "drinks",
      },
      {
        prompt: "They ___ in the park.",
        options: ["plays", "play", "playing", "played"],
        answer: "play",
      },
      {
        prompt: "He ___ English every day.",
        options: ["study", "studies", "studying", "studied"],
        answer: "studies",
      },
    ],
    reading: {
      passage:
        "My mother cooks every day. She cooks fresh rice and vegetables. She also buys fresh bread from the market every morning. We eat together as a happy family every evening. I clean my room every Saturday.",
      questions: [
        {
          prompt: "What does the mother cook?",
          options: [
            "soup and meat",
            "fresh rice and vegetables",
            "eggs and bread",
            "pasta and salad",
          ],
          answer: "fresh rice and vegetables",
        },
        {
          prompt: "When does the mother buy bread?",
          options: [
            "in the evening",
            "on weekends",
            "every morning",
            "on Fridays",
          ],
          answer: "every morning",
        },
        {
          prompt: "When does the child clean the room?",
          options: [
            "every day",
            "on Sundays",
            "every Saturday",
            "in the morning",
          ],
          answer: "every Saturday",
        },
      ],
    },
    grammar: {
      title: "Does she...? — he/she/it savollari",
      rule: "\"Does\" + he/she/it + fe'l (oddiy shakl)? Eslatma: fe'lga -s qo'shilmaydi!",
      examples: [
        "Does she like milk?",
        "Does he play football?",
        "Does it work well?",
        "Does she study English?",
      ],
      exercises: [
        {
          prompt: "___ she like milk?",
          options: ["Do", "Does", "Is", "Has"],
          answer: "Does",
        },
        {
          prompt: "___ he play football? Yes, he ___ .",
          options: ["Does/does", "Do/do", "Is/is", "Can/can"],
          answer: "Does/does",
        },
        {
          prompt: "___ your dog bark? No, it ___ .",
          options: ["Does/doesn't", "Do/don't", "Is/isn't", "Can/can't"],
          answer: "Does/doesn't",
        },
      ],
    },
  },
  // ── DAY 27 ─────────────────────────────────────────────────────────────────
  {
    id: "reading-school-day",
    day: 27,
    category: "Reading",
    group: "Story Time",
    title: "O'qish: Mening Maktab Kunim",
    emoji: "🏫",
    goal: "Maktab haqidagi qisqa hikoyani o'qish va tushunish",
    videoTitle: "My School Day Story",
    videoUrl: "https://www.youtube.com/embed/8yLcKoJHYBU",
    videoWatchUrl: "https://www.youtube.com/watch?v=8yLcKoJHYBU",
    points: [
      "I go to school every day.",
      "I have a pencil and a bag.",
      "My teacher is nice.",
      "I love learning English!",
    ],
    words: [
      { english: "wake up", uzbek: "uyg'onmoq" },
      { english: "breakfast", uzbek: "nonushta" },
      { english: "lesson", uzbek: "dars" },
      { english: "homework", uzbek: "uy vazifasi" },
      { english: "canteen", uzbek: "oshxona (maktab)" },
      { english: "break", uzbek: "tanaffus" },
      { english: "classmate", uzbek: "sinfdosh" },
      { english: "subject", uzbek: "fan" },
      { english: "English", uzbek: "ingliz tili" },
      { english: "nice", uzbek: "yoqimli / mehribon" },
    ],
    practice: [
      {
        prompt: "The child goes to school…",
        options: ["on weekends", "every day", "on Fridays", "in the evening"],
        answer: "every day",
      },
      {
        prompt: '"nice" means…',
        options: ["angry", "sad", "boring", "kind / pleasant"],
        answer: "kind / pleasant",
      },
      {
        prompt: "The child loves…",
        options: [
          "playing games",
          "eating food",
          "learning English",
          "sleeping",
        ],
        answer: "learning English",
      },
    ],
    reading: {
      passage:
        "Every morning I wake up at seven. I wash my face and eat breakfast. Then I go to school with my bag. At school I have five lessons. My English teacher is very nice and funny. After school I eat in the canteen. Then I come home and do my homework.",
      questions: [
        {
          prompt: "What time does the child wake up?",
          options: ["six", "seven", "eight", "nine"],
          answer: "seven",
        },
        {
          prompt: "How many lessons does the child have?",
          options: ["three", "four", "five", "six"],
          answer: "five",
        },
        {
          prompt: "Where does the child eat after school?",
          options: ["at home", "in class", "in the canteen", "in the park"],
          answer: "in the canteen",
        },
      ],
    },
    grammar: {
      title: "Wh- savollar: What, Where, When, Who",
      rule: "Wh-savollar ma'lumot so'rash uchun. What = nima, Where = qayerda, When = qachon, Who = kim.",
      examples: [
        "What is your name?",
        "Where do you live?",
        "When do you eat lunch?",
        "Who is your teacher?",
      ],
      exercises: [
        {
          prompt: "___ is your name?",
          options: ["Where", "When", "What", "Who"],
          answer: "What",
        },
        {
          prompt: "___ do you live?",
          options: ["What", "Who", "When", "Where"],
          answer: "Where",
        },
        {
          prompt: "___ is your teacher?",
          options: ["Where", "When", "What", "Who"],
          answer: "Who",
        },
      ],
    },
  },
  // ── DAY 28 ─────────────────────────────────────────────────────────────────
  {
    id: "reading-my-family",
    day: 28,
    category: "Reading",
    group: "Story Time",
    title: "O'qish: Mening Familym",
    emoji: "❤️",
    goal: "Family haqidagi qisqa hikoyani o'qish",
    videoTitle: "My Family Story",
    videoUrl: "https://www.youtube.com/embed/zMpRebGCFy4",
    videoWatchUrl: "https://www.youtube.com/watch?v=zMpRebGCFy4",
    points: [
      "My mom is kind.",
      "My dad is strong.",
      "I have one sister.",
      "We are a happy family.",
    ],
    words: [
      { english: "kind", uzbek: "mehribon" },
      { english: "strong", uzbek: "kuchli" },
      { english: "funny", uzbek: "kulgili" },
      { english: "smart", uzbek: "aqlli" },
      { english: "tall", uzbek: "baland bo'yli" },
      { english: "short", uzbek: "past bo'yli" },
      { english: "busy", uzbek: "band" },
      { english: "tired", uzbek: "charchagan" },
      { english: "young", uzbek: "yosh" },
      { english: "old", uzbek: "katta yoshli" },
    ],
    practice: [
      {
        prompt: "The mom is described as…",
        options: ["strong", "sad", "kind", "tired"],
        answer: "kind",
      },
      {
        prompt: "How many sisters does the child have?",
        options: ["two", "three", "one", "none"],
        answer: "one",
      },
      {
        prompt: "The family is…",
        options: ["sad", "angry", "tired", "happy"],
        answer: "happy",
      },
    ],
    reading: {
      passage:
        "My grandfather is old but very strong. My grandmother is kind and always smiles. My father is tall and busy with work. My mother is the nicest and most beautiful person I know. I have one younger sister. She is funny and smart. We are a very happy family.",
      questions: [
        {
          prompt: "What is grandfather like?",
          options: [
            "young and fast",
            "old but strong",
            "short and funny",
            "busy and tired",
          ],
          answer: "old but strong",
        },
        {
          prompt: "What is the sister like?",
          options: [
            "tall and quiet",
            "old and slow",
            "funny and smart",
            "busy and tired",
          ],
          answer: "funny and smart",
        },
        {
          prompt: "What does grandmother always do?",
          options: ["cook", "sleep", "smile", "cry"],
          answer: "smile",
        },
      ],
    },
    grammar: {
      title: "O'tgan zamon: was / were",
      rule: '"was" = am/is ning o\'tgani. "were" = are ning o\'tgani.',
      examples: [
        "Yesterday it was cold.",
        "Last week I was tired.",
        "The students were happy.",
        "We were at the park.",
      ],
      exercises: [
        {
          prompt: "Yesterday it ___ cold.",
          options: ["is", "are", "was", "were"],
          answer: "was",
        },
        {
          prompt: "Last Monday we ___ at school.",
          options: ["is", "am", "was", "were"],
          answer: "were",
        },
        {
          prompt: "She ___ tired last night.",
          options: ["is", "are", "were", "was"],
          answer: "was",
        },
      ],
    },
  },
  // ── DAY 29 ─────────────────────────────────────────────────────────────────
  {
    id: "reading-park-day",
    day: 29,
    category: "Reading",
    group: "Story Time",
    title: "O'qish: Parkda Kun",
    emoji: "🌳",
    goal: "Parkdagi sarguzasht haqidagi hikoyani o'qish",
    videoTitle: "A Day at the Park Story",
    videoUrl: "https://www.youtube.com/embed/vw2QHkQzPrw",
    videoWatchUrl: "https://www.youtube.com/watch?v=vw2QHkQzPrw",
    points: [
      "I went to the park.",
      "I saw green trees.",
      "I ran and jumped.",
      "It was a sunny day!",
    ],
    words: [
      { english: "park", uzbek: "park" },
      { english: "picnic", uzbek: "piknik" },
      { english: "beautiful", uzbek: "chiroyli" },
      { english: "fresh air", uzbek: "toza havo" },
      { english: "grass", uzbek: "o't" },
      { english: "played", uzbek: "o'ynadi (o'tgan)" },
      { english: "walked", uzbek: "yurdi (o'tgan)" },
      { english: "enjoyed", uzbek: "bahramand bo'ldi (o'tgan)" },
      { english: "last Sunday", uzbek: "o'tgan yakshanba" },
      { english: "best", uzbek: "eng yaxshi" },
    ],
    practice: [
      {
        prompt: "Where did the child go?",
        options: ["school", "park", "market", "home"],
        answer: "park",
      },
      {
        prompt: "What did the child see?",
        options: ["animals", "books", "green trees and flowers", "snow"],
        answer: "green trees and flowers",
      },
      {
        prompt: "What was the weather?",
        options: ["rainy", "cloudy", "sunny", "windy"],
        answer: "sunny",
      },
    ],
    reading: {
      passage:
        "Last Sunday we went to the park with my family. It was a beautiful sunny day. My brother and I played games on the fresh green grass. We had a picnic near a big tree. We ate sandwiches and drank juice. We walked, ran and jumped. It was the best day of the week!",
      questions: [
        {
          prompt: "When did they go to the park?",
          options: ["last Saturday", "on Friday", "last Sunday", "yesterday"],
          answer: "last Sunday",
        },
        {
          prompt: "Where did they have the picnic?",
          options: [
            "near a river",
            "near a big tree",
            "on a mountain",
            "in a garden",
          ],
          answer: "near a big tree",
        },
        {
          prompt: "What did they eat?",
          options: [
            "rice and soup",
            "bread and milk",
            "sandwiches and juice",
            "apples and water",
          ],
          answer: "sandwiches and juice",
        },
      ],
    },
    grammar: {
      title: "O'tgan zamon: -ed (regular verbs)",
      rule: "Fe'l oxiriga -ed qo'shamiz: play → played, walk → walked, jump → jumped.",
      examples: [
        "Yesterday I played football.",
        "She walked to school.",
        "They jumped over the fence.",
        "We watched TV last night.",
      ],
      exercises: [
        {
          prompt: "Yesterday I ___ football.",
          options: ["play", "plays", "played", "playing"],
          answer: "played",
        },
        {
          prompt: "She ___ to school last Monday.",
          options: ["walk", "walks", "walked", "walking"],
          answer: "walked",
        },
        {
          prompt: "They ___ in the park yesterday.",
          options: ["jump", "jumps", "jumping", "jumped"],
          answer: "jumped",
        },
      ],
    },
  },
  // ── DAY 30 ─────────────────────────────────────────────────────────────────
  {
    id: "reading-review",
    day: 30,
    category: "Reading",
    group: "Story Time",
    title: "30-Kun: Takrorlash va Nishon! 🎉",
    emoji: "🏆",
    goal: "30 kunlik o'rganishni yakunlash va barcha mavzularni takrorlash",
    videoTitle: "Review and Celebration",
    videoUrl: "https://www.youtube.com/embed/eeg9jz3K2zE",
    videoWatchUrl: "https://www.youtube.com/watch?v=eeg9jz3K2zE",
    points: [
      "I know the alphabet!",
      "I can count to 100!",
      "I speak simple English!",
      "I am a learner! 🌟",
    ],
    words: [
      { english: "alphabet", uzbek: "alifbe" },
      { english: "numbers", uzbek: "raqamlar" },
      { english: "colors", uzbek: "ranglar" },
      { english: "family", uzbek: "oila" },
      { english: "weather", uzbek: "ob-havo" },
      { english: "grammar", uzbek: "grammatika" },
      { english: "vocabulary", uzbek: "lug'at" },
      { english: "reading", uzbek: "o'qish" },
      { english: "celebrate", uzbek: "nishonlamoq" },
      { english: "I can do it!", uzbek: "Men uddalay olaman!" },
    ],
    practice: [
      {
        prompt: "How many days did we study?",
        options: ["10", "20", "25", "30"],
        answer: "30",
      },
      {
        prompt: "I ___ English! (can or can't)",
        options: ["can't speak", "speak", "am", "can speak"],
        answer: "can speak",
      },
      {
        prompt: "What does 'I can do it!' mean?",
        options: [
          "Men qila olmayman",
          "Men uddalay olaman",
          "Men bilmayman",
          "Men o'rganmayman",
        ],
        answer: "Men uddalay olaman",
      },
    ],
    reading: {
      passage:
        "I started learning English 30 days ago. Every day I learned ten new words. I practiced grammar and reading. Now I know the alphabet, numbers, colors, family words and many more. I was excited and sometimes tired, but I never stopped. I am proud of myself. I can speak simple English sentences. Congratulations to me!",
      questions: [
        {
          prompt: "How long did the learning journey take?",
          options: ["10 days", "20 days", "30 days", "1 month"],
          answer: "30 days",
        },
        {
          prompt: "How many words did the person learn per day?",
          options: ["five", "eight", "ten", "twelve"],
          answer: "ten",
        },
        {
          prompt: "Did the person stop studying?",
          options: ["yes, once", "yes, many times", "no, never", "yes, always"],
          answer: "no, never",
        },
      ],
    },
    grammar: {
      title: "O'tgan zamon — takrorlash (was/were + -ed)",
      rule: "was/were = bo'lish fe'li o'tgani. -ed = harakat fe'li o'tgani. Birgalikda ishlatish mumkin.",
      examples: [
        "I was happy yesterday.",
        "She studied hard last week.",
        "They were excited and played all day.",
        "We finished 30 lessons!",
      ],
      exercises: [
        {
          prompt: "I ___ happy when I finished the lesson.",
          options: ["am", "is", "were", "was"],
          answer: "was",
        },
        {
          prompt: "She ___ English every day for 30 days.",
          options: ["study", "studies", "studied", "studying"],
          answer: "studied",
        },
        {
          prompt: "They ___ proud after the celebration.",
          options: ["is", "am", "were", "be"],
          answer: "were",
        },
      ],
    },
  },
];

const LESSON_LOGICAL_ORDER = [
  "alphabet-a-to-m",
  "alphabet-n-to-z",
  "vocabulary-basics",
  "animal-friends",
  "numbers-1-to-20",
  "vocabulary-colors",
  "vocabulary-body",
  "vocabulary-family",
  "vocabulary-food",
  "vocabulary-school",
  "vocabulary-home",
  "vocabulary-days",
  "vocabulary-time",
  "vocabulary-weather",
  "vocabulary-clothes",
  "vocabulary-sports",
  "vocabulary-emotions",
  "vocabulary-transport",
  "vocabulary-nature",
  "numbers-20-to-100",
  "grammar-am-is-are",
  "grammar-this-that",
  "grammar-have-has",
  "grammar-simple-present",
  "reading-easy-sentences",
  "reading-animal-story",
  "reading-school-day",
  "reading-my-family",
  "reading-park-day",
  "reading-review",
] as const;

const lessonOrderIndex = new Map<string, number>(
  LESSON_LOGICAL_ORDER.map((id, index) => [id, index]),
);

const ORDERED_LESSONS = [...BASE_LESSONS].sort((left, right) => {
  const leftIndex = lessonOrderIndex.get(left.id);
  const rightIndex = lessonOrderIndex.get(right.id);

  if (leftIndex === undefined && rightIndex === undefined) {
    return left.day - right.day;
  }

  if (leftIndex === undefined) return 1;
  if (rightIndex === undefined) return -1;

  return leftIndex - rightIndex;
});

export const LESSONS: LessonContent[] = ORDERED_LESSONS.map(
  (lesson, index) => ({
    ...lesson,
    day: index + 1,
  }),
);

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

export function findLessonById(id: string) {
  return LESSONS.find((lesson) => lesson.id === id);
}

export function findLessonByDay(day: number) {
  return LESSONS.find((lesson) => lesson.day === day);
}

export function getLessonGroups() {
  return Array.from(new Set(LESSONS.map((lesson) => lesson.group)));
}

export function getLessonsByGroup(group: LessonContent["group"]) {
  return LESSONS.filter((lesson) => lesson.group === group);
}

export const LESSONS_PER_LEVEL = 3;

export function getUnlockedLessonDayByLevel(level: number): number {
  const safeLevel = Number.isFinite(level) ? Math.max(1, Math.floor(level)) : 1;
  const unlockedByLevel = safeLevel * LESSONS_PER_LEVEL;
  return Math.max(1, Math.min(LESSONS.length, unlockedByLevel));
}

export function getCurrentPlanDay(startDateIso: string | null): number | null {
  if (!startDateIso) return null;
  const start = new Date(startDateIso);
  if (Number.isNaN(start.getTime())) return null;
  const now = new Date();
  const diffMs = now.getTime() - start.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
  const day = diffDays + 1;
  if (!Number.isFinite(day) || day < 1 || day > 30) return null;
  return day;
}
