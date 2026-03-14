/**
 * Database seeder script.
 * Run with: npm run seed
 * Creates an admin user, a student demo user, and sample tests.
 */

import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import { config } from "dotenv";
import { resolve } from "path";

// Load .env.local from project root
config({ path: resolve(process.cwd(), ".env.local") });

// We need to import models after mongoose is ready
async function seed() {
  const MONGODB_URI =
    process.env.MONGODB_URI || "mongodb://localhost:27017/kumi-eng";

  console.log("🌱 Connecting to MongoDB…");
  await mongoose.connect(MONGODB_URI);
  console.log("✅ Connected");

  // ─── Dynamic imports (avoid TS module resolution issues in scripts) ─────────
  const { default: User } = await import("../models/User.js");
  const { default: Test } = await import("../models/Test.js");
  const { default: Progress } = await import("../models/Progress.js");

  // ─── Clear existing data ───────────────────────────────────────────────────
  await Promise.all([
    User.deleteMany({}),
    Test.deleteMany({}),
    Progress.deleteMany({}),
  ]);
  console.log("🧹 Cleared existing data");

  // ─── Admin user ────────────────────────────────────────────────────────────
  const adminPw = await bcrypt.hash("Admin@1234", 12);
  const admin = await User.create({
    name: "Admin",
    email: "admin@kumieng.com",
    password: adminPw,
    role: "admin",
    xp: 0,
    level: 1,
    avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Admin",
  });
  console.log("👤 Admin created: admin@kumieng.com / Admin@1234");

  // ─── Demo students ─────────────────────────────────────────────────────────
  const shouldSeedDemoStudents = process.env.SEED_DEMO_STUDENTS === "true";
  let students: Awaited<ReturnType<typeof User.insertMany>> = [];
  if (shouldSeedDemoStudents) {
    const demoPw = await bcrypt.hash("Demo@1234", 12);
    students = await User.insertMany([
      {
        name: "Alice",
        email: "alice@kumieng.com",
        password: demoPw,
        role: "student",
        xp: 480,
        level: 3,
        streak: 7,
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Alice",
      },
      {
        name: "Bob",
        email: "bob@kumieng.com",
        password: demoPw,
        role: "student",
        xp: 320,
        level: 2,
        streak: 3,
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Bob",
      },
      {
        name: "Charlie",
        email: "charlie@kumieng.com",
        password: demoPw,
        role: "student",
        xp: 750,
        level: 4,
        streak: 14,
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Charlie",
      },
      {
        name: "Diana",
        email: "diana@kumieng.com",
        password: demoPw,
        role: "student",
        xp: 210,
        level: 2,
        streak: 1,
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Diana",
      },
      {
        name: "Ethan",
        email: "ethan@kumieng.com",
        password: demoPw,
        role: "student",
        xp: 590,
        level: 3,
        streak: 5,
        avatar: "https://api.dicebear.com/9.x/adventurer/svg?seed=Ethan",
      },
    ]);
    console.log("👨‍🎓 Demo students created (password: Demo@1234)");
  } else {
    console.log(
      "👨‍🎓 Demo students skipped (set SEED_DEMO_STUDENTS=true to include)",
    );
  }

  // ─── Sample tests (beginner curriculum) ────────────────────────────────────
  const test1 = await Test.create({
    title: "Vocabulary 1 — Animals & School Words",
    description:
      "Starter words for kids: common animals and classroom objects.",
    difficulty: "easy",
    category: "Vocabulary",
    timeLimit: 180,
    isPublished: true,
    createdBy: admin._id,
    questions: [
      {
        type: "multiple_choice",
        question: '"mushuk" in English is…',
        options: ["dog", "cat", "bird", "fish"],
        answer: "cat",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: '"it" in English is…',
        options: ["dog", "book", "apple", "school"],
        answer: "dog",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: '"kitob" in English is…',
        options: ["pen", "book", "bag", "desk"],
        answer: "book",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "Choose the fruit word:",
        options: ["apple", "chair", "teacher", "window"],
        answer: "apple",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: '"qizil" in English is…',
        options: ["green", "blue", "red", "black"],
        answer: "red",
        points: 10,
      },
    ],
  });

  const test2 = await Test.create({
    title: "Vocabulary 2 — Family & Daily Words",
    description: "Build memory with simple family and daily life vocabulary.",
    difficulty: "easy",
    category: "Vocabulary",
    timeLimit: 180,
    isPublished: true,
    createdBy: admin._id,
    questions: [
      {
        type: "multiple_choice",
        question: '"ona" in English is…',
        options: ["mother", "brother", "sister", "father"],
        answer: "mother",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: '"aka" in English is…',
        options: ["uncle", "brother", "grandpa", "father"],
        answer: "brother",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "Choose the school place word:",
        options: ["home", "classroom", "river", "mountain"],
        answer: "classroom",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: '"ovqat" in English is…',
        options: ["food", "drink", "game", "sleep"],
        answer: "food",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "Choose the correct pair:",
        options: ["water = suv", "book = stol", "cat = it", "sun = oy"],
        answer: "water = suv",
        points: 10,
      },
    ],
  });

  const test3 = await Test.create({
    title: "Grammar 1 — am / is / are",
    description: "Make first English sentences with am, is, are for beginners.",
    difficulty: "easy",
    category: "Grammar",
    timeLimit: 210,
    isPublished: true,
    createdBy: admin._id,
    questions: [
      {
        type: "multiple_choice",
        question: "I ___ a student.",
        options: ["am", "is", "are", "be"],
        answer: "am",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "She ___ my friend.",
        options: ["am", "is", "are", "be"],
        answer: "is",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "They ___ happy.",
        options: ["am", "is", "are", "be"],
        answer: "are",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "We ___ in class.",
        options: ["am", "is", "are", "be"],
        answer: "are",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "He ___ eight years old.",
        options: ["am", "is", "are", "be"],
        answer: "is",
        points: 10,
      },
    ],
  });

  const test4 = await Test.create({
    title: "Grammar 2 — This / That / These / Those",
    description: "Practice pointing words with clear, short examples.",
    difficulty: "easy",
    category: "Grammar",
    timeLimit: 210,
    isPublished: true,
    createdBy: admin._id,
    questions: [
      {
        type: "multiple_choice",
        question: "___ is my book. (near, one)",
        options: ["This", "That", "These", "Those"],
        answer: "This",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "___ are my pencils. (near, many)",
        options: ["This", "That", "These", "Those"],
        answer: "These",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "___ is your bag. (far, one)",
        options: ["This", "That", "These", "Those"],
        answer: "That",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "___ are birds. (far, many)",
        options: ["This", "That", "These", "Those"],
        answer: "Those",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "Choose the correct sentence:",
        options: [
          "These is my pen.",
          "This are my pens.",
          "That is my pen.",
          "Those is my pen.",
        ],
        answer: "That is my pen.",
        points: 10,
      },
    ],
  });

  const test5 = await Test.create({
    title: "Reading 1 — Very Short Sentences",
    description: "Read one-line sentences and pick the right meaning.",
    difficulty: "easy",
    category: "Reading",
    timeLimit: 240,
    isPublished: true,
    createdBy: admin._id,
    questions: [
      {
        type: "multiple_choice",
        question: '"This is a cat." What is it?',
        options: ["A dog", "A cat", "A bird", "A fish"],
        answer: "A cat",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: '"I have a red book." What color is the book?',
        options: ["Blue", "Green", "Red", "Black"],
        answer: "Red",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: '"He is my brother." Who is he?',
        options: ["Teacher", "Brother", "Father", "Friend"],
        answer: "Brother",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: '"They are in class." Where are they?',
        options: ["At home", "In class", "In a park", "At the shop"],
        answer: "In class",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: '"The apple is on the table." Where is the apple?',
        options: ["Under the table", "On the table", "In the bag", "At school"],
        answer: "On the table",
        points: 10,
      },
    ],
  });

  const test6 = await Test.create({
    title: "Reading 2 — Easy Mini Story",
    description: "Beginner story comprehension with simple words.",
    difficulty: "easy",
    category: "Reading",
    timeLimit: 240,
    isPublished: true,
    createdBy: admin._id,
    questions: [
      {
        type: "multiple_choice",
        question: "Ali is a pupil. What is Ali?",
        options: ["A doctor", "A pupil", "A farmer", "A pilot"],
        answer: "A pupil",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "Ali has a blue bag. What color is the bag?",
        options: ["Red", "Green", "Blue", "Yellow"],
        answer: "Blue",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "His friend is Tom. Who is Tom?",
        options: ["His teacher", "His friend", "His brother", "His father"],
        answer: "His friend",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "They are at school. Where are they?",
        options: ["At school", "At home", "At the zoo", "At market"],
        answer: "At school",
        points: 10,
      },
      {
        type: "multiple_choice",
        question: "They read a book. What do they read?",
        options: ["A game", "A song", "A book", "A map"],
        answer: "A book",
        points: 10,
      },
    ],
  });

  const seededTests = [test1, test2, test3, test4, test5, test6];

  // ─── Sample progress records ───────────────────────────────────────────────
  const progressData = [];
  for (let d = 29; d >= 0; d--) {
    const date = new Date();
    date.setDate(date.getDate() - d);

    for (const student of students.slice(0, 3)) {
      if (Math.random() > 0.4) {
        progressData.push({
          userId: student._id,
          testId:
            seededTests[Math.floor(Math.random() * seededTests.length)]._id,
          score: Math.floor(Math.random() * 50) + 50, // 50–100
          timeSpent: Math.floor(Math.random() * 200) + 60,
          xpEarned: Math.floor(Math.random() * 30) + 10,
          answers: [],
          date,
        });
      }
    }
  }
  await Progress.insertMany(progressData);
  console.log(`📊 ${progressData.length} progress records created`);

  console.log("\n✅ Seed complete!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("Admin: admin@kumieng.com / Admin@1234");
  if (shouldSeedDemoStudents) {
    console.log("Demo:  alice@kumieng.com / Demo@1234");
  }
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((err) => {
  console.error("❌ Seed failed:", err);
  process.exit(1);
});
