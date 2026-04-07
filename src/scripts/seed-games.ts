/**
 * Seed game banks with 1000 sample questions for each game.
 * Run with: npm run seed:games
 */

import mongoose from "mongoose";
import { config } from "dotenv";
import { resolve } from "path";

config({ path: resolve(process.cwd(), ".env.local") });

async function seedGameBanks() {
  const MONGODB_URI =
    process.env.MONGODB_URI || "mongodb://localhost:27017/kumi-eng";

  console.log("🌱 Connecting to MongoDB…");
  await mongoose.connect(MONGODB_URI);
  console.log("✅ Connected");

  const { default: GameBank } = await import("../models/GameBank.js");

  // Word-Match: 1000 items
  console.log("📝 Seeding word-match...");
  const wordMatchItems = [];
  const wordMatchWords = [
    "Apple",
    "Banana",
    "Cherry",
    "Date",
    "Elderly",
    "Fruit",
    "Grape",
    "House",
    "Ice",
    "Jelly",
    "Kite",
    "Lemon",
    "Monkey",
    "Nest",
    "Orange",
    "Pencil",
    "Queen",
    "Rose",
    "Sun",
    "Tiger",
    "Umbrella",
    "Violin",
    "Water",
    "Xylophone",
    "Yellow",
    "Zebra",
    "Book",
    "Cat",
    "Dog",
    "Elephant",
    "Flag",
    "Guitar",
    "Hat",
    "Island",
    "Jacket",
    "Key",
    "Lion",
    "Mango",
    "Notebook",
    "Ocean",
    "Piano",
    "Quilt",
    "Rainbow",
    "Star",
    "Table",
    "Unicorn",
    "Van",
    "Wall",
  ];
  const wordMatchMatches = [
    "🍎 Fruit",
    "🍌 Fruit",
    "🍒 Fruit",
    "📅 Time",
    "👴 Age",
    "🍉 Food",
    "🍇 Fruit",
    "🏠 Building",
    "❄️ Cold",
    "🍮 Dessert",
    "🪁 Toy",
    "🍋 Citrus",
    "🐵 Animal",
    "🪺 Animal Home",
    "🟠 Color",
    "✏️ Tool",
    "👑 Royalty",
    "🌹 Flower",
    "☀️ Star",
    "🐯 Animal",
    "☂️ Weather",
    "🎻 Instrument",
    "💧 Liquid",
    "🪵 Sound",
    "💛 Color",
    "🦓 Animal",
    "📚 Item",
    "🐱 Pet",
    "🐶 Pet",
    "🐘 Animal",
    "🚩 Symbol",
    "🎸 Instrument",
    "🎩 Clothing",
    "🏝️ Geography",
    "🧥 Clothing",
    "🔑 Object",
    "🦁 Animal",
    "🥭 Fruit",
    "📓 Writing",
    "🌊 Geography",
    "🎹 Instrument",
    "🛏️ Furniture",
    "🌈 Weather",
    "⭐ Sky",
    "📖 Furniture",
    "🦄 Fantasy",
    "🚐 Vehicle",
    "🧱 Building",
  ];
  for (let i = 0; i < 1000; i++) {
    const wordIdx = i % wordMatchWords.length;
    const matchIdx = i % wordMatchMatches.length;
    wordMatchItems.push({
      id: i + 1,
      word: wordMatchWords[wordIdx],
      match: wordMatchMatches[matchIdx],
    });
  }
  await GameBank.findOneAndUpdate(
    { gameId: "word-match" },
    { $set: { gameId: "word-match", items: wordMatchItems } },
    { upsert: true, new: true },
  );
  console.log(`✅ Seeded 1000 word-match items`);

  // Animal-Guess: 1000 items
  console.log("📝 Seeding animal-guess...");
  const animalEmojis = [
    "🦁",
    "🐘",
    "🦒",
    "🦓",
    "🐘",
    "🦏",
    "🐗",
    "🦊",
    "🐻",
    "🐼",
    "🐨",
    "🐪",
    "🐫",
    "🦘",
    "🦙",
    "🦒",
    "🦌",
    "🦬",
    "🐂",
    "🐄",
    "🐃",
    "🐮",
    "🐑",
    "🐐",
    "🐴",
    "🐫",
    "🦋",
    "🐛",
    "🦗",
    "🐝",
    "🐢",
    "🐍",
    "🦎",
    "🦖",
    "🦕",
    "🐉",
    "🦅",
    "🦉",
    "🦆",
    "🦢",
    "🦜",
    "🦚",
    "🦃",
    "🦚",
    "🦤",
    "🦢",
    "🦢",
    "🦆",
  ];
  const animalAnswers = [
    "Lion",
    "Elephant",
    "Giraffe",
    "Zebra",
    "Elephant",
    "Rhino",
    "Boar",
    "Fox",
    "Bear",
    "Panda",
    "Koala",
    "Camel",
    "Camel",
    "Kangaroo",
    "Llama",
    "Giraffe",
    "Deer",
    "Buffalo",
    "Ox",
    "Cow",
    "Buffalo",
    "Cow",
    "Sheep",
    "Goat",
    "Horse",
    "Camel",
    "Butterfly",
    "Caterpillar",
    "Cricket",
    "Bee",
    "Turtle",
    "Snake",
    "Lizard",
    "T-Rex",
    "Brachiosaurus",
    "Dragon",
    "Eagle",
    "Owl",
    "Duck",
    "Swan",
    "Parrot",
    "Peacock",
    "Turkey",
    "Peacock",
    "Cassowary",
    "Swan",
    "Swan",
    "Duck",
  ];
  const animalOptions = [
    ["Lion", "Tiger", "Bear", "Wolf"],
    ["Elephant", "Giraffe", "Rhino", "Hippo"],
    ["Giraffe", "Llama", "Ostrich", "Camel"],
    ["Zebra", "Horse", "Donkey", "Mule"],
  ];
  const animalGuessItems = [];
  for (let i = 0; i < 1000; i++) {
    const emojiIdx = i % animalEmojis.length;
    const answerIdx = i % animalAnswers.length;
    const optionsIdx = i % animalOptions.length;
    animalGuessItems.push({
      emoji: animalEmojis[emojiIdx],
      answer: animalAnswers[answerIdx],
      options: animalOptions[optionsIdx],
    });
  }
  await GameBank.findOneAndUpdate(
    { gameId: "animal-guess" },
    { $set: { gameId: "animal-guess", items: animalGuessItems } },
    { upsert: true, new: true },
  );
  console.log(`✅ Seeded 1000 animal-guess items`);

  // Missing-Word: 1000 items
  console.log("📝 Seeding missing-word...");
  const missingWordItems = [];
  const templates = [
    ["I ___ to school every day.", "go", ["go", "goes", "going", "gone"]],
    ["She ___ a red bag.", "has", ["have", "has", "had", "having"]],
    ["They ___ happy today.", "are", ["is", "am", "are", "be"]],
    ["The cat is ___ the table.", "under", ["under", "on", "at", "near"]],
    ["Can you ___ the window?", "open", ["open", "opens", "opened", "opening"]],
    [
      "My mother ___ delicious soup.",
      "cooks",
      ["cook", "cooks", "cooking", "cooked"],
    ],
    [
      "We ___ English every day.",
      "study",
      ["study", "studies", "studying", "studied"],
    ],
    ["He ___ not ready yet.", "is", ["is", "am", "are", "be"]],
    ["There ___ five cows.", "are", ["is", "am", "are", "be"]],
    ["I have ___ blue pen.", "a", ["a", "an", "the", "some"]],
  ];
  for (let i = 0; i < 1000; i++) {
    const [sentence, answer, options] = templates[i % templates.length];
    missingWordItems.push({
      sentence,
      answer,
      options: options as string[],
    });
  }
  await GameBank.findOneAndUpdate(
    { gameId: "missing-word" },
    { $set: { gameId: "missing-word", items: missingWordItems } },
    { upsert: true, new: true },
  );
  console.log(`✅ Seeded 1000 missing-word items`);

  // Category-Pick: 1000 items
  console.log("📝 Seeding category-pick...");
  const categoryPickItems = [];
  const categories = ["Animal", "Food", "Home", "Action", "Color"];
  const categoryWords = {
    Animal: [
      "Dog",
      "Cat",
      "Tiger",
      "Elephant",
      "Lion",
      "Monkey",
      "Bear",
      "Zebra",
    ],
    Food: ["Apple", "Bread", "Cheese", "Rice", "Milk", "Egg", "Fish", "Meat"],
    Home: [
      "Kitchen",
      "Bedroom",
      "Door",
      "Window",
      "Table",
      "Chair",
      "Roof",
      "Floor",
    ],
    Action: ["Run", "Jump", "Walk", "Read", "Write", "Eat", "Sleep", "Play"],
    Color: [
      "Red",
      "Blue",
      "Green",
      "Yellow",
      "Purple",
      "Orange",
      "Pink",
      "Black",
    ],
  };
  for (let i = 0; i < 1000; i++) {
    const category = categories[
      i % categories.length
    ] as keyof typeof categoryWords;
    const words = categoryWords[category];
    const wordIdx = i % words.length;
    categoryPickItems.push({
      id: i + 1,
      word: words[wordIdx],
      answer: category,
    });
  }
  await GameBank.findOneAndUpdate(
    { gameId: "category-pick" },
    { $set: { gameId: "category-pick", items: categoryPickItems } },
    { upsert: true, new: true },
  );
  console.log(`✅ Seeded 1000 category-pick items`);

  // Count-to-100: 1000 items
  console.log("📝 Seeding count100...");
  const countToHundredItems = [];
  const countSequences = [
    [10, 5, 25, [20, 25, 30, 35]],
    [2, 2, 10, [8, 10, 12, 14]],
    [30, 10, 60, [50, 60, 70, 80]],
    [5, 5, 20, [15, 20, 25, 30]],
    [1, 1, 4, [3, 4, 5, 6]],
    [20, 10, 50, [40, 50, 60, 70]],
  ];
  for (let i = 0; i < 1000; i++) {
    const [start, step, missing, options] =
      countSequences[i % countSequences.length];
    countToHundredItems.push({
      start: Number(start),
      step: Number(step),
      missing: Number(missing),
      options: (options as number[]).map((n) => Number(n)),
    });
  }
  await GameBank.findOneAndUpdate(
    { gameId: "count100" },
    { $set: { gameId: "count100", items: countToHundredItems } },
    { upsert: true, new: true },
  );
  console.log(`✅ Seeded 1000 count100 items`);

  // Spelling: 1000 items
  console.log("📝 Seeding spelling...");
  const spellingItems = [];
  const spellingWords = [
    { word: "APPLE", hint: "Red fruit", emoji: "🍎" },
    { word: "BOOK", hint: "Read this", emoji: "📚" },
    { word: "SUN", hint: "Shines bright", emoji: "☀️" },
    { word: "TREE", hint: "Green plant", emoji: "🌳" },
    { word: "CAT", hint: "Furry pet", emoji: "🐱" },
    { word: "DOG", hint: "Loyal friend", emoji: "🐶" },
    { word: "MOON", hint: "Night sky", emoji: "🌙" },
    { word: "STAR", hint: "Twinkle", emoji: "⭐" },
  ];
  for (let i = 0; i < 1000; i++) {
    const item = spellingWords[i % spellingWords.length];
    spellingItems.push({
      word: item.word,
      hint: item.hint,
      emoji: item.emoji,
    });
  }
  await GameBank.findOneAndUpdate(
    { gameId: "spelling" },
    { $set: { gameId: "spelling", items: spellingItems } },
    { upsert: true, new: true },
  );
  console.log(`✅ Seeded 1000 spelling items`);

  // Flash-Sprint: 1000 items
  console.log("📝 Seeding flash-sprint...");
  const flashSprintItems = [];
  const flashCards = [
    {
      word: "apple",
      correct: "an apple",
      options: ["an apple", "a apple", "the apple"],
    },
    {
      word: "book",
      correct: "a book",
      options: ["a book", "an book", "the book"],
    },
    {
      word: "orange",
      correct: "an orange",
      options: ["an orange", "a orange", "the orange"],
    },
    {
      word: "teacher",
      correct: "a teacher",
      options: ["a teacher", "an teacher", "the teacher"],
    },
    {
      word: "umbrella",
      correct: "an umbrella",
      options: ["an umbrella", "a umbrella", "the umbrella"],
    },
  ];
  for (let i = 0; i < 1000; i++) {
    const card = flashCards[i % flashCards.length];
    flashSprintItems.push({
      word: card.word,
      correct: card.correct,
      options: card.options,
    });
  }
  await GameBank.findOneAndUpdate(
    { gameId: "flash-sprint" },
    { $set: { gameId: "flash-sprint", items: flashSprintItems } },
    { upsert: true, new: true },
  );
  console.log(`✅ Seeded 1000 flash-sprint items`);

  // Rhyme-Match: 1000 items
  console.log("📝 Seeding rhyme-match...");
  const rhymeItems = [];
  const rhymes = [
    { base: "cat", correct: "hat", options: ["hat", "dog", "sun"] },
    { base: "star", correct: "car", options: ["car", "book", "fish"] },
    { base: "rain", correct: "train", options: ["train", "tree", "cup"] },
    { base: "cake", correct: "lake", options: ["lake", "ball", "bird"] },
    { base: "bee", correct: "tree", options: ["tree", "phone", "desk"] },
  ];
  for (let i = 0; i < 1000; i++) {
    const rhyme = rhymes[i % rhymes.length];
    rhymeItems.push({
      base: rhyme.base,
      correct: rhyme.correct,
      options: rhyme.options,
    });
  }
  await GameBank.findOneAndUpdate(
    { gameId: "rhyme-match" },
    { $set: { gameId: "rhyme-match", items: rhymeItems } },
    { upsert: true, new: true },
  );
  console.log(`✅ Seeded 1000 rhyme-match items`);

  console.log("\n✨ All game banks seeded successfully!");
  await mongoose.disconnect();
  console.log("🔌 Disconnected from MongoDB");
}

seedGameBanks().catch((error) => {
  console.error("❌ Seed failed:", error);
  process.exit(1);
});
