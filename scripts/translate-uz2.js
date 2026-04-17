const fs = require('fs');

const replacements = [
  ['Bolalar uchun sodda va qiziqarli', 'Simple and fun for kids'],
  ['Ingliz tilini', 'Learn English'],
  ["o'yin ", 'games '],
  ["bilan o'rganing", 'with'],
  ["Har kuni kichik dars, mini test va qiziqarli o'yinlar bilan", 'With short daily lessons, mini tests and fun games'],
  ["bolalar uchun qulay o'quv tajribasi.", 'a comfortable learning experience for kids.'],
  ["5-10 daqiqalik kichik darslar", '5-10 minute short lessons'],
  ["Oson quiz va qiziqarli o'yinlar", 'Easy quizzes and fun games'],
  ["XP yutib, har kuni o'sish", 'Win XP and grow every day'],
  ['Boshlash', 'Start'],
  ['Hisobga kirish', 'Log In'],
  ['Kichik darslar', 'Short lessons'],
  ['Test + XP', 'Test + XP'],
  ["Qiziqarli o'yin", 'Fun game'],
  ["O'quvchilar", 'Students'],
  ['Kunlik dars', 'Daily lesson'],
  ['Yutuq tizimi', 'Achievement system'],
  ['Darslar', 'Lessons'],
  ["Sodda so'zlar va grammar", 'Simple words and grammar'],
  ['Testlar', 'Tests'],
  ['Tezkor quiz bilan tekshiruv', 'Quick quiz check'],
  ["O'yinlar", 'Games'],
  ["O'rganib o'ynash tajribasi", 'Learn and play experience'],
  ['Yutuqlar', 'Achievements'],
  ["XP to'plang va o'sing", 'Collect XP and grow'],
  ['Qanday ishlaydi?', 'How it works?'],
  ["1. O'rgan", '1. Learn'],
  ["Yangi so'zlarni ko'ring va tinglang.", 'See and listen to new words.'],
  ['2. Bajaring', '2. Practice'],
  ['Mini test va mashqlarni yeching.', 'Solve mini tests and exercises.'],
  ['3. Yuting', '3. Win'],
  ["XP oling va keyingi bosqichga o'ting.", 'Get XP and move to the next level.'],
  ['Hozir boshlash', 'Start now'],
  ["Tayyor bo'lsangiz, boshlaymiz! 🚀", 'If you are ready, lets start! 🚀'],
  ["Ro'yxatdan o'ting va birinchi darsni hoziroq oching.", 'Sign up and unlock the first lesson right now.'],
  ['Bepul boshlash', 'Start for free'],
  ['Darsni Boshlash', 'Start Lesson'],
  ['Darsni Boshlash! 🚀', 'Start Lesson! 🚀'],
  ['Xato', 'Error'],
  ["Ma'nosini ko 'rish uchun tugmani bos", 'Click the button to see the meaning'],
  ['Ijro etilmoqda...', 'Playing...'],
  ['Test boshlash ✅', 'Start test ✅'],
  ['Har kuni bitta dars bilan davom eting', 'Continue with one lesson every day'],
  ['Keyingi dars vaqti', 'Next lesson time'],
  ['Keyingi dars ertaga! ⏰', 'Next lesson is tomorrow! ⏰'],
  ['Boshlash bo‘yicha', 'How to start'],
  ['Avval darsni oching, keyin AI bilan tushunmagan joyni so‘rang.', 'Open the lesson first, then ask AI what you didn`t understand.'],
  ['Testni boshlash', 'Start test'],
  ['Mini test bilan mustahkamla', 'Reinforce with a mini test'],
  ['Qayta boshlash uchun bugun dars qil +20 XP!', 'Do a lesson today to restart +20 XP!'],
  ['Bekor qilish', 'Cancel'],
  ['Darsni Boshlash 🚀', 'Start Lesson 🚀']
];

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = dir + '/' + file;
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
      results = results.concat(walk(file));
    } else { 
      if (file.endsWith('.tsx') || file.endsWith('.ts')) {
          results.push(file);
      }
    }
  });
  return results;
}

const files = walk('./src');
let count = 0;

files.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let original = content;
    
    replacements.forEach(([uz, en]) => {
        content = content.split(uz).join(en);
    });

    if (content !== original) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Updated ' + file);
        count++;
    }
});
console.log('Updated ' + count + ' files.');
