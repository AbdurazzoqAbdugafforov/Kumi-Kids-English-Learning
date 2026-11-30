export interface CurriculumExerciseQuestion {
  question: string;
  answer: string;
}

export interface CurriculumExercise {
  title: string;
  instruction: string;
  questions: CurriculumExerciseQuestion[];
}

export interface CurriculumUnit {
  unit: number;
  title: string;
  objectives: string[];
  vocabulary: { word: string; hint: string }[];
  grammar: { point: string; explanation: string; examples: string[] }[];
  materials: string[];
  flow: {
    warmUp: string;
    presentation: string;
    practice: string[];
    funTask: string;
    wrapUp: string;
  };
  exercises: CurriculumExercise[];
  homework: string[];
  assessment: string;
}

export const CURRICULUM_LEVEL = "A1";

export const KIDS_CURRICULUM_UNITS: CurriculumUnit[] = [
  {
    unit: 1,
    title: "Hello Friends! 👋",
    objectives: [
      "Say hello and goodbye politely.",
      "Introduce name and age.",
      "Ask simple questions: What is your name? How old are you?",
      "Understand classroom greetings in short dialogs.",
      "Build confidence speaking in front of classmates.",
    ],
    vocabulary: [
      { word: "hello", hint: "friendly greeting with a wave" },
      { word: "hi", hint: "short greeting for friends" },
      { word: "goodbye", hint: "say this when leaving" },
      { word: "name", hint: "what people call you" },
      { word: "age", hint: "how many years old" },
      { word: "I am", hint: "use to introduce yourself" },
      { word: "my", hint: "shows something belongs to me" },
      { word: "friend", hint: "someone you like and play with" },
      { word: "teacher", hint: "person who helps you learn" },
      { word: "class", hint: "students learning together" },
    ],
    grammar: [
      {
        point: "Be verb: I am / You are",
        explanation: "Use I am for yourself and You are for your friend.",
        examples: ["I am Ali.", "You are my friend."],
      },
      {
        point: "Wh- questions: What / How old",
        explanation: "Use What for name and How old for age.",
        examples: [
          "What is your name?",
          "How old are you?",
          "I am 8 years old.",
        ],
      },
    ],
    materials: [
      "Name flashcards with cartoon avatars",
      "Greeting song video idea: Hello Song for Kids",
      "Printable 'Find a Friend' worksheet",
      "Mini whiteboards and markers",
      "Emoji stickers 😀✨",
    ],
    flow: {
      warmUp:
        "Greeting circle: throw a soft ball and say 'Hello, I am ___'. (5 min)",
      presentation:
        "Teacher models mini-dialog with puppet: name + age + goodbye. (10 min)",
      practice: [
        "Speaking pairs: ask and answer name/age.",
        "Listening: tick the name you hear from 4 options.",
        "Reading: match short greeting lines to pictures.",
        "Writing: complete 'I am ___. I am ___ years old.'",
      ],
      funTask:
        "Role-play 'New student in class' + greeting song with actions. (15 min)",
      wrapUp:
        "Exit ticket: each child says one full introduction sentence. (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: Match",
        instruction: "Match the words to meanings.",
        questions: [
          { question: "hello", answer: "a greeting" },
          { question: "goodbye", answer: "leaving word" },
          { question: "friend", answer: "someone you like" },
        ],
      },
      {
        title: "Exercise 2: Fill in",
        instruction: "Complete the sentence.",
        questions: [
          { question: "I ___ Sara.", answer: "am" },
          { question: "___ is your name?", answer: "What" },
          { question: "How old ___ you?", answer: "are" },
        ],
      },
      {
        title: "Exercise 3: Short dialog",
        instruction: "Write a 2-line introduction.",
        questions: [
          {
            question: "Line 1",
            answer: "Hello! My name is (student answer).",
          },
          { question: "Line 2", answer: "I am (age) years old." },
        ],
      },
    ],
    homework: [
      "Record a 20-second voice intro at home.",
      "Draw yourself and write 2 sentences: name + age.",
    ],
    assessment:
      "Teacher checklist: can greet, can ask name, can answer age (Yes/Almost/Not yet).",
  },
  {
    unit: 2,
    title: "My School World 🎒",
    objectives: [
      "Name common classroom objects.",
      "Use this is / these are.",
      "Follow simple classroom instructions.",
      "Ask for items politely.",
    ],
    vocabulary: [
      { word: "book", hint: "you read it" },
      { word: "pen", hint: "you write with it" },
      { word: "pencil", hint: "gray writing tool" },
      { word: "eraser", hint: "remove pencil marks" },
      { word: "bag", hint: "you carry school things" },
      { word: "desk", hint: "table for studying" },
      { word: "chair", hint: "you sit on it" },
      { word: "board", hint: "teacher writes here" },
      { word: "open", hint: "not closed" },
      { word: "close", hint: "shut something" },
      { word: "please", hint: "polite magic word" },
    ],
    grammar: [
      {
        point: "This is / These are",
        explanation: "Use this is for one thing and these are for many things.",
        examples: ["This is a book.", "These are pencils."],
      },
      {
        point: "Imperatives",
        explanation: "Use short action words for instructions.",
        examples: ["Open your book.", "Close the door."],
      },
    ],
    materials: [
      "Real classroom objects",
      "Picture flashcards",
      "Classroom scavenger hunt printable",
      "Action song idea: 'Open Shut Them'",
    ],
    flow: {
      warmUp: "Mime game: guess the school item. (5 min)",
      presentation: "Show and say: this is... these are... (10 min)",
      practice: [
        "Speaking: pair quiz with object cards.",
        "Listening: follow teacher commands.",
        "Reading: label a classroom picture.",
        "Writing: write 5 item names.",
      ],
      funTask: "Classroom treasure hunt in teams. (15 min)",
      wrapUp: "Quick chant: This is my book! These are my pens! (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: Choose",
        instruction: "Circle the correct word.",
        questions: [
          { question: "(This/These) is a bag.", answer: "This" },
          { question: "(This/These) are books.", answer: "These" },
          { question: "Open your (desk/book).", answer: "book" },
        ],
      },
      {
        title: "Exercise 2: Match picture-word",
        instruction: "Match each item to the word.",
        questions: [
          { question: "✏️", answer: "pencil" },
          { question: "🪑", answer: "chair" },
          { question: "📖", answer: "book" },
        ],
      },
      {
        title: "Exercise 3: Write",
        instruction: "Write two sentences.",
        questions: [
          { question: "One thing", answer: "This is a pen." },
          { question: "Many things", answer: "These are erasers." },
        ],
      },
    ],
    homework: [
      "Take or draw a picture of your desk and label 5 items.",
      "Teach one family member: this is / these are.",
    ],
    assessment:
      "Mini oral check: student names 4 objects and uses one this/these sentence correctly.",
  },
  {
    unit: 3,
    title: "Color Splash Adventure 🌈",
    objectives: [
      "Say and recognize basic colors.",
      "Describe objects with color adjectives.",
      "Ask and answer: What color is it?",
      "Read and write short color phrases.",
    ],
    vocabulary: [
      { word: "red", hint: "color of an apple" },
      { word: "blue", hint: "color of the sky" },
      { word: "green", hint: "color of grass" },
      { word: "yellow", hint: "color of the sun" },
      { word: "black", hint: "very dark color" },
      { word: "white", hint: "color of milk" },
      { word: "pink", hint: "light red" },
      { word: "purple", hint: "mix of red and blue" },
      { word: "brown", hint: "color of chocolate" },
      { word: "orange", hint: "fruit color" },
    ],
    grammar: [
      {
        point: "Adjective before noun",
        explanation: "Color word comes before thing word.",
        examples: ["a red ball", "a blue bag"],
      },
      {
        point: "What color is it?",
        explanation: "Ask color with this question.",
        examples: ["What color is it? It is green."],
      },
    ],
    materials: [
      "Color cards + crayons",
      "Rainbow song idea",
      "Color-by-number printable",
      "Toy objects in different colors",
    ],
    flow: {
      warmUp: "Color dance: touch something teacher says. (5 min)",
      presentation: "Introduce color cards with gestures. (10 min)",
      practice: [
        "Speaking: What color is it? pair work.",
        "Listening: color dictation (color the shape).",
        "Reading: short phrase cards.",
        "Writing: complete 'It is ___.'",
      ],
      funTask: "Rainbow craft and label colors. (15 min)",
      wrapUp: "Fast quiz with mini-whiteboards. (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: Fill",
        instruction: "Write the missing color.",
        questions: [
          { question: "The sky is ___.", answer: "blue" },
          { question: "Grass is ___.", answer: "green" },
          { question: "The sun is ___.", answer: "yellow" },
        ],
      },
      {
        title: "Exercise 2: Order words",
        instruction: "Put words in the correct order.",
        questions: [
          { question: "ball / red / a", answer: "a red ball" },
          { question: "bag / pink / a", answer: "a pink bag" },
        ],
      },
      {
        title: "Exercise 3: Q&A",
        instruction: "Answer the question.",
        questions: [
          { question: "What color is milk?", answer: "It is white." },
          { question: "What color is chocolate?", answer: "It is brown." },
        ],
      },
    ],
    homework: [
      "Color scavenger hunt: find 7 colors at home.",
      "Draw 5 objects and write color phrases.",
    ],
    assessment:
      "Teacher points to objects; student says full sentence with color adjective.",
  },
  {
    unit: 4,
    title: "Numbers Mission 1-100 🔢",
    objectives: [
      "Count 1-100 with support.",
      "Say age, numbers, and simple quantities.",
      "Use there is / there are with numbers.",
      "Read simple number sentences.",
    ],
    vocabulary: [
      { word: "one to twenty", hint: "basic counting numbers" },
      { word: "thirty", hint: "3 tens" },
      { word: "forty", hint: "4 tens" },
      { word: "fifty", hint: "5 tens" },
      { word: "sixty", hint: "6 tens" },
      { word: "seventy", hint: "7 tens" },
      { word: "eighty", hint: "8 tens" },
      { word: "ninety", hint: "9 tens" },
      { word: "hundred", hint: "100" },
      { word: "how many", hint: "question for quantity" },
    ],
    grammar: [
      {
        point: "There is / There are",
        explanation: "Use there is for one, there are for many.",
        examples: ["There is 1 cat.", "There are 5 stars."],
      },
      {
        point: "How many...?",
        explanation: "Ask about number of things.",
        examples: ["How many pencils are there?"],
      },
    ],
    materials: [
      "Number cards 1-100",
      "Dice and counters",
      "Count-and-color worksheet",
      "Counting song idea",
    ],
    flow: {
      warmUp: "Clap count game in circle. (5 min)",
      presentation: "Build tens with cards and chant. (10 min)",
      practice: [
        "Speaking: say mystery numbers.",
        "Listening: write the number you hear.",
        "Reading: match numerals to words.",
        "Writing: complete number patterns.",
      ],
      funTask: "Board race: team number ladder challenge. (15 min)",
      wrapUp: "Quick count quiz 10 random numbers. (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: Write number words",
        instruction: "Write the word.",
        questions: [
          { question: "30", answer: "thirty" },
          { question: "70", answer: "seventy" },
          { question: "100", answer: "one hundred" },
        ],
      },
      {
        title: "Exercise 2: Choose",
        instruction: "Choose is/are.",
        questions: [
          { question: "There ___ 1 dog.", answer: "is" },
          { question: "There ___ 8 books.", answer: "are" },
          { question: "How many stars ___ there?", answer: "are" },
        ],
      },
      {
        title: "Exercise 3: Count and write",
        instruction: "Look at picture and answer.",
        questions: [
          { question: "How many apples?", answer: "There are 6 apples." },
          { question: "How many birds?", answer: "There are 3 birds." },
        ],
      },
    ],
    homework: [
      "Practice counting by tens with family.",
      "Write 10 numbers in words from 21-100.",
    ],
    assessment:
      "Speed check: student reads 8 random numbers and answers one how many question.",
  },
  {
    unit: 5,
    title: "Family Tree Quest 👨‍👩‍👧‍👦",
    objectives: [
      "Name family members.",
      "Use have/has got in simple sentences.",
      "Describe family with age and relation.",
      "Ask Who is this? and answer clearly.",
    ],
    vocabulary: [
      { word: "mother", hint: "female parent" },
      { word: "father", hint: "male parent" },
      { word: "sister", hint: "girl sibling" },
      { word: "brother", hint: "boy sibling" },
      { word: "grandmother", hint: "mother of your parent" },
      { word: "grandfather", hint: "father of your parent" },
      { word: "baby", hint: "very young child" },
      { word: "family", hint: "people in your home group" },
      { word: "love", hint: "strong caring feeling" },
      { word: "home", hint: "where your family lives" },
    ],
    grammar: [
      {
        point: "Have got / Has got",
        explanation: "Use have got with I/you/we/they and has got with he/she.",
        examples: ["I have got a sister.", "She has got a baby brother."],
      },
      {
        point: "Who is this?",
        explanation: "Use this question to ask about a person in a photo.",
        examples: ["Who is this? This is my grandmother."],
      },
    ],
    materials: [
      "Family photo or cartoon cards",
      "Family tree printable",
      "Song idea: Finger Family",
      "Color pencils and glue",
    ],
    flow: {
      warmUp: "Point-and-say family charades. (5 min)",
      presentation: "Introduce family tree vocabulary. (10 min)",
      practice: [
        "Speaking: present your mini family tree.",
        "Listening: identify person from short audio clues.",
        "Reading: simple family descriptions.",
        "Writing: 4 sentences about family.",
      ],
      funTask: "Create paper family tree poster. (15 min)",
      wrapUp: "Gallery walk and one compliment each. (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: Fill has/have",
        instruction: "Complete sentences.",
        questions: [
          { question: "She ___ got a sister.", answer: "has" },
          { question: "I ___ got two brothers.", answer: "have" },
          { question: "They ___ got a baby.", answer: "have" },
        ],
      },
      {
        title: "Exercise 2: Match relation",
        instruction: "Match words to meaning.",
        questions: [
          { question: "mother", answer: "female parent" },
          { question: "grandfather", answer: "father of your parent" },
          { question: "brother", answer: "boy sibling" },
        ],
      },
      {
        title: "Exercise 3: Q&A",
        instruction: "Answer short questions.",
        questions: [
          {
            question: "Who is this? (mom picture)",
            answer: "This is my mother.",
          },
          {
            question: "Have you got a sister?",
            answer: "Yes, I have. / No, I haven't.",
          },
        ],
      },
    ],
    homework: [
      "Interview a family member: name + age.",
      "Complete your family tree with 6 labels.",
    ],
    assessment:
      "Student introduces 3 family members using has/have got correctly.",
  },
  {
    unit: 6,
    title: "Animal Safari Time 🦁",
    objectives: [
      "Name wild and farm animals.",
      "Describe animals with can/can't.",
      "Use adjectives big/small/fast/slow.",
      "Understand short animal fact cards.",
    ],
    vocabulary: [
      { word: "lion", hint: "big wild cat" },
      { word: "elephant", hint: "very big animal with trunk" },
      { word: "monkey", hint: "climbs trees" },
      { word: "zebra", hint: "black and white stripes" },
      { word: "giraffe", hint: "long neck animal" },
      { word: "cow", hint: "farm animal gives milk" },
      { word: "chicken", hint: "farm bird" },
      { word: "run", hint: "move fast with legs" },
      { word: "fly", hint: "move in the sky" },
      { word: "swim", hint: "move in water" },
      { word: "fast", hint: "quick" },
      { word: "slow", hint: "not quick" },
    ],
    grammar: [
      {
        point: "Can / Can't",
        explanation: "Use can for ability and can't for no ability.",
        examples: ["A bird can fly.", "A fish can't run."],
      },
      {
        point: "It is + adjective",
        explanation: "Describe one animal with it is.",
        examples: ["It is big.", "It is very fast."],
      },
    ],
    materials: [
      "Animal flashcards or toy animals",
      "Animal sounds audio",
      "Safari map printable",
      "Song idea: Old MacDonald + wild animal remix",
    ],
    flow: {
      warmUp: "Guess the animal by sound. (5 min)",
      presentation: "Animal vocab + can/can't with gestures. (10 min)",
      practice: [
        "Speaking: describe 1 mystery animal.",
        "Listening: choose correct animal picture.",
        "Reading: short fact cards.",
        "Writing: 3 can/can't sentences.",
      ],
      funTask: "Safari role-play: zoo guide and visitors. (15 min)",
      wrapUp: "Thumbs up/down can or can't game. (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: True/False",
        instruction: "Write T or F.",
        questions: [
          { question: "A fish can fly.", answer: "F" },
          { question: "A monkey can climb.", answer: "T" },
          { question: "An elephant is small.", answer: "F" },
        ],
      },
      {
        title: "Exercise 2: Fill can/can't",
        instruction: "Complete sentences.",
        questions: [
          { question: "A bird ___ fly.", answer: "can" },
          { question: "A cow ___ swim fast.", answer: "can't" },
          { question: "A lion ___ run.", answer: "can" },
        ],
      },
      {
        title: "Exercise 3: Describe",
        instruction: "Write two sentences about one animal.",
        questions: [
          { question: "Sentence 1", answer: "It is big/small/fast." },
          { question: "Sentence 2", answer: "It can/can't ..." },
        ],
      },
    ],
    homework: [
      "Draw your favorite animal and write 3 facts.",
      "Watch short animal video and tell one fact in class.",
    ],
    assessment:
      "Teacher card game: student must say one adjective and one can/can't sentence for each card.",
  },
  {
    unit: 7,
    title: "Food Heroes Kitchen 🍎",
    objectives: [
      "Name healthy and fun foods.",
      "Express likes/dislikes.",
      "Use some/any in simple context.",
      "Order food politely in role-play.",
    ],
    vocabulary: [
      { word: "apple", hint: "red/green fruit" },
      { word: "banana", hint: "yellow fruit" },
      { word: "bread", hint: "baked food" },
      { word: "rice", hint: "small white grains" },
      { word: "milk", hint: "white drink" },
      { word: "water", hint: "healthy drink" },
      { word: "juice", hint: "fruit drink" },
      { word: "hungry", hint: "need food" },
      { word: "thirsty", hint: "need drink" },
      { word: "like", hint: "enjoy" },
      { word: "don't like", hint: "not enjoy" },
      { word: "menu", hint: "food list" },
    ],
    grammar: [
      {
        point: "I like / I don't like",
        explanation: "Use these to talk about food preference.",
        examples: ["I like apples.", "I don't like onions."],
      },
      {
        point: "Some / Any",
        explanation: "Use some in positive, any in questions/negative.",
        examples: ["I have some juice.", "Do you have any milk?"],
      },
    ],
    materials: [
      "Food flashcards or toy food set",
      "Printable mini-menu",
      "Song idea: Do You Like Broccoli Ice Cream?",
      "Paper plates for sorting game",
    ],
    flow: {
      warmUp: "Pass-the-card: say food name quickly. (5 min)",
      presentation: "Teach likes/dislikes with emoji faces. (10 min)",
      practice: [
        "Speaking: interview 3 friends about favorite food.",
        "Listening: tick foods you hear.",
        "Reading: simple menu.",
        "Writing: complete food diary lines.",
      ],
      funTask: "Restaurant role-play (waiter/customer). (15 min)",
      wrapUp: "Class graph: most liked food. (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: Like or don't like",
        instruction: "Write correct sentence.",
        questions: [
          { question: "🍎", answer: "I like apples." },
          { question: "🥦", answer: "I don't like broccoli." },
        ],
      },
      {
        title: "Exercise 2: Some/Any",
        instruction: "Fill some or any.",
        questions: [
          { question: "I have ___ rice.", answer: "some" },
          { question: "Do you have ___ milk?", answer: "any" },
          { question: "I don't have ___ juice.", answer: "any" },
        ],
      },
      {
        title: "Exercise 3: Menu order",
        instruction: "Write a short order.",
        questions: [
          {
            question: "Order sentence",
            answer: "Can I have some juice, please?",
          },
          { question: "Response", answer: "Here you are." },
        ],
      },
    ],
    homework: [
      "Create a healthy lunch drawing with 5 labels.",
      "Ask family members: What food do you like? and write answers.",
    ],
    assessment:
      "Quick oral pair-check: ask and answer one like/dislike + one some/any question.",
  },
  {
    unit: 8,
    title: "My Day, My Routine ⏰",
    objectives: [
      "Talk about daily routines with simple present.",
      "Tell time (o'clock / half past).",
      "Use sequence words: first, next, then, finally.",
      "Read a simple day schedule.",
    ],
    vocabulary: [
      { word: "wake up", hint: "stop sleeping" },
      { word: "brush teeth", hint: "clean your teeth" },
      { word: "have breakfast", hint: "eat morning meal" },
      { word: "go to school", hint: "travel to school" },
      { word: "do homework", hint: "study at home" },
      { word: "play", hint: "have fun with games" },
      { word: "sleep", hint: "rest at night" },
      { word: "o'clock", hint: "exact hour" },
      { word: "half past", hint: "30 minutes after hour" },
      { word: "morning", hint: "early part of day" },
      { word: "afternoon", hint: "middle part of day" },
      { word: "evening", hint: "later part of day" },
    ],
    grammar: [
      {
        point: "Simple present (I/He/She)",
        explanation: "Use base verb with I; add -s for he/she.",
        examples: ["I play after school.", "She plays at 5 o'clock."],
      },
      {
        point: "Time expressions",
        explanation: "Use at + time.",
        examples: ["I wake up at 7 o'clock.", "We eat at half past six."],
      },
    ],
    materials: [
      "Daily routine picture cards",
      "Paper clocks",
      "Routine sequence worksheet",
      "Action chant audio",
    ],
    flow: {
      warmUp: "Act out routine verbs with music. (5 min)",
      presentation: "Show routine timeline + clock language. (10 min)",
      practice: [
        "Speaking: tell your morning routine.",
        "Listening: choose correct clock time.",
        "Reading: short schedule text.",
        "Writing: 5 routine sentences with times.",
      ],
      funTask: "Make-a-clock craft and pair interview. (15 min)",
      wrapUp: "Sequence race: first-next-then-finally cards. (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: Verb form",
        instruction: "Choose correct verb.",
        questions: [
          { question: "He (play/plays) football.", answer: "plays" },
          { question: "I (go/goes) to school.", answer: "go" },
          { question: "She (wake/wakes) up at 7.", answer: "wakes" },
        ],
      },
      {
        title: "Exercise 2: Time",
        instruction: "Write the time phrase.",
        questions: [
          { question: "7:00", answer: "seven o'clock" },
          { question: "6:30", answer: "half past six" },
          { question: "8:00", answer: "eight o'clock" },
        ],
      },
      {
        title: "Exercise 3: Sequence",
        instruction: "Put in order.",
        questions: [
          {
            question: "wake up / breakfast / school / homework",
            answer: "wake up → breakfast → school → homework",
          },
        ],
      },
    ],
    homework: [
      "Write your routine for one day with 5 times.",
      "Teach one routine chant to family.",
    ],
    assessment:
      "Student tells 4 daily actions with correct time and one he/she sentence.",
  },
  {
    unit: 9,
    title: "Town Explorers Map 🗺️",
    objectives: [
      "Name places in town.",
      "Ask for and give simple directions.",
      "Use prepositions: next to, between, in front of.",
      "Read a simple town map.",
    ],
    vocabulary: [
      { word: "school", hint: "place to learn" },
      { word: "park", hint: "place to play outside" },
      { word: "hospital", hint: "place for doctors" },
      { word: "shop", hint: "place to buy things" },
      { word: "library", hint: "place with books" },
      { word: "left", hint: "direction opposite of right" },
      { word: "right", hint: "direction opposite of left" },
      { word: "go straight", hint: "move forward" },
      { word: "next to", hint: "beside" },
      { word: "between", hint: "in the middle of two" },
      { word: "in front of", hint: "before/at the front" },
      { word: "behind", hint: "at the back" },
    ],
    grammar: [
      {
        point: "Where is ...?",
        explanation: "Ask location with Where is.",
        examples: ["Where is the park?", "It is next to the school."],
      },
      {
        point: "Imperatives for directions",
        explanation: "Use go/turn for route instructions.",
        examples: ["Go straight.", "Turn left."],
      },
    ],
    materials: [
      "Town map poster",
      "Direction arrows cards",
      "Printable mini-map worksheet",
      "Street role-play badges",
    ],
    flow: {
      warmUp: "Left-right movement game. (5 min)",
      presentation: "Map vocab + prepositions with toy buildings. (10 min)",
      practice: [
        "Speaking: ask and give directions in pairs.",
        "Listening: follow route and trace on map.",
        "Reading: short map clues.",
        "Writing: 3 direction sentences.",
      ],
      funTask: "Treasure hunt map challenge. (15 min)",
      wrapUp: "Quick where is...? quiz. (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: Prepositions",
        instruction: "Choose correct preposition.",
        questions: [
          {
            question: "The shop is ___ the school. (next to)",
            answer: "next to",
          },
          {
            question: "The park is ___ the bank and school.",
            answer: "between",
          },
          {
            question: "The bus stop is ___ the library.",
            answer: "in front of",
          },
        ],
      },
      {
        title: "Exercise 2: Direction words",
        instruction: "Complete the directions.",
        questions: [
          { question: "Go ___ and turn left.", answer: "straight" },
          { question: "Turn ___ at the shop.", answer: "right" },
        ],
      },
      {
        title: "Exercise 3: Q&A",
        instruction: "Answer in full sentence.",
        questions: [
          {
            question: "Where is the hospital?",
            answer: "It is next to the park.",
          },
          {
            question: "Where is the library?",
            answer: "It is between the shop and school.",
          },
        ],
      },
    ],
    homework: [
      "Draw your street and label 4 places in English.",
      "Tell a family member directions from home to school.",
    ],
    assessment:
      "Map speaking check: student gives 3-step directions correctly.",
  },
  {
    unit: 10,
    title: "Weather Wizards ☀️🌧️",
    objectives: [
      "Talk about weather and seasons.",
      "Choose suitable clothes for weather.",
      "Use present continuous for 'right now'.",
      "Understand short weather reports.",
    ],
    vocabulary: [
      { word: "sunny", hint: "bright sun" },
      { word: "rainy", hint: "lots of rain" },
      { word: "windy", hint: "strong wind" },
      { word: "cloudy", hint: "many clouds" },
      { word: "snowy", hint: "snow falling" },
      { word: "hot", hint: "high temperature" },
      { word: "cold", hint: "low temperature" },
      { word: "jacket", hint: "warm clothes" },
      { word: "boots", hint: "shoes for rain/snow" },
      { word: "umbrella", hint: "tool for rain" },
      { word: "season", hint: "part of year" },
    ],
    grammar: [
      {
        point: "Present continuous (is/are + ing)",
        explanation: "Use for actions happening now.",
        examples: ["It is raining.", "They are wearing jackets."],
      },
      {
        point: "What is the weather like?",
        explanation: "Ask about weather condition.",
        examples: ["What is the weather like? It is windy."],
      },
    ],
    materials: [
      "Weather symbol cards",
      "Daily weather chart printable",
      "Song idea: How's The Weather?",
      "Paper dolls + clothes cutouts",
    ],
    flow: {
      warmUp: "Weather action mime (rain, wind, sun). (5 min)",
      presentation: "Teach weather words + clothes matching. (10 min)",
      practice: [
        "Speaking: daily weather reporter role.",
        "Listening: choose weather icon from audio.",
        "Reading: mini forecast cards.",
        "Writing: 4 weather-clothes sentences.",
      ],
      funTask: "Dress-the-doll race by weather card. (15 min)",
      wrapUp: "Class weather report video clip. (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: Match",
        instruction: "Match weather and clothes.",
        questions: [
          { question: "rainy", answer: "umbrella + boots" },
          { question: "cold", answer: "jacket" },
          { question: "sunny", answer: "hat" },
        ],
      },
      {
        title: "Exercise 2: Present continuous",
        instruction: "Complete with is/are + ing.",
        questions: [
          { question: "It ___ (rain).", answer: "is raining" },
          { question: "They ___ (wear) boots.", answer: "are wearing" },
          { question: "I ___ (carry) an umbrella.", answer: "am carrying" },
        ],
      },
      {
        title: "Exercise 3: Short report",
        instruction: "Write one weather report sentence.",
        questions: [
          {
            question: "Today in Tashkent...",
            answer: "Today it is sunny and warm.",
          },
        ],
      },
    ],
    homework: [
      "Keep a 3-day weather diary with icons.",
      "Prepare one 'TV weather' sentence for class.",
    ],
    assessment:
      "Student gives a 20-second weather report using at least 2 weather words and 1 continuous sentence.",
  },
  {
    unit: 11,
    title: "Story Time Heroes 📚",
    objectives: [
      "Read and understand short A1 stories.",
      "Identify characters, place, and actions.",
      "Retell a story with sequence words.",
      "Write simple story ending sentences.",
    ],
    vocabulary: [
      { word: "character", hint: "person/animal in story" },
      { word: "place", hint: "where story happens" },
      { word: "problem", hint: "something difficult" },
      { word: "help", hint: "give support" },
      { word: "happy", hint: "feeling good" },
      { word: "sad", hint: "feeling not happy" },
      { word: "first", hint: "step 1" },
      { word: "next", hint: "after first" },
      { word: "then", hint: "after that" },
      { word: "finally", hint: "last step" },
      { word: "because", hint: "reason word" },
    ],
    grammar: [
      {
        point: "Past simple (was/were, regular verbs)",
        explanation: "Use for yesterday/finished actions in stories.",
        examples: ["The fox was hungry.", "He looked for food."],
      },
      {
        point: "Linkers: and / but / because",
        explanation: "Connect ideas in longer sentence.",
        examples: ["She ran but she was late.", "He smiled because he won."],
      },
    ],
    materials: [
      "Short illustrated story cards",
      "Story sequence strips",
      "Printable comic template",
      "Calm background reading music",
    ],
    flow: {
      warmUp: "Picture prediction: what is the story about? (5 min)",
      presentation: "Teacher reads mini-story with visuals. (10 min)",
      practice: [
        "Speaking: retell story in pairs with sequence words.",
        "Listening: answer gist questions.",
        "Reading: reorder mixed story lines.",
        "Writing: 3-sentence alternate ending.",
      ],
      funTask: "Create mini comic strip from story. (15 min)",
      wrapUp: "Story circle: one sentence each student. (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: Sequence",
        instruction: "Put events in order.",
        questions: [
          {
            question: "A / B / C events",
            answer: "First B, Next A, Finally C",
          },
        ],
      },
      {
        title: "Exercise 2: Choose linker",
        instruction: "Choose and/but/because.",
        questions: [
          {
            question: "He was tired ___ he slept.",
            answer: "so/and (A1: and)",
          },
          { question: "She was happy ___ she got a gift.", answer: "because" },
          { question: "I wanted to play ___ it rained.", answer: "but" },
        ],
      },
      {
        title: "Exercise 3: Short answer",
        instruction: "Answer story questions.",
        questions: [
          {
            question: "Who is the main character?",
            answer: "(character name)",
          },
          { question: "Where was the story?", answer: "(place)" },
        ],
      },
    ],
    homework: [
      "Read a short bedtime story and note 3 new words.",
      "Draw your favorite scene and write 2 past tense sentences.",
    ],
    assessment:
      "Retell check: student retells story with first-next-then-finally and at least one past form.",
  },
  {
    unit: 12,
    title: "English Champions Festival 🏆",
    objectives: [
      "Review and use vocabulary from all units.",
      "Complete integrated speaking-listening-reading-writing tasks.",
      "Work in teams for projects and role-plays.",
      "Show confidence using English in real-life mini situations.",
      "Celebrate progress and set next-level goals.",
    ],
    vocabulary: [
      { word: "review", hint: "study again" },
      { word: "project", hint: "big class task" },
      { word: "team", hint: "group working together" },
      { word: "goal", hint: "target to reach" },
      { word: "challenge", hint: "something to try hard" },
      { word: "celebrate", hint: "be happy for success" },
      { word: "poster", hint: "big paper with information" },
      { word: "quiz", hint: "short test game" },
      { word: "winner", hint: "person/team with top points" },
      { word: "confident", hint: "sure and brave" },
    ],
    grammar: [
      {
        point: "Mixed review",
        explanation:
          "Use key grammar from A1: be verb, simple present, can/can't, there is/are, prepositions.",
        examples: [
          "I am ready.",
          "She plays football.",
          "There are three books on the desk.",
          "The park is next to the school.",
        ],
      },
      {
        point: "Question forms review",
        explanation: "Practice what/where/how many/what color questions.",
        examples: [
          "What is your name?",
          "Where is the shop?",
          "How many apples are there?",
        ],
      },
    ],
    materials: [
      "Unit review flashcards",
      "Team badges and scoreboard",
      "Printable final challenge booklet",
      "Song playlist for movement breaks",
      "Certificates template 🏅",
    ],
    flow: {
      warmUp: "Mega vocabulary bingo. (5 min)",
      presentation: "Quick recap stations of all units. (10 min)",
      practice: [
        "Speaking: rotating role-play corners.",
        "Listening: mini challenge audio quiz.",
        "Reading: short mixed-topic cards.",
        "Writing: personal English Champion postcard.",
      ],
      funTask: "Team quest game + class performance song. (20 min)",
      wrapUp: "Badge ceremony + next level goal sentence. (5 min)",
    },
    exercises: [
      {
        title: "Exercise 1: Mixed quiz",
        instruction: "Answer 5 quick questions.",
        questions: [
          { question: "What color is the sun?", answer: "yellow" },
          { question: "A bird can...", answer: "fly" },
          { question: "Where is the library?", answer: "(student map answer)" },
        ],
      },
      {
        title: "Exercise 2: Complete sentence",
        instruction: "Fill the gap.",
        questions: [
          { question: "I ___ 9 years old.", answer: "am" },
          { question: "She ___ to school at 8.", answer: "goes" },
          { question: "There ___ 2 cats.", answer: "are" },
        ],
      },
      {
        title: "Exercise 3: Mini writing",
        instruction: "Write 4 lines about yourself.",
        questions: [
          { question: "Line 1", answer: "My name is ..." },
          { question: "Line 2", answer: "I am ... years old." },
          { question: "Line 3", answer: "I like ..." },
          { question: "Line 4", answer: "My goal is ..." },
        ],
      },
    ],
    homework: [
      "Create a mini portfolio: best worksheet from each unit.",
      "Set 3 goals for next CEFR level (A2 starter).",
    ],
    assessment:
      "Final rubric (easy): vocabulary use, grammar accuracy, participation, confidence (1-3 scale).",
  },
];
