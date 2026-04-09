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

const GameItem = mongoose.models.GameItem || mongoose.model("GameItem", gameItemSchema);

const games = [
  // 1. Quiz Master (English Adventure Quiz) - Bolalar uchun
  { type: "quiz", question: "What animal says 'Meow'?", options: ["Dog", "Cat", "Cow", "Bird"], answer: "Cat" },
  { type: "quiz", question: "What color is the sun?", options: ["Blue", "Green", "Yellow", "Red"], answer: "Yellow" },
  { type: "quiz", question: "How many legs does a spider have?", options: ["Four", "Six", "Eight", "Ten"], answer: "Eight" },
  { type: "quiz", question: "Which fruit is long and yellow?", options: ["Apple", "Banana", "Grapes", "Orange"], answer: "Banana" },
  
  // 2. Word Match (Word Magic Match) - Juftlik topish, antonim/sinonim
  { type: "match", question: "Find the opposite of: 'HOT'", options: ["Cold", "Warm", "Big", "Fast"], answer: "Cold" },
  { type: "match", question: "Match the baby animal: 'Dog'", options: ["Kitten", "Puppy", "Calf", "Chick"], answer: "Puppy" },
  { type: "match", question: "Find the opposite of: 'HAPPY'", options: ["Sad", "Angry", "Tired", "Slow"], answer: "Sad" },
  { type: "match", question: "Which weather goes with 'Umbrella'?", options: ["Sun", "Rain", "Snow", "Wind"], answer: "Rain" },

  // 3. Speed Typing (Typing Hero) - Qisqa qiziqarli jumlalar
  { type: "typing", question: "Type this magic spell:", options: [], answer: "I love learning English!" },
  { type: "typing", question: "Be a speed hero, type:", options: [], answer: "The cute cat is sleeping." },
  { type: "typing", question: "Type as fast as you can:", options: [], answer: "A big blue bird is flying." },
  { type: "typing", question: "Show your typing skills:", options: [], answer: "One two three four five." },
  
  // 4. Grammar Pro (Grammar Wizard) - Bo'shliqni to'ldirish
  { type: "grammar", question: "She ___ a book every day.", options: ["read", "reads", "reading", "is read"], answer: "reads" },
  { type: "grammar", question: "I have ___ apple in my bag.", options: ["a", "an", "the", "two"], answer: "an" },
  { type: "grammar", question: "The cat is ___ the table.", options: ["in", "under", "between", "flying"], answer: "under" },
  { type: "grammar", question: "___ are you from?", options: ["Who", "What", "Where", "When"], answer: "Where" }
];

async function seedGames() {
  await mongoose.connect(MONGODB_URI as string);
  console.log("Connected to MongoDB for kids Games Seeding...");
  await GameItem.deleteMany({});
  await GameItem.insertMany(games);
  console.log("Seeded " + games.length + " kid-friendly games successfully.");
  process.exit(0);
}

seedGames().catch((err) => {
  console.error(err);
  process.exit(1);
});