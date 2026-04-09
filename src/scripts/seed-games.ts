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
  {
    type: "quiz",
    question: "What is a synonym for 'happy'?",
    options: ["Sad", "Joyful", "Angry", "Tired"],
    answer: "Joyful",
  },
  {
    type: "quiz",
    question: "Which word is an adjective?",
    options: ["Run", "Quickly", "Blue", "Car"],
    answer: "Blue",
  },
  {
    type: "quiz",
    question: "Translate 'Apple' into Uzbek.",
    options: ["Shaftoli", "Olma", "Uzum", "Banan"],
    answer: "Olma",
  },

  {
    type: "match",
    question: "Find the matching word for 'Dog'.",
    options: ["Cat", "Puppy", "Tree", "House"],
    answer: "Puppy",
  },
  {
    type: "match",
    question: "Match 'Big' with its antonym.",
    options: ["Large", "Huge", "Small", "Tall"],
    answer: "Small",
  },
  {
    type: "match",
    question: "Find a synonym for 'Fast'.",
    options: ["Slow", "Quick", "Lazy", "Tired"],
    answer: "Quick",
  },

  {
    type: "typing",
    question: "Type the word: 'Elephant'",
    options: [],
    answer: "Elephant",
  },
  {
    type: "typing",
    question: "Type the following phrase: 'I love English'",
    options: [],
    answer: "I love English",
  },
  {
    type: "typing",
    question: "Type out this number: '100'",
    options: [],
    answer: "One hundred",
  },

  {
    type: "grammar",
    question: "Choose the correct form: 'She ___ to school every day.'",
    options: ["go", "goes", "going", "gone"],
    answer: "goes",
  },
  {
    type: "grammar",
    question: "Fill in the blank: 'I have ___ a new car.'",
    options: ["buy", "bought", "buying", "buys"],
    answer: "bought",
  },
  {
    type: "grammar",
    question: "Which one is correct?",
    options: [
      "He are playing.",
      "He is playing.",
      "He am playing.",
      "He play.",
    ],
    answer: "He is playing.",
  },
];

async function seedGames() {
  await mongoose.connect(MONGODB_URI as string);
  console.log("Connected to MongoDB for Games Seeding...");
  await GameItem.deleteMany({});
  await GameItem.insertMany(games);
  console.log("Seeded " + games.length + " games successfully.");
  process.exit(0);
}

seedGames().catch((err) => {
  console.error(err);
  process.exit(1);
});
