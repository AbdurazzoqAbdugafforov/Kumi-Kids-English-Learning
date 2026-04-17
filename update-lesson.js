const fs = require('fs');

const path = 'src/app/(dashboard)/lessons/[slug]/page.tsx';
let source = fs.readFileSync(path, 'utf8');

// Replace Reading button
source = source.replace(
  /className=\{`rounded-2xl border-2 px-3 py-2\.5 text-left[\s\S]*?\$\{readingSelected === opt \? "border-kumi-green bg-kumi-green\/20" : "border-black\/10 bg-white hover:border-kumi-green\/40"\}`\}/g,
  'className={`w-full rounded-2xl border-2 px-4 py-3 sm:py-4 text-left font-black text-base transition-all active:translate-y-1 ${readingSelected === opt ? "border-kumi-green border-b-2 bg-kumi-green/10 text-kumi-green-dark" : "border-slate-200 border-b-[4px] bg-white hover:bg-slate-50 text-slate-700"}`}'
);

// Replace Grammar button
source = source.replace(
  /className=\{`rounded-2xl border-2 px-3 py-2\.5 text-left[\s\S]*?\$\{grammarSelected === opt \? "border-kumi-blue bg-kumi-blue\/20" : "border-black\/10 bg-white hover:border-kumi-blue\/40"\}`\}/g,
  'className={`w-full rounded-2xl border-2 px-4 py-3 sm:py-4 text-left font-black text-base transition-all active:translate-y-1 ${grammarSelected === opt ? "border-kumi-blue border-b-2 bg-kumi-blue/10 text-kumi-blue-dark" : "border-slate-200 border-b-[4px] bg-white hover:bg-slate-50 text-slate-700"}`}'
);

// Replace Practice button
source = source.replace(
  /className=\{`rounded-2xl border-2 px-4 py-3 text-left font-bold transition-all \$\{selectedOption === option \? "border-kumi-blue bg-kumi-blue\/20" : "border-black\/10 bg-white hover:border-kumi-yellow"\}`\}/g,
  'className={`w-full rounded-2xl border-2 px-4 py-3 sm:py-4 text-left font-black text-base transition-all active:translate-y-1 ${selectedOption === option ? "border-kumi-blue border-b-2 bg-kumi-blue/10 text-kumi-blue-dark" : "border-slate-200 border-b-[4px] bg-white hover:bg-slate-50 text-slate-700"}`}'
);

fs.writeFileSync(path, source);
console.log('Modified the file!');
// Additional updates
source = source.replace(
  /className=\"rounded-2xl bg-white border-2 border-black\\/10 px-4 py-4\"/g,
  'className=\"rounded-3xl bg-white border-2 border-slate-200 border-b-[4px] px-5 py-6 shadow-sm\"'
);

source = source.replace(
  /className=\"mt-4 rounded-2xl bg-white border-2 border-kumi-green\\/30 px-4 py-4\"/g,
  'className=\"mt-4 rounded-3xl bg-[#F0FDF4] border-2 border-[#58CC02]/30 border-b-[4px] px-5 py-6 shadow-sm\"'
);

source = source.replace(
  /className=\"mt-4 rounded-2xl bg-white border-2 border-kumi-blue\\/30 px-4 py-4 space-y-3\"/g,
  'className=\"mt-4 rounded-3xl bg-[#F0F9FF] border-2 border-[#3b82f6]/30 border-b-[4px] px-5 py-6 shadow-sm space-y-4\"'
);

source = source.replace(
  /className=\"mt-4 rounded-2xl border border-kumi-green\\/30 bg-kumi-green\\/10 p-3\"/g,
  'className=\"mt-4 rounded-3xl border-2 border-kumi-green/30 border-b-[4px] bg-[#F0FDF4] p-5\"'
);

fs.writeFileSync(path, source);
console.log('Completed added steps!');
