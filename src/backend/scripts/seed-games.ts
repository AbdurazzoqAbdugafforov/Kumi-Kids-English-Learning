import mongoose from "mongoose";
import * as dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI;

const gameItemSchema = new mongoose.Schema({
  type: String,
  question: String,
  options: [String],
  answer: String,
});

const GameItem =
  mongoose.models.GameItem || mongoose.model("GameItem", gameItemSchema);

const games = [
  // 1. match
  {
    type: "match",
    question: "Match the word: 'Apple'",
    options: ["Olma", "Banan", "Uzum", "Gilos"],
    answer: "Olma",
  },
  {
    type: "match",
    question: "Match the word: 'Dog'",
    options: ["Mushuk", "Kuchuk", "Ot", "Qush"],
    answer: "Kuchuk",
  },
  {
    type: "match",
    question: "Match the opposite: 'FAST'",
    options: ["Tez", "Sekin", "Katta", "Kichik"],
    answer: "Sekin",
  },
  {
    type: "match",
    question: "Match the word: 'Water'",
    options: ["Quyosh", "Suv", "Olov", "Shamol"],
    answer: "Suv",
  },

  // 2. translate
  {
    type: "translate",
    question: "How do you say: 'Men o'qiyman.'?",
    options: ["I sleep.", "I read.", "I run.", "I eat."],
    answer: "I read.",
  },
  {
    type: "translate",
    question: "Translate: 'U qiz chiroyli.'",
    options: ["She is beautiful.", "He is fast.", "They are happy.", "It is big."],
    answer: "She is beautiful.",
  },
  {
    type: "translate",
    question: "Translate: 'We love English.'",
    options: ["Ular ingliz tilini yoqtiradi.", "Biz ingliz tilini yaxshi ko'ramiz.", "Men kitob o'qiyman.", "Siz juda tezsiniz."],
    answer: "Biz ingliz tilini yaxshi ko'ramiz.",
  },
  {
    type: "translate",
    question: "How do you say: 'Mening ismim Ali.'?",
    options: ["My name is Ali.", "I am Ali.", "He is Ali.", "You are Ali."],
    answer: "My name is Ali.",
  },

  // 3. listen
  {
    type: "listen",
    question: "Listen to the word carefully!",
    options: ["Telephone", "Television", "Computer", "Laptop"],
    answer: "Telephone",
  },
  {
    type: "listen",
    question: "Listen to the word carefully!",
    options: ["Elephant", "Giraffe", "Tiger", "Lion"],
    answer: "Elephant",
  },
  {
    type: "listen",
    question: "Listen to the word carefully!",
    options: ["Beautiful", "Wonderful", "Amazing", "Awesome"],
    answer: "Beautiful",
  },
  {
    type: "listen",
    question: "Listen to the word carefully!",
    options: ["Strawberry", "Watermelon", "Pineapple", "Blueberry"],
    answer: "Strawberry",
  },

  // 4. quiz
  {
    type: "quiz",
    question: "Which one is a yellow fruit?",
    options: ["Apple", "Banana", "Grapes", "Orange"],
    answer: "Banana",
  },
  {
    type: "quiz",
    question: "What do you use to write?",
    options: ["Pen", "Spoon", "Shoe", "Cup"],
    answer: "Pen",
  },
  {
    type: "quiz",
    question: "Which animal has a long neck?",
    options: ["Dog", "Giraffe", "Cat", "Fish"],
    answer: "Giraffe",
  },
  {
    type: "quiz",
    question: "What is 5 + 5 in English?",
    options: ["Seven", "Nine", "Ten", "Twelve"],
    answer: "Ten",
  },
];

async function seedGames() {
  await mongoose.connect(MONGODB_URI as string);
  console.log("Connected to MongoDB for Duolingo Games Seeding...");
  await GameItem.deleteMany({});
  await GameItem.insertMany(games);
  console.log("Seeded " + games.length + " Duolingo-style games successfully.");
  process.exit(0);
}

seedGames().catch((err) => {
  console.error(err);
  process.exit(1);
});
