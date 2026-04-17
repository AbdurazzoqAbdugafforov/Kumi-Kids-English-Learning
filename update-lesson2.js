const fs = require('fs');
const path = 'src/app/(dashboard)/lessons/[slug]/page.tsx';
let source = fs.readFileSync(path, 'utf8');

source = source.replace(
  /className="rounded-2xl bg-white border-2 border-black\/10 px-4 py-4"/g,
  'className="rounded-3xl bg-white border-2 border-slate-200 border-b-[4px] px-5 py-6 shadow-sm"'
);

source = source.replace(
  /className="mt-4 rounded-2xl bg-white border-2 border-kumi-green\/30 px-4 py-4"/g,
  'className="mt-4 rounded-3xl bg-[#F0FDF4] border-2 border-[#58CC02]/30 border-b-[4px] px-5 py-6 shadow-sm"'
);

source = source.replace(
  /className="mt-4 rounded-2xl bg-white border-2 border-kumi-blue\/30 px-4 py-4 space-y-3"/g,
  'className="mt-4 rounded-3xl bg-[#F0F9FF] border-2 border-[#3b82f6]/30 border-b-[4px] px-5 py-6 shadow-sm space-y-4"'
);

source = source.replace(
  /className="mt-4 rounded-2xl border border-kumi-green\/30 bg-kumi-green\/10 p-3"/g,
  'className="mt-4 rounded-3xl border-2 border-[#58CC02]/30 border-b-[4px] bg-[#F0FDF4] p-5"'
);

source = source.replace(
  /className="mt-4 rounded-2xl bg-white border-2 border-kumi-blue px-4 py-4 text-center"/g,
  'className="mt-4 rounded-3xl bg-[#F0F9FF] border-2 border-[#3b82f6]/50 border-b-[4px] px-5 py-8 text-center shadow-sm"'
);

source = source.replace(
  /className=" rounded-2xl bg-white border-2 border-kumi-green px-4 py-4 text-center "/g,
  'className="mt-4 rounded-3xl bg-[#F0FDF4] border-2 border-[#58CC02]/50 border-b-[4px] px-5 py-8 text-center shadow-sm"'
);

source = source.replace(
  /className="mt-4 rounded-2xl bg-white border-2 border-kumi-green px-4 py-4 text-center"/g,
  'className="mt-4 rounded-3xl bg-[#F0FDF4] border-2 border-[#58CC02]/50 border-b-[4px] px-5 py-8 text-center shadow-sm"'
);

fs.writeFileSync(path, source);
console.log('Fixed added steps!');
