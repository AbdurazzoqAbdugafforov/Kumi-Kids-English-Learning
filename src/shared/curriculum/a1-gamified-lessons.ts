export type MicroExerciseType = "multiple-choice" | "fill-in-the-blank";

export interface MicroExercise {
  type: MicroExerciseType;
  question: string;
  correctAnswer: string;
  options?: string[];
  feedback: string;
}

export type MainGameExerciseType =
  | "drag-and-drop"
  | "multiple-choice"
  | "listening-selection"
  | "error-correction"
  | "speed-challenge";

export interface MainGameExercise {
  type: MainGameExerciseType;
  difficultyOrder: 1 | 2 | 3 | 4 | 5;
  question: string;
  correctAnswer: string;
  wrongOptions?: string[];
  feedback: string;
  tokens?: string[];
  timeLimitSec?: number;
  audioText?: string;
}

export interface A1GamifiedLesson {
  id: string;
  lessonTitle: string;
  topic: string;
  vocabulary: string[];
  context: {
    durationMinutes: 2;
    situation: string;
    lines: string[];
    simpleExplanation: string;
  };
  grammar: {
    durationMinutes: "5-7";
    concept: string;
    simpleExplanation: string;
    examples: string[];
  };
  microPractice: {
    durationMinutes: "2-3";
    exercises: MicroExercise[];
  };
  mainGamePractice: {
    durationMinutes: "10-15";
    exercises: MainGameExercise[];
  };
  realLifePractice: {
    mode: "AI/Speaking";
    scenario: string;
    systemQuestions: string[];
    expectedAnswers: string[];
  };
  rewardSystem: {
    xp: number;
    streakUpdate: string;
    motivationalMessage: string;
  };
}

export const A1_GAMIFIED_LESSONS: A1GamifiedLesson[] = [
  {
    id: "a1-lesson-01-greetings",
    lessonTitle: "Lesson 1: Hello and Goodbye",
    topic: "Greetings",
    vocabulary: ["hello", "hi", "good morning", "goodbye", "bye", "thanks"],
    context: {
      durationMinutes: 2,
      situation: "You meet a new classmate at school.",
      lines: ["A: Hello!", "B: Hi!", "A: Good morning.", "B: Goodbye!"],
      simpleExplanation:
        "Use short greeting words when you meet people. Use goodbye words when you leave.",
    },
    grammar: {
      durationMinutes: "5-7",
      concept: "Using greeting phrases",
      simpleExplanation:
        "Say 'Hello' or 'Hi' at the start. Say 'Goodbye' or 'Bye' at the end.",
      examples: ["Hello, Anna!", "Hi, teacher!", "Goodbye, my friend!"],
    },
    microPractice: {
      durationMinutes: "2-3",
      exercises: [
        {
          type: "multiple-choice",
          question: "You see your friend in the morning. What do you say?",
          options: ["Good morning", "Good night", "Sorry"],
          correctAnswer: "Good morning",
          feedback: "Great! 'Good morning' is correct for the morning.",
        },
        {
          type: "fill-in-the-blank",
          question: "___! See you tomorrow.",
          correctAnswer: "Goodbye",
          feedback: "Nice! 'Goodbye' is a leaving phrase.",
        },
        {
          type: "multiple-choice",
          question: "Which one is a short greeting?",
          options: ["Hi", "Table", "Blue"],
          correctAnswer: "Hi",
          feedback: "Correct! 'Hi' is a short greeting.",
        },
      ],
    },
    mainGamePractice: {
      durationMinutes: "10-15",
      exercises: [
        {
          type: "drag-and-drop",
          difficultyOrder: 1,
          question: "Build the sentence: 'Hi, Tom!'",
          tokens: ["Tom", "Hi", "!", ","],
          correctAnswer: "Hi, Tom!",
          feedback: "Perfect order!",
        },
        {
          type: "multiple-choice",
          difficultyOrder: 2,
          question: "What is the best reply to 'Hello'?",
          correctAnswer: "Hi!",
          wrongOptions: ["Table", "Seven", "Good night"],
          feedback: "Good! 'Hi!' is a natural reply.",
        },
        {
          type: "listening-selection",
          difficultyOrder: 3,
          question: "Listen and choose what you hear.",
          audioText: "Good morning",
          correctAnswer: "Good morning",
          wrongOptions: ["Good evening", "Goodbye", "Good night"],
          feedback: "Yes! You heard 'Good morning'.",
        },
        {
          type: "error-correction",
          difficultyOrder: 4,
          question: "Fix the sentence: 'Goodbye, I meet you now.'",
          correctAnswer: "Hello, I meet you now.",
          wrongOptions: [
            "Goodbye now.",
            "Hi meet now.",
            "Good morning, leave now.",
          ],
          feedback: "Great correction. We say 'Hello' when meeting.",
        },
        {
          type: "speed-challenge",
          difficultyOrder: 5,
          question: "You leave class. Type one correct phrase fast.",
          correctAnswer: "Goodbye!",
          wrongOptions: ["Hello!", "Sit down", "Blue pen"],
          timeLimitSec: 8,
          feedback: "Fast and correct!",
        },
      ],
    },
    realLifePractice: {
      mode: "AI/Speaking",
      scenario: "You meet your English teacher and then leave.",
      systemQuestions: [
        "Hello! How are you?",
        "Please greet me in the morning.",
        "Now say goodbye.",
      ],
      expectedAnswers: ["I am fine.", "Good morning!", "Goodbye!"],
    },
    rewardSystem: {
      xp: 50,
      streakUpdate: "Streak +1 day",
      motivationalMessage: "Great start! You opened your English journey.",
    },
  },
  {
    id: "a1-lesson-02-introductions",
    lessonTitle: "Lesson 2: My Name Is...",
    topic: "Self Introduction",
    vocabulary: ["name", "I", "am", "you", "my", "nice", "meet"],
    context: {
      durationMinutes: 2,
      situation: "Two children meet in a park.",
      lines: [
        "A: Hello, my name is Ali.",
        "B: Hi, I am Sara.",
        "A: Nice to meet you.",
        "B: Nice to meet you too.",
      ],
      simpleExplanation:
        "Use 'My name is ...' or 'I am ...' to tell your name.",
    },
    grammar: {
      durationMinutes: "5-7",
      concept: "My name is / I am",
      simpleExplanation:
        "Use 'My name is + name' or 'I am + name'. Both are correct.",
      examples: [
        "My name is Lola.",
        "I am Timur.",
        "I am Anna. Nice to meet you.",
      ],
    },
    microPractice: {
      durationMinutes: "2-3",
      exercises: [
        {
          type: "fill-in-the-blank",
          question: "My ___ is Leo.",
          correctAnswer: "name",
          feedback: "Great! 'My name is ...' is the full phrase.",
        },
        {
          type: "multiple-choice",
          question: "Choose a correct self-introduction.",
          options: ["I am Mila.", "You am Mila.", "Name I Mila."],
          correctAnswer: "I am Mila.",
          feedback: "Correct sentence!",
        },
        {
          type: "fill-in-the-blank",
          question: "Nice to ___ you.",
          correctAnswer: "meet",
          feedback: "Perfect!",
        },
      ],
    },
    mainGamePractice: {
      durationMinutes: "10-15",
      exercises: [
        {
          type: "drag-and-drop",
          difficultyOrder: 1,
          question: "Build: 'My name is Kate.'",
          tokens: ["name", "Kate", "My", "is", "."],
          correctAnswer: "My name is Kate.",
          feedback: "Nice sentence build!",
        },
        {
          type: "multiple-choice",
          difficultyOrder: 2,
          question: "Best reply: 'My name is Tom.'",
          correctAnswer: "Nice to meet you.",
          wrongOptions: ["Good night", "Open the door", "I am blue"],
          feedback: "Great social reply!",
        },
        {
          type: "listening-selection",
          difficultyOrder: 3,
          question: "Listen and choose.",
          audioText: "I am Sam",
          correctAnswer: "I am Sam",
          wrongOptions: ["You are Sam", "My Sam name", "I am ten"],
          feedback: "Excellent listening!",
        },
        {
          type: "error-correction",
          difficultyOrder: 4,
          question: "Fix: 'My name are Lisa.'",
          correctAnswer: "My name is Lisa.",
          wrongOptions: [
            "My names is Lisa.",
            "My name am Lisa.",
            "My is name Lisa.",
          ],
          feedback: "Right! Use 'is' with 'name'.",
        },
        {
          type: "speed-challenge",
          difficultyOrder: 5,
          question: "Introduce yourself in 10 seconds.",
          correctAnswer: "I am Alex.",
          wrongOptions: ["Am Alex I", "You are Alex", "Name Alex"],
          timeLimitSec: 10,
          feedback: "Quick intro! Great confidence.",
        },
      ],
    },
    realLifePractice: {
      mode: "AI/Speaking",
      scenario: "You join a new class and introduce yourself.",
      systemQuestions: [
        "Hello! What is your name?",
        "Can you say: Nice to meet you?",
        "Ask me my name.",
      ],
      expectedAnswers: [
        "My name is Amina.",
        "Nice to meet you.",
        "What is your name?",
      ],
    },
    rewardSystem: {
      xp: 55,
      streakUpdate: "Streak +1 day",
      motivationalMessage: "Awesome! You can now introduce yourself.",
    },
  },
  {
    id: "a1-lesson-03-numbers",
    lessonTitle: "Lesson 3: Numbers 1-20",
    topic: "Numbers",
    vocabulary: ["one", "two", "three", "five", "ten", "twelve", "twenty"],
    context: {
      durationMinutes: 2,
      situation: "A child counts pencils in a bag.",
      lines: [
        "I have one red pencil.",
        "I have two blue pencils.",
        "Now I have ten pencils.",
      ],
      simpleExplanation: "Use number words to count things around you.",
    },
    grammar: {
      durationMinutes: "5-7",
      concept: "Singular and plural with numbers",
      simpleExplanation:
        "Use singular for one: one book. Use plural for 2 or more: two books.",
      examples: ["one apple", "two apples", "ten books"],
    },
    microPractice: {
      durationMinutes: "2-3",
      exercises: [
        {
          type: "multiple-choice",
          question: "Which word is 12?",
          options: ["twelve", "twenty", "two"],
          correctAnswer: "twelve",
          feedback: "Correct!",
        },
        {
          type: "fill-in-the-blank",
          question: "I have ___ pencils. (2)",
          correctAnswer: "two",
          feedback: "Great number word.",
        },
        {
          type: "multiple-choice",
          question: "Choose plural form.",
          options: ["one book", "three books", "one books"],
          correctAnswer: "three books",
          feedback: "Yes, 3 needs plural.",
        },
      ],
    },
    mainGamePractice: {
      durationMinutes: "10-15",
      exercises: [
        {
          type: "drag-and-drop",
          difficultyOrder: 1,
          question: "Build: 'I have three pens.'",
          tokens: ["I", "have", "pens", "three", "."],
          correctAnswer: "I have three pens.",
          feedback: "Perfect sentence!",
        },
        {
          type: "multiple-choice",
          difficultyOrder: 2,
          question: "Which is correct?",
          correctAnswer: "one cat",
          wrongOptions: ["one cats", "two cat", "ten cat"],
          feedback: "Good grammar choice!",
        },
        {
          type: "listening-selection",
          difficultyOrder: 3,
          question: "Listen and choose the number.",
          audioText: "fifteen",
          correctAnswer: "fifteen",
          wrongOptions: ["fifty", "five", "fourteen"],
          feedback: "Great ears!",
        },
        {
          type: "error-correction",
          difficultyOrder: 4,
          question: "Fix: 'I have one apples.'",
          correctAnswer: "I have one apple.",
          wrongOptions: [
            "I has one apple.",
            "I have one applez.",
            "I have apples one.",
          ],
          feedback: "Exactly! one + singular noun.",
        },
        {
          type: "speed-challenge",
          difficultyOrder: 5,
          question: "Type number word for 20.",
          correctAnswer: "twenty",
          wrongOptions: ["twelve", "two", "ten"],
          timeLimitSec: 7,
          feedback: "Super fast counting!",
        },
      ],
    },
    realLifePractice: {
      mode: "AI/Speaking",
      scenario: "You count items in your school bag.",
      systemQuestions: [
        "How many books do you have?",
        "How many pens do you have?",
        "Say one sentence with number 10.",
      ],
      expectedAnswers: [
        "I have two books.",
        "I have three pens.",
        "I have ten stickers.",
      ],
    },
    rewardSystem: {
      xp: 60,
      streakUpdate: "Streak +1 day",
      motivationalMessage: "Nice! Numbers are now your friends.",
    },
  },
  {
    id: "a1-lesson-04-family",
    lessonTitle: "Lesson 4: My Family",
    topic: "Family Members",
    vocabulary: [
      "mother",
      "father",
      "sister",
      "brother",
      "family",
      "baby",
      "grandma",
    ],
    context: {
      durationMinutes: 2,
      situation: "A child shows a family photo.",
      lines: [
        "This is my mother.",
        "This is my father.",
        "I have one sister.",
        "We are a happy family.",
      ],
      simpleExplanation: "Use family words to talk about people at home.",
    },
    grammar: {
      durationMinutes: "5-7",
      concept: "This is / These are",
      simpleExplanation:
        "Use 'This is' for one person. Use 'These are' for two or more people.",
      examples: [
        "This is my brother.",
        "This is my grandma.",
        "These are my parents.",
      ],
    },
    microPractice: {
      durationMinutes: "2-3",
      exercises: [
        {
          type: "multiple-choice",
          question: "Choose one family word.",
          options: ["sister", "window", "yellow"],
          correctAnswer: "sister",
          feedback: "Correct!",
        },
        {
          type: "fill-in-the-blank",
          question: "___ is my mother.",
          correctAnswer: "This",
          feedback: "Good! One person = This is.",
        },
        {
          type: "multiple-choice",
          question: "Two parents: which is right?",
          options: [
            "This is my parents.",
            "These are my parents.",
            "These is my parents.",
          ],
          correctAnswer: "These are my parents.",
          feedback: "Perfect plural form.",
        },
      ],
    },
    mainGamePractice: {
      durationMinutes: "10-15",
      exercises: [
        {
          type: "drag-and-drop",
          difficultyOrder: 1,
          question: "Build: 'This is my sister.'",
          tokens: ["This", "my", "is", "sister", "."],
          correctAnswer: "This is my sister.",
          feedback: "Great build!",
        },
        {
          type: "multiple-choice",
          difficultyOrder: 2,
          question: "Choose the correct sentence.",
          correctAnswer: "These are my brothers.",
          wrongOptions: [
            "This are my brothers.",
            "These is my brothers.",
            "This is my brothers.",
          ],
          feedback: "Excellent!",
        },
        {
          type: "listening-selection",
          difficultyOrder: 3,
          question: "Listen and select.",
          audioText: "This is my father",
          correctAnswer: "This is my father",
          wrongOptions: [
            "This is my brother",
            "These are my father",
            "That is my father",
          ],
          feedback: "Correct listening!",
        },
        {
          type: "error-correction",
          difficultyOrder: 4,
          question: "Fix: 'These is my sister.'",
          correctAnswer: "This is my sister.",
          wrongOptions: [
            "These are my sister.",
            "This are my sister.",
            "This is my sisters.",
          ],
          feedback: "Exactly! One person needs 'This is'.",
        },
        {
          type: "speed-challenge",
          difficultyOrder: 5,
          question: "Say one quick sentence about your family.",
          correctAnswer: "This is my mother.",
          wrongOptions: [
            "These is my mother.",
            "Mother this is.",
            "This are my mother.",
          ],
          timeLimitSec: 10,
          feedback: "Awesome speed speaking!",
        },
      ],
    },
    realLifePractice: {
      mode: "AI/Speaking",
      scenario: "You show your family photo to a friend.",
      systemQuestions: [
        "Who is this?",
        "How many brothers do you have?",
        "Say one sentence about your family.",
      ],
      expectedAnswers: [
        "This is my father.",
        "I have one brother.",
        "We are a happy family.",
      ],
    },
    rewardSystem: {
      xp: 60,
      streakUpdate: "Streak +1 day",
      motivationalMessage: "Amazing! You can talk about family now.",
    },
  },
  {
    id: "a1-lesson-05-colors",
    lessonTitle: "Lesson 5: Colors Around Me",
    topic: "Colors",
    vocabulary: ["red", "blue", "green", "yellow", "black", "white", "color"],
    context: {
      durationMinutes: 2,
      situation: "A child chooses crayons in class.",
      lines: ["My bag is blue.", "I have a red pen.", "The board is black."],
      simpleExplanation: "Use color words to describe objects.",
    },
    grammar: {
      durationMinutes: "5-7",
      concept: "Adjective before noun",
      simpleExplanation: "Put color before the object: red pen, blue bag.",
      examples: ["a red apple", "a green book", "a white cat"],
    },
    microPractice: {
      durationMinutes: "2-3",
      exercises: [
        {
          type: "multiple-choice",
          question: "Choose a color word.",
          options: ["blue", "teacher", "table"],
          correctAnswer: "blue",
          feedback: "Correct!",
        },
        {
          type: "fill-in-the-blank",
          question: "I have a ___ pen. (qizil)",
          correctAnswer: "red",
          feedback: "Great translation!",
        },
        {
          type: "multiple-choice",
          question: "Which phrase is correct?",
          options: ["bag blue", "blue bag", "bag is blue color bag"],
          correctAnswer: "blue bag",
          feedback: "Yes! adjective comes first.",
        },
      ],
    },
    mainGamePractice: {
      durationMinutes: "10-15",
      exercises: [
        {
          type: "drag-and-drop",
          difficultyOrder: 1,
          question: "Build: 'It is a green book.'",
          tokens: ["It", "is", "a", "green", "book", "."],
          correctAnswer: "It is a green book.",
          feedback: "Perfect sentence!",
        },
        {
          type: "multiple-choice",
          difficultyOrder: 2,
          question: "Choose correct order.",
          correctAnswer: "yellow star",
          wrongOptions: [
            "star yellow",
            "yellow is star",
            "star is yellow color",
          ],
          feedback: "Great word order.",
        },
        {
          type: "listening-selection",
          difficultyOrder: 3,
          question: "Listen and pick the phrase.",
          audioText: "black shoes",
          correctAnswer: "black shoes",
          wrongOptions: ["blue shoes", "black shirt", "white shoes"],
          feedback: "Nice listening detail!",
        },
        {
          type: "error-correction",
          difficultyOrder: 4,
          question: "Fix: 'I have a pen blue.'",
          correctAnswer: "I have a blue pen.",
          wrongOptions: [
            "I have blue a pen.",
            "I have pen is blue.",
            "I am have blue pen.",
          ],
          feedback: "Excellent fix. Color goes before noun.",
        },
        {
          type: "speed-challenge",
          difficultyOrder: 5,
          question: "Type one object with a color.",
          correctAnswer: "red car",
          wrongOptions: ["car red", "red is car", "car is red color"],
          timeLimitSec: 9,
          feedback: "Quick and correct!",
        },
      ],
    },
    realLifePractice: {
      mode: "AI/Speaking",
      scenario: "You describe things in your room.",
      systemQuestions: [
        "What color is your bag?",
        "Say one thing that is white.",
        "Describe your pen.",
      ],
      expectedAnswers: [
        "My bag is blue.",
        "My paper is white.",
        "It is a black pen.",
      ],
    },
    rewardSystem: {
      xp: 65,
      streakUpdate: "Streak +1 day",
      motivationalMessage: "Color master unlocked!",
    },
  },
  {
    id: "a1-lesson-06-daily-routine",
    lessonTitle: "Lesson 6: My Day",
    topic: "Daily Routine",
    vocabulary: ["wake up", "eat", "go", "study", "play", "sleep", "morning"],
    context: {
      durationMinutes: 2,
      situation: "A student talks about a normal day.",
      lines: [
        "I wake up at seven.",
        "I eat breakfast.",
        "I go to school.",
        "I sleep at ten.",
      ],
      simpleExplanation:
        "Use short present simple sentences to tell your routine.",
    },
    grammar: {
      durationMinutes: "5-7",
      concept: "Present simple with I",
      simpleExplanation: "With 'I', use base verb: I wake, I eat, I go.",
      examples: ["I study English.", "I play football.", "I sleep at ten."],
    },
    microPractice: {
      durationMinutes: "2-3",
      exercises: [
        {
          type: "fill-in-the-blank",
          question: "I ___ to school.",
          correctAnswer: "go",
          feedback: "Nice!",
        },
        {
          type: "multiple-choice",
          question: "Choose correct sentence.",
          options: [
            "I eat breakfast.",
            "I eats breakfast.",
            "I am eat breakfast.",
          ],
          correctAnswer: "I eat breakfast.",
          feedback: "Correct present simple with I.",
        },
        {
          type: "fill-in-the-blank",
          question: "I ___ at ten. (sleep)",
          correctAnswer: "sleep",
          feedback: "Great routine sentence.",
        },
      ],
    },
    mainGamePractice: {
      durationMinutes: "10-15",
      exercises: [
        {
          type: "drag-and-drop",
          difficultyOrder: 1,
          question: "Build: 'I wake up at seven.'",
          tokens: ["I", "wake", "up", "at", "seven", "."],
          correctAnswer: "I wake up at seven.",
          feedback: "Great routine order!",
        },
        {
          type: "multiple-choice",
          difficultyOrder: 2,
          question: "Choose correct sentence with I.",
          correctAnswer: "I play after school.",
          wrongOptions: [
            "I plays after school.",
            "I playing after school.",
            "I am plays after school.",
          ],
          feedback: "Correct!",
        },
        {
          type: "listening-selection",
          difficultyOrder: 3,
          question: "Listen and choose sentence.",
          audioText: "I study English in the evening",
          correctAnswer: "I study English in the evening",
          wrongOptions: [
            "I study math in the evening",
            "I studied English in the evening",
            "I am study English in evening",
          ],
          feedback: "Nice listening!",
        },
        {
          type: "error-correction",
          difficultyOrder: 4,
          question: "Fix: 'I goes to school.'",
          correctAnswer: "I go to school.",
          wrongOptions: [
            "I going to school.",
            "I am go to school.",
            "I to school go.",
          ],
          feedback: "Exactly. With I, use base verb.",
        },
        {
          type: "speed-challenge",
          difficultyOrder: 5,
          question: "In 9 seconds, write one routine sentence.",
          correctAnswer: "I eat breakfast.",
          wrongOptions: [
            "I eats breakfast.",
            "I am eat breakfast.",
            "Eat I breakfast.",
          ],
          timeLimitSec: 9,
          feedback: "Great speed and grammar!",
        },
      ],
    },
    realLifePractice: {
      mode: "AI/Speaking",
      scenario: "You explain your school day to a new friend.",
      systemQuestions: [
        "What time do you wake up?",
        "What do you do in the morning?",
        "What do you do at night?",
      ],
      expectedAnswers: [
        "I wake up at seven.",
        "I eat breakfast.",
        "I sleep at ten.",
      ],
    },
    rewardSystem: {
      xp: 70,
      streakUpdate: "Streak +1 day",
      motivationalMessage: "Excellent! Your daily English is getting strong.",
    },
  },
  {
    id: "a1-lesson-07-food",
    lessonTitle: "Lesson 7: Food and Drink",
    topic: "Food",
    vocabulary: ["apple", "bread", "rice", "water", "milk", "juice", "hungry"],
    context: {
      durationMinutes: 2,
      situation: "Two friends choose lunch.",
      lines: ["I am hungry.", "I want bread and soup.", "I drink water."],
      simpleExplanation: "Use simple food words to say what you want or drink.",
    },
    grammar: {
      durationMinutes: "5-7",
      concept: "I want + noun",
      simpleExplanation: "Use 'I want' to say what you need: I want water.",
      examples: ["I want an apple.", "I want rice.", "I want milk."],
    },
    microPractice: {
      durationMinutes: "2-3",
      exercises: [
        {
          type: "multiple-choice",
          question: "Choose a drink.",
          options: ["water", "bread", "egg"],
          correctAnswer: "water",
          feedback: "Good choice!",
        },
        {
          type: "fill-in-the-blank",
          question: "I ___ milk.",
          correctAnswer: "want",
          feedback: "Nice pattern: I want + noun.",
        },
        {
          type: "multiple-choice",
          question: "Which sentence is correct?",
          options: ["I want apple.", "I want an apple.", "I apple want."],
          correctAnswer: "I want an apple.",
          feedback: "Correct article usage.",
        },
      ],
    },
    mainGamePractice: {
      durationMinutes: "10-15",
      exercises: [
        {
          type: "drag-and-drop",
          difficultyOrder: 1,
          question: "Build: 'I want water.'",
          tokens: ["I", "want", "water", "."],
          correctAnswer: "I want water.",
          feedback: "Perfect!",
        },
        {
          type: "multiple-choice",
          difficultyOrder: 2,
          question: "Choose the correct lunch sentence.",
          correctAnswer: "I want bread and rice.",
          wrongOptions: [
            "I want breads and rice.",
            "I bread want and rice.",
            "I wants bread and rice.",
          ],
          feedback: "Great food sentence!",
        },
        {
          type: "listening-selection",
          difficultyOrder: 3,
          question: "Listen and select what you hear.",
          audioText: "I drink juice",
          correctAnswer: "I drink juice",
          wrongOptions: ["I drink milk", "I eat juice", "I am drink juice"],
          feedback: "Correct listening!",
        },
        {
          type: "error-correction",
          difficultyOrder: 4,
          question: "Fix: 'I wants water.'",
          correctAnswer: "I want water.",
          wrongOptions: [
            "I wanted water.",
            "I am want water.",
            "I want waters.",
          ],
          feedback: "Exactly! 'I want' is correct.",
        },
        {
          type: "speed-challenge",
          difficultyOrder: 5,
          question: "Fast! Ask for a drink.",
          correctAnswer: "I want water.",
          wrongOptions: ["Want I water.", "I wants water.", "I water."],
          timeLimitSec: 8,
          feedback: "Nice and quick request!",
        },
      ],
    },
    realLifePractice: {
      mode: "AI/Speaking",
      scenario: "You order simple food at a school cafe.",
      systemQuestions: [
        "Are you hungry?",
        "What do you want to eat?",
        "What do you want to drink?",
      ],
      expectedAnswers: ["Yes, I am hungry.", "I want rice.", "I want water."],
    },
    rewardSystem: {
      xp: 70,
      streakUpdate: "Streak +1 day",
      motivationalMessage: "Tasty progress! You can ask for food in English.",
    },
  },
  {
    id: "a1-lesson-08-classroom",
    lessonTitle: "Lesson 8: In the Classroom",
    topic: "Classroom Objects",
    vocabulary: ["book", "pen", "pencil", "bag", "desk", "chair", "board"],
    context: {
      durationMinutes: 2,
      situation: "Students prepare for class.",
      lines: [
        "My book is on the desk.",
        "I have a blue pen.",
        "The teacher writes on the board.",
      ],
      simpleExplanation: "Use classroom words every day at school.",
    },
    grammar: {
      durationMinutes: "5-7",
      concept: "There is / There are",
      simpleExplanation:
        "Use 'There is' for one thing. Use 'There are' for many things.",
      examples: [
        "There is a book on the desk.",
        "There are two pens in my bag.",
        "There is one chair.",
      ],
    },
    microPractice: {
      durationMinutes: "2-3",
      exercises: [
        {
          type: "multiple-choice",
          question: "Choose classroom object.",
          options: ["pencil", "banana", "shoe"],
          correctAnswer: "pencil",
          feedback: "Correct!",
        },
        {
          type: "fill-in-the-blank",
          question: "There ___ a book.",
          correctAnswer: "is",
          feedback: "Great! one object = is.",
        },
        {
          type: "fill-in-the-blank",
          question: "There ___ three pens.",
          correctAnswer: "are",
          feedback: "Yes! many objects = are.",
        },
      ],
    },
    mainGamePractice: {
      durationMinutes: "10-15",
      exercises: [
        {
          type: "drag-and-drop",
          difficultyOrder: 1,
          question: "Build: 'There is a bag.'",
          tokens: ["There", "is", "a", "bag", "."],
          correctAnswer: "There is a bag.",
          feedback: "Perfect!",
        },
        {
          type: "multiple-choice",
          difficultyOrder: 2,
          question: "Pick correct sentence.",
          correctAnswer: "There are two chairs.",
          wrongOptions: [
            "There is two chairs.",
            "There are one chair.",
            "There is chairs two.",
          ],
          feedback: "Correct plural usage!",
        },
        {
          type: "listening-selection",
          difficultyOrder: 3,
          question: "Listen and choose.",
          audioText: "There is a pen on the desk",
          correctAnswer: "There is a pen on the desk",
          wrongOptions: [
            "There are pens on the desk",
            "There is a bag on the desk",
            "There is pen desk",
          ],
          feedback: "Great listening!",
        },
        {
          type: "error-correction",
          difficultyOrder: 4,
          question: "Fix: 'There are a book.'",
          correctAnswer: "There is a book.",
          wrongOptions: [
            "There are one book.",
            "There is books.",
            "There book is.",
          ],
          feedback: "Exactly! One object needs 'is'.",
        },
        {
          type: "speed-challenge",
          difficultyOrder: 5,
          question: "Write a fast sentence with 'There are'.",
          correctAnswer: "There are two pens.",
          wrongOptions: [
            "There is two pens.",
            "There are pen two.",
            "There two pens are.",
          ],
          timeLimitSec: 10,
          feedback: "Nice quick grammar!",
        },
      ],
    },
    realLifePractice: {
      mode: "AI/Speaking",
      scenario: "You describe your desk to your teacher.",
      systemQuestions: [
        "What is on your desk?",
        "How many pens do you have?",
        "Is there a book in your bag?",
      ],
      expectedAnswers: [
        "There is a book on my desk.",
        "There are two pens.",
        "Yes, there is a book in my bag.",
      ],
    },
    rewardSystem: {
      xp: 75,
      streakUpdate: "Streak +1 day",
      motivationalMessage: "Classroom champion!",
    },
  },
  {
    id: "a1-lesson-09-time",
    lessonTitle: "Lesson 9: What Time Is It?",
    topic: "Time",
    vocabulary: [
      "time",
      "o'clock",
      "morning",
      "afternoon",
      "evening",
      "late",
      "early",
    ],
    context: {
      durationMinutes: 2,
      situation: "A student checks time before class.",
      lines: [
        "It is seven o'clock.",
        "Class starts at eight.",
        "I am not late.",
      ],
      simpleExplanation: "Use time phrases to talk about your day schedule.",
    },
    grammar: {
      durationMinutes: "5-7",
      concept: "It is ... o'clock",
      simpleExplanation: "Use 'It is + number + o'clock' for full hours.",
      examples: [
        "It is six o'clock.",
        "It is nine o'clock.",
        "It is one o'clock.",
      ],
    },
    microPractice: {
      durationMinutes: "2-3",
      exercises: [
        {
          type: "fill-in-the-blank",
          question: "It is five ___.",
          correctAnswer: "o'clock",
          feedback: "Great!",
        },
        {
          type: "multiple-choice",
          question: "Choose correct sentence.",
          options: [
            "It is seven o'clock.",
            "Is seven o'clock.",
            "It seven o'clock.",
          ],
          correctAnswer: "It is seven o'clock.",
          feedback: "Correct full form.",
        },
        {
          type: "multiple-choice",
          question: "Morning time choice:",
          options: [
            "It is 8 o'clock.",
            "I am 8 o'clock.",
            "There are 8 o'clock.",
          ],
          correctAnswer: "It is 8 o'clock.",
          feedback: "Nice!",
        },
      ],
    },
    mainGamePractice: {
      durationMinutes: "10-15",
      exercises: [
        {
          type: "drag-and-drop",
          difficultyOrder: 1,
          question: "Build: 'It is ten o'clock.'",
          tokens: ["It", "is", "ten", "o'clock", "."],
          correctAnswer: "It is ten o'clock.",
          feedback: "Excellent!",
        },
        {
          type: "multiple-choice",
          difficultyOrder: 2,
          question: "Choose the correct time sentence.",
          correctAnswer: "It is three o'clock.",
          wrongOptions: [
            "It three o'clock.",
            "Is three o'clock.",
            "There is three o'clock.",
          ],
          feedback: "Great grammar!",
        },
        {
          type: "listening-selection",
          difficultyOrder: 3,
          question: "Listen and choose the time.",
          audioText: "It is four o'clock",
          correctAnswer: "It is four o'clock",
          wrongOptions: ["It is five o'clock", "It is four", "It four o'clock"],
          feedback: "You heard it right!",
        },
        {
          type: "error-correction",
          difficultyOrder: 4,
          question: "Fix: 'It are six o'clock.'",
          correctAnswer: "It is six o'clock.",
          wrongOptions: [
            "It six o'clock is.",
            "It am six o'clock.",
            "It is six clock.",
          ],
          feedback: "Correct! It + is.",
        },
        {
          type: "speed-challenge",
          difficultyOrder: 5,
          question: "Type a time sentence in 8 seconds.",
          correctAnswer: "It is two o'clock.",
          wrongOptions: [
            "It two o'clock.",
            "Is two o'clock.",
            "It are two o'clock.",
          ],
          timeLimitSec: 8,
          feedback: "Time pro!",
        },
      ],
    },
    realLifePractice: {
      mode: "AI/Speaking",
      scenario: "You talk about your school schedule.",
      systemQuestions: [
        "What time is it now?",
        "What time does your class start?",
        "Say one sentence with o'clock.",
      ],
      expectedAnswers: [
        "It is eight o'clock.",
        "My class starts at nine o'clock.",
        "It is six o'clock.",
      ],
    },
    rewardSystem: {
      xp: 75,
      streakUpdate: "Streak +1 day",
      motivationalMessage: "Excellent timing!",
    },
  },
  {
    id: "a1-lesson-10-places",
    lessonTitle: "Lesson 10: Where Is It?",
    topic: "Places and Directions",
    vocabulary: ["here", "there", "left", "right", "near", "school", "home"],
    context: {
      durationMinutes: 2,
      situation: "A child asks for help to find the library.",
      lines: [
        "Where is the library?",
        "It is near the school.",
        "Go left, then go right.",
      ],
      simpleExplanation: "Use simple place words to ask and give directions.",
    },
    grammar: {
      durationMinutes: "5-7",
      concept: "Where is ...? / It is ...",
      simpleExplanation:
        "Ask with 'Where is ...?' and answer with 'It is ...'.",
      examples: [
        "Where is my bag? It is here.",
        "Where is the park? It is near the school.",
        "Where is home? It is there.",
      ],
    },
    microPractice: {
      durationMinutes: "2-3",
      exercises: [
        {
          type: "multiple-choice",
          question: "Choose direction word.",
          options: ["left", "apple", "teacher"],
          correctAnswer: "left",
          feedback: "Correct!",
        },
        {
          type: "fill-in-the-blank",
          question: "Where ___ the school?",
          correctAnswer: "is",
          feedback: "Great question form.",
        },
        {
          type: "fill-in-the-blank",
          question: "It is ___ the park. (yaqinida)",
          correctAnswer: "near",
          feedback: "Good location word!",
        },
      ],
    },
    mainGamePractice: {
      durationMinutes: "10-15",
      exercises: [
        {
          type: "drag-and-drop",
          difficultyOrder: 1,
          question: "Build: 'It is near the school.'",
          tokens: ["It", "is", "near", "the", "school", "."],
          correctAnswer: "It is near the school.",
          feedback: "Nice location sentence!",
        },
        {
          type: "multiple-choice",
          difficultyOrder: 2,
          question: "Choose the correct question.",
          correctAnswer: "Where is the bank?",
          wrongOptions: [
            "Where the bank is?",
            "Is where the bank?",
            "Where are the bank?",
          ],
          feedback: "Great question form!",
        },
        {
          type: "listening-selection",
          difficultyOrder: 3,
          question: "Listen and pick what you hear.",
          audioText: "Go left",
          correctAnswer: "Go left",
          wrongOptions: ["Go right", "Turn back", "Left go is"],
          feedback: "Excellent listening!",
        },
        {
          type: "error-correction",
          difficultyOrder: 4,
          question: "Fix: 'Where are the bus stop?'",
          correctAnswer: "Where is the bus stop?",
          wrongOptions: [
            "Where is bus stop the?",
            "Where are bus stop?",
            "Where the bus stop is?",
          ],
          feedback: "Correct! singular place = is.",
        },
        {
          type: "speed-challenge",
          difficultyOrder: 5,
          question: "Fast answer: Where is your home?",
          correctAnswer: "It is near the school.",
          wrongOptions: [
            "Near school it.",
            "It are near school.",
            "Is near school.",
          ],
          timeLimitSec: 10,
          feedback: "Great direction speaking!",
        },
      ],
    },
    realLifePractice: {
      mode: "AI/Speaking",
      scenario: "You ask and give simple directions in your town.",
      systemQuestions: [
        "Where is the school?",
        "Tell me one direction with left or right.",
        "Where is your home?",
      ],
      expectedAnswers: [
        "It is near the park.",
        "Go right.",
        "It is near the school.",
      ],
    },
    rewardSystem: {
      xp: 80,
      streakUpdate: "Streak +1 day",
      motivationalMessage: "Legend! You finished 10 A1 core lessons.",
    },
  },
];

export function getA1GamifiedLessonById(id: string) {
  return A1_GAMIFIED_LESSONS.find((lesson) => lesson.id === id);
}

export interface LearningCompanion {
  id: string;
  name: string;
  emoji: string;
  colorToken: string;
  animationStyle: "bounce" | "float" | "pulse" | "wiggle";
  introLine: string;
  cheerLines: string[];
  specialtyTopics: string[];
}

export interface DuolingoStylePathLesson extends A1GamifiedLesson {
  lessonNumber: number;
  companionId: string;
  companionLine: string;
  difficultyBand: "starter" | "rising" | "confident" | "mastery";
  progressPercent: number;
  unlocks: string[];
}

export const LEARNING_COMPANIONS: LearningCompanion[] = [
  {
    id: "kumi-spark",
    name: "Spark",
    emoji: "🦉",
    colorToken: "kumi-green",
    animationStyle: "bounce",
    introLine: "Hi! I train your first words.",
    cheerLines: ["Nice start!", "Keep going!", "You can do this!"],
    specialtyTopics: ["Greetings", "Self Introduction", "Numbers"],
  },
  {
    id: "kumi-luna",
    name: "Luna",
    emoji: "🐼",
    colorToken: "kumi-blue",
    animationStyle: "float",
    introLine: "Let us build clean English sentences.",
    cheerLines: ["Great sentence!", "Super focus!", "You sound great!"],
    specialtyTopics: ["Family Members", "Colors", "Food"],
  },
  {
    id: "kumi-rio",
    name: "Rio",
    emoji: "🦊",
    colorToken: "kumi-yellow",
    animationStyle: "pulse",
    introLine: "Fast games and quick wins are here.",
    cheerLines: ["Speed bonus!", "Combo unlocked!", "You are on fire!"],
    specialtyTopics: ["Daily Routine", "Classroom Objects", "Time"],
  },
  {
    id: "kumi-zen",
    name: "Zen",
    emoji: "🐯",
    colorToken: "kumi-purple",
    animationStyle: "wiggle",
    introLine: "I help you speak in real life.",
    cheerLines: ["Smooth speaking!", "Clear answer!", "Amazing progress!"],
    specialtyTopics: ["Places and Directions", "Speaking", "Review"],
  },
];

function slugifyTopic(topic: string) {
  return topic
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function toDifficultyBand(
  lessonNumber: number,
): DuolingoStylePathLesson["difficultyBand"] {
  if (lessonNumber <= 24) return "starter";
  if (lessonNumber <= 49) return "rising";
  if (lessonNumber <= 79) return "confident";
  return "mastery";
}

function getCompanionForLesson(topic: string, lessonNumber: number) {
  const byTopic = LEARNING_COMPANIONS.find((companion) =>
    companion.specialtyTopics.includes(topic),
  );
  if (byTopic) return byTopic;
  return LEARNING_COMPANIONS[lessonNumber % LEARNING_COMPANIONS.length];
}

function getUnlocks(lessonNumber: number) {
  const unlocks: string[] = [];
  if (lessonNumber > 0 && lessonNumber % 5 === 0) {
    unlocks.push("bonus-chest");
  }
  if (lessonNumber > 0 && lessonNumber % 10 === 0) {
    unlocks.push("character-emote");
  }
  if (lessonNumber > 0 && lessonNumber % 20 === 0) {
    unlocks.push("boss-lesson");
  }
  if (lessonNumber === 100) {
    unlocks.push("a1-legend-crown");
  }
  return unlocks;
}

function buildDuolingoStylePathLesson(
  lessonNumber: number,
): DuolingoStylePathLesson {
  const safeLessonNumber = Math.max(0, Math.min(100, Math.floor(lessonNumber)));
  const base =
    A1_GAMIFIED_LESSONS[safeLessonNumber % A1_GAMIFIED_LESSONS.length];
  const cleanTitle = base.lessonTitle.replace(/^Lesson\s+\d+\s*:\s*/i, "");
  const companion = getCompanionForLesson(base.topic, safeLessonNumber);
  const xp = Math.min(
    200,
    base.rewardSystem.xp + Math.floor(safeLessonNumber / 5) * 3,
  );
  const progressPercent = safeLessonNumber;

  return {
    ...base,
    id: `a1-path-${safeLessonNumber.toString().padStart(3, "0")}-${slugifyTopic(base.topic)}`,
    lessonTitle: `Level ${safeLessonNumber}: ${cleanTitle}`,
    lessonNumber: safeLessonNumber,
    companionId: companion.id,
    companionLine:
      companion.cheerLines[safeLessonNumber % companion.cheerLines.length] ??
      companion.introLine,
    difficultyBand: toDifficultyBand(safeLessonNumber),
    progressPercent,
    rewardSystem: {
      ...base.rewardSystem,
      xp,
      streakUpdate: `Streak +1 day (Level ${safeLessonNumber})`,
      motivationalMessage: `${companion.emoji} ${companion.name}: ${
        companion.cheerLines[safeLessonNumber % companion.cheerLines.length]
      }`,
    },
    unlocks: getUnlocks(safeLessonNumber),
  };
}

export const DUOLINGO_STYLE_A1_PATH_0_TO_100: DuolingoStylePathLesson[] =
  Array.from({ length: 101 }, (_, lessonNumber) =>
    buildDuolingoStylePathLesson(lessonNumber),
  );

export function getDuolingoStylePathLesson(lessonNumber: number) {
  const safeLessonNumber = Math.max(0, Math.min(100, Math.floor(lessonNumber)));
  return DUOLINGO_STYLE_A1_PATH_0_TO_100[safeLessonNumber];
}

export function getDuolingoStylePathRange(start: number, end: number) {
  const safeStart = Math.max(0, Math.min(100, Math.floor(start)));
  const safeEnd = Math.max(0, Math.min(100, Math.floor(end)));
  const from = Math.min(safeStart, safeEnd);
  const to = Math.max(safeStart, safeEnd);
  return DUOLINGO_STYLE_A1_PATH_0_TO_100.slice(from, to + 1);
}
