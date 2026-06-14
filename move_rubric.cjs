const fs = require('fs');
let code = fs.readFileSync('components/Workspace.tsx', 'utf8');

const block1Regex = /<div className="flex justify-between items-center mb-1">\s*?<label className="text-xs font-bold text-gray-900 uppercase">Yêu cầu \/ Rubric chấm<\/label>[\s\S]*?<textarea[\s\S]*?\/>/;
const block2Regex = /{currentStandard\?\.rubric && \([\s\S]*?Gợi ý từ chương trình[\s\S]*?<\/div>[\s\n]*\)}/;

const b1 = code.match(block1Regex);
const b2 = code.match(block2Regex);

if (b1 && b2) {
   console.log("Regex found");
   const t1 = b1[0];
   const t2 = b2[0];
   const fullString = t1 + "\n" + t2;
   const newString = t2.replace('mt-2', 'mb-3') + "\n" + t1;
   
   if (code.includes(fullString)) {
       code = code.replace(fullString, newString);
       fs.writeFileSync('components/Workspace.tsx', code);
       console.log("Replaced fullString");
   } else {
       // try whitespace agnostic
        const fullRegex = new RegExp("(" + t1.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ")[\\s\\n]*(" + t2.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ")");
        code = code.replace(fullRegex, "$2\n$1".replace('mt-2', 'mb-3'));
        fs.writeFileSync('components/Workspace.tsx', code);
        console.log("Replaced via regex concat");
   }
} else {
   console.log("Not found regex");
}
