export interface GamifiedLesson {
  id: string;
  num: number;
  title: string;
  topic: string;
  emoji: string;
  color: string;
  shadow: string;
  isBoss?: boolean;
  steps: {
    warmUpHook: { visual: string; audio: string };
    vocabulary: Array<{
      word: string;
      emoji: string;
      phonetic: string;
      example: string;
    }>;
    microGrammar: { concept: string; explanation: string; examples: string[] };
    games: {
      game1: { instruction: string; target: string; options: string[] };
      game2: { instruction: string; correct: string; options: string[] };
    };
    speaking: {
      instruction: string;
      sentences: { text: string; hint: string }[];
    };
    quiz: Array<{ q: string; options: string[]; answer: string }>;
    reward: { xp: number; stars: number; item: string };
  };
}

export const FOOD_ISLAND_LESSONS: GamifiedLesson[] = [
  {
    id: "a1-L1",
    num: 1,
    title: "The Hungry Monster",
    topic: "Food & Colors",
    emoji: "🍎",
    color: "bg-green-400",
    shadow: "shadow-[0_8px_0_#16a34a]",
    steps: {
      warmUpHook: {
        visual:
          "Kumi's tummy rumbles. A cute, fluffy monster appears pointing to his mouth.",
        audio: "Roar! I am hungry! Let's find some food!",
      },
      vocabulary: [
        { word: "Apple", emoji: "🍎", phonetic: "ap-pl", example: "It is a red apple." },
        { word: "Banana", emoji: "🍌", phonetic: "ba-na-na", example: "A yellow banana!" },
        { word: "Cheese", emoji: "🧀", phonetic: "cheez", example: "Mice love cheese." },
        { word: "Broccoli", emoji: "🥦", phonetic: "brok-o-lee", example: "Broccoli is green." },
        { word: "Strawberry", emoji: "🍓", phonetic: "straw-bear-ee", example: "A sweet strawberry." },
      ],
      microGrammar: {
        concept: "I want...",
        explanation: "Say 'I want' when you are hungry!",
        examples: ["I want an apple.", "I want a banana.", "I want cheese."],
      },
      games: {
        game1: {
          instruction: "Feed the Monster! Pick the food for him.",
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
        { q: "What color is the apple?", options: ["Red", "Blue"], answer: "Red" },
        { q: "Which one is Cheese?", options: ["🧀 Cheese", "🍌 Banana"], answer: "🧀 Cheese" },
        { q: "Find Broccoli", options: ["🥦 Broccoli", "🍎 Apple"], answer: "🥦 Broccoli" },
        { q: "Is a strawberry red?", options: ["Yes", "No"], answer: "Yes" },
        { q: "Fill the blank: ___ want an apple.", options: ["I", "It"], answer: "I" },
      ],
      reward: { xp: 50, stars: 3, item: "🧢 Red Apple Hat" },
    },
  },
  {
    id: "a1-L2",
    num: 2,
    title: "Kumi's Fruit Basket",
    topic: "Sweet Fruits & Numbers",
    emoji: "🍌",
    color: "bg-yellow-400",
    shadow: "shadow-[0_8px_0_#ca8a04]",
    steps: {
      warmUpHook: {
        visual: "Kumi found a big basket under the sunny fruit tree!",
        audio: "Let's count the sweet fruits together!",
      },
      vocabulary: [
        { word: "Orange", emoji: "🍊", phonetic: "or-inj", example: "I have two oranges." },
        { word: "Grapes", emoji: "🍇", phonetic: "grayps", example: "Purple grapes are sweet." },
        { word: "Watermelon", emoji: "🍉", phonetic: "wah-ter-mel-on", example: "A big watermelon!" },
        { word: "Pear", emoji: "🍐", phonetic: "pair", example: "The pear is green." },
        { word: "Peach", emoji: "🍑", phonetic: "peech", example: "A soft pink peach." },
      ],
      microGrammar: {
        concept: "I have...",
        explanation: "Use 'I have' to tell what is in your basket!",
        examples: ["I have a pear.", "I have grapes.", "I have an orange."],
      },
      games: {
        game1: {
          instruction: "Put the purple fruit into the basket!",
          target: "Grapes",
          options: ["🍇 Grapes", "⚽ Ball", "📚 Book"],
        },
        game2: {
          instruction: "Which fruit is the biggest?",
          correct: "🍉 Watermelon",
          options: ["🍉 Watermelon", "🍇 Grapes", "🍓 Strawberry"],
        },
      },
      speaking: {
        instruction: "Say these fruit sentences out loud!",
        sentences: [
          { text: "I have grapes.", hint: "I have grayps" },
          { text: "Big watermelon.", hint: "Big wah-ter-mel-on" },
          { text: "Sweet orange!", hint: "Sweet or-inj" },
        ],
      },
      quiz: [
        { q: "What color are grapes?", options: ["Purple", "White"], answer: "Purple" },
        { q: "Find the Pear", options: ["🍐 Pear", "🍊 Orange"], answer: "🍐 Pear" },
        { q: "Fill the blank: I ___ a peach.", options: ["have", "am"], answer: "have" },
        { q: "Which one is Watermelon?", options: ["🍉 Watermelon", "🍎 Apple"], answer: "🍉 Watermelon" },
      ],
      reward: { xp: 60, stars: 3, item: "🧺 Golden Fruit Basket" },
    },
  },
  {
    id: "a1-L3",
    num: 3,
    title: "Breakfast Time!",
    topic: "Morning Meals & Drinks",
    emoji: "🍳",
    color: "bg-orange-400",
    shadow: "shadow-[0_8px_0_#ea580c]",
    steps: {
      warmUpHook: {
        visual: "Good morning! The sun is up and breakfast smells yummy!",
        audio: "Rise and shine! What's for breakfast today?",
      },
      vocabulary: [
        { word: "Egg", emoji: "🥚", phonetic: "eg", example: "I eat an egg." },
        { word: "Bread", emoji: "🍞", phonetic: "bred", example: "Warm bread is yummy." },
        { word: "Milk", emoji: "🥛", phonetic: "milk", example: "I drink cold milk." },
        { word: "Pancake", emoji: "🥞", phonetic: "pan-kayk", example: "Pancakes with honey!" },
        { word: "Juice", emoji: "🧃", phonetic: "joos", example: "Orange juice, please!" },
      ],
      microGrammar: {
        concept: "I eat / I drink",
        explanation: "Use 'eat' for food and 'drink' for liquids!",
        examples: ["I eat bread.", "I drink milk.", "I eat pancakes."],
      },
      games: {
        game1: {
          instruction: "Choose something you can DRINK!",
          target: "Milk",
          options: ["🥛 Milk", "🍞 Bread", "🥚 Egg"],
        },
        game2: {
          instruction: "Find the Pancakes!",
          correct: "🥞 Pancake",
          options: ["🥞 Pancake", "🧃 Juice", "🥚 Egg"],
        },
      },
      speaking: {
        instruction: "Repeat your morning routine!",
        sentences: [
          { text: "I eat bread.", hint: "I eet bred" },
          { text: "I drink milk.", hint: "I drink milk" },
          { text: "Good morning!", hint: "Good mor-ning" },
        ],
      },
      quiz: [
        { q: "I ___ orange juice.", options: ["drink", "eat"], answer: "drink" },
        { q: "I ___ a pancake.", options: ["eat", "drink"], answer: "eat" },
        { q: "Find Bread", options: ["🍞 Bread", "🥛 Milk"], answer: "🍞 Bread" },
        { q: "Which one is Milk?", options: ["🥛 Milk", "🥚 Egg"], answer: "🥛 Milk" },
      ],
      reward: { xp: 70, stars: 3, item: "👨‍🍳 Chef Hat" },
    },
  },
  {
    id: "a1-L4",
    num: 4,
    title: "Yuck or Yum?",
    topic: "Likes & Dislikes",
    emoji: "😋",
    color: "bg-sky-400",
    shadow: "shadow-[0_8px_0_#0284c7]",
    steps: {
      warmUpHook: {
        visual: "Kumi is tasting new foods — some are YUM and some are YUCK!",
        audio: "Yum! I like pizza! Yuck! I don't like onions!",
      },
      vocabulary: [
        { word: "Pizza", emoji: "🍕", phonetic: "peet-sa", example: "I like pizza!" },
        { word: "Ice Cream", emoji: "🍦", phonetic: "ays kreem", example: "Cold ice cream is yum!" },
        { word: "Carrot", emoji: "🥕", phonetic: "kar-ot", example: "Rabbits like carrots." },
        { word: "Soup", emoji: "🥣", phonetic: "soop", example: "Hot soup is healthy." },
        { word: "Cookie", emoji: "🍪", phonetic: "kuk-ee", example: "A chocolate cookie!" },
      ],
      microGrammar: {
        concept: "I like / I don't like",
        explanation: "Say 'I like' for yum food, and 'I don't like' for yuck food!",
        examples: ["I like pizza.", "I like ice cream.", "I don't like spicy soup."],
      },
      games: {
        game1: {
          instruction: "Pick the sweet frozen treat!",
          target: "Ice Cream",
          options: ["🍦 Ice Cream", "🥣 Soup", "🥕 Carrot"],
        },
        game2: {
          instruction: "Which food do rabbits love?",
          correct: "🥕 Carrot",
          options: ["🍕 Pizza", "🥕 Carrot", "🍪 Cookie"],
        },
      },
      speaking: {
        instruction: "Tell Kumi what you like!",
        sentences: [
          { text: "I like pizza.", hint: "I layk peet-sa" },
          { text: "I like ice cream.", hint: "I layk ays kreem" },
          { text: "Yummy cookie!", hint: "Yum-mee kuk-ee" },
        ],
      },
      quiz: [
        { q: "Say you love pizza: I ___ pizza.", options: ["like", "sleep"], answer: "like" },
        { q: "Find the Cookie", options: ["🍪 Cookie", "🥣 Soup"], answer: "🍪 Cookie" },
        { q: "Is ice cream cold?", options: ["Yes", "No"], answer: "Yes" },
        { q: "Find the Carrot", options: ["🥕 Carrot", "🍕 Pizza"], answer: "🥕 Carrot" },
      ],
      reward: { xp: 80, stars: 3, item: "⭐ Super Taster Badge" },
    },
  },
  {
    id: "a1-L5",
    num: 5,
    title: "Boss Level: Picnic",
    topic: "Food Island Grand Challenge",
    emoji: "🏰",
    color: "bg-purple-500",
    shadow: "shadow-[0_8px_0_#9333ea]",
    isBoss: true,
    steps: {
      warmUpHook: {
        visual: "Welcome to the Royal Picnic Castle! Time to show everything you learned!",
        audio: "Boss Challenge! Let's pack the ultimate picnic!",
      },
      vocabulary: [
        { word: "Sandwich", emoji: "🥪", phonetic: "sand-wich", example: "I have a cheese sandwich." },
        { word: "Cake", emoji: "🎂", phonetic: "kayk", example: "A birthday cake!" },
        { word: "Salad", emoji: "🥗", phonetic: "sal-ad", example: "Fresh green salad." },
        { word: "Water", emoji: "💧", phonetic: "wah-ter", example: "I drink clean water." },
        { word: "Picnic", emoji: "🧺", phonetic: "pik-nik", example: "Let's have a picnic!" },
      ],
      microGrammar: {
        concept: "Can I have..., please?",
        explanation: "Be polite at the Royal Picnic! Always say 'please'!",
        examples: [
          "Can I have a sandwich, please?",
          "Can I have water, please?",
          "Can I have cake, please?",
        ],
      },
      games: {
        game1: {
          instruction: "Pack the healthy green dish!",
          target: "Salad",
          options: ["🥗 Salad", "👟 Shoe", "🎸 Guitar"],
        },
        game2: {
          instruction: "Which one is the Birthday Cake?",
          correct: "🎂 Cake",
          options: ["🥪 Sandwich", "🎂 Cake", "💧 Water"],
        },
      },
      speaking: {
        instruction: "Ask politely like a Royal Champion!",
        sentences: [
          { text: "Can I have water, please?", hint: "Kan I have wah-ter pleez" },
          { text: "I like picnics!", hint: "I layk pik-niks" },
          { text: "Thank you!", hint: "Thank yoo" },
        ],
      },
      quiz: [
        { q: "Polite magic word: Can I have cake, ___?", options: ["please", "jump"], answer: "please" },
        { q: "Find the Sandwich", options: ["🥪 Sandwich", "🥗 Salad"], answer: "🥪 Sandwich" },
        { q: "I ___ water.", options: ["drink", "eat"], answer: "drink" },
        { q: "Find the Salad", options: ["🥗 Salad", "🎂 Cake"], answer: "🥗 Salad" },
        { q: "What color is broccoli?", options: ["Green", "Purple"], answer: "Green" },
      ],
      reward: { xp: 150, stars: 3, item: "👑 Food Island Crown" },
    },
  },
];

export function findFoodIslandLesson(id: string): GamifiedLesson | undefined {
  return FOOD_ISLAND_LESSONS.find((lesson) => lesson.id === id);
}
