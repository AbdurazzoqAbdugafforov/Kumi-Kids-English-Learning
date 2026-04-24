import KidsLessonRunner from "@/components/lessons/KidsLessonRunner";

// This is the mock lesson data we generated previously
const CURRENT_LESSON = {
  id: "a1-L1",
  title: "The Hungry Monster",
  topic: "Food & Colors",
  steps: {
    warmUpHook: {
      visual:
        "Kumi's tummy rumbles. A cute, fluffy monster appears crying, pointing to his mouth.",
      audio: "Roar! I am hungry! Let's find some food!",
    },
    vocabulary: [
      {
        word: "Apple",
        emoji: "🍎",
        phonetic: "ap-pl",
        example: "It is a red apple.",
      },
      {
        word: "Banana",
        emoji: "🍌",
        phonetic: "ba-na-na",
        example: "A yellow banana!",
      },
      {
        word: "Cheese",
        emoji: "🧀",
        phonetic: "cheez",
        example: "Mice love cheese.",
      },
      {
        word: "Broccoli",
        emoji: "🥦",
        phonetic: "brok-o-lee",
        example: "Broccoli is green.",
      },
      {
        word: "Strawberry",
        emoji: "🍓",
        phonetic: "straw-bear-ee",
        example: "A sweet strawberry.",
      },
    ],
    microGrammar: {
      concept: "I want...",
      explanation: "Say 'I want' when you are hungry!",
      examples: ["I want an apple.", "I want a banana.", "I want cheese."],
    },
    games: {
      game1: {
        instruction: "Feed the Monster! Drag the food into his mouth.",
        target: "Apple",
        options: ["🍎 Apple", "👟 Shoe", "🚗 Car"],
      },
      game2: {
        instruction: "Which one is Yellow?",
        correct: "🍌 Banana",
        options: ["🍎 Apple", "🍌 Banana", "🥦 Broccoli"],
      },
    },
    speaking: {
      instruction: "Tap the mic and repeat after Kumi!",
      sentences: [
        { text: "Red apple.", hint: "Red ap-pl" },
        { text: "Yellow banana.", hint: "Yel-low ba-na-na" },
        { text: "I want food!", hint: "I want food!" },
      ],
    },
    quiz: [
      {
        q: "What color is the apple?",
        options: ["Red", "Blue"],
        answer: "Red",
      },
      {
        q: "Listen and find: [Audio: 'Cheese']",
        options: ["🧀 Sound", "🍌 Banana"],
        answer: "🧀 Sound",
      },
      {
        q: "Find Broccoli",
        options: ["🥦 Broccoli", "🍎 Apple"],
        answer: "🥦 Broccoli",
      },
      { q: "Is a strawberry red?", options: ["Yes", "No"], answer: "Yes" },
      {
        q: "Fill the blank: ___ want an apple.",
        options: ["I", "It"],
        answer: "I",
      },
    ],
    reward: {
      xp: 50,
      stars: 3,
      item: "🧢 Red Apple Hat",
    },
  },
};

export default function LessonPage() {
  return (
    <div className="w-full h-full bg-white relative">
      {/* Background decorations for kids */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-100 via-white to-pink-50"></div>

      <div className="relative z-10 w-full h-full">
        <KidsLessonRunner lesson={CURRENT_LESSON} />
      </div>
    </div>
  );
}
