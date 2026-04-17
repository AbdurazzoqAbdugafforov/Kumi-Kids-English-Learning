const fs = require('fs');
const file = 'src/components/games/GameEngine.tsx';
let content = fs.readFileSync(file, 'utf8');

// Update GameType
content = content.replace(
  /type GameType =\s*\|\s*"quiz"\s*\|\s*"match"\s*\|\s*"typing"\s*\|\s*"grammar"\s*\|\s*"spelling"\s*\|\s*"listening";/g,
  'type GameType = "match" | "translate" | "listen" | "quiz";'
);

content = content.replace(
  /type: "quiz" \| "match" \| "typing" \| "grammar" \| "spelling" \| "listening";/g,
  'type: "match" | "translate" | "listen" | "quiz";'
);

// We replace the theme block. Let's find: const theme = { ... }[type] || {
const themeRegex = /const theme = \{[\s\S]*?\}\[type\] \|\| \{/;
const newTheme = \const theme = {
    match: {
      bg: "bg-[#1CB0F6]/10",
      border: "border-[#1CB0F6]",
      title: "Match Madness ??",
      icon: "??",
      textColor: "text-[#1CB0F6]"
    },
    translate: {
      bg: "bg-[#58CC02]/10",
      border: "border-[#58CC02]",
      title: "Sentence Builder ???",
      icon: "??",
      textColor: "text-[#58CC02]"
    },
    listen: {
      bg: "bg-[#FFC800]/10",
      border: "border-[#FFC800]",
      title: "Listen & Spell ??",
      icon: "??",
      textColor: "text-[#FFC800]"
    },
    quiz: {
      bg: "bg-[#FF4B4B]/10",
      border: "border-[#FF4B4B]",
      title: "Speed Quiz ??",
      icon: "?",
      textColor: "text-[#FF4B4B]"
    },
  }[type] || {\;
content = content.replace(themeRegex, newTheme);

content = content.replace(
  /if \(data\.question && type !== "typing"\)/g,
  'if (data.question)'
);

content = content.replace(
  /\["quiz", "match", "grammar", "spelling", "listening"\]\.includes\(\s*item\.type,\s*\)/g,
  '["match", "translate", "listen", "quiz"].includes(item.type)'
);

fs.writeFileSync(file, content);
console.log('Updated GameEngine!');
