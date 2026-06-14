const fs = require('fs');
let c = fs.readFileSync('components/AssessmentWorkspace.tsx', 'utf8');

c = c.replace(/className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"/g,
  'className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: themeConfig.primary }}');
c = c.replace(/className="bg-blue-50 text-blue-700 px-3 py-1 rounded text-\[10px\] font-bold uppercase border border-blue-200"/g,
  'className="px-3 py-1 rounded text-[10px] font-bold uppercase border" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}');
c = c.replace(/className="bg-blue-50 border-b border-blue-100 px-4 py-2 opacity-90 uppercase text-\[10px\] font-black text-blue-800 flex items-center"/g,
  'className="border-b px-4 py-2 opacity-90 uppercase text-[10px] font-black flex items-center" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}');

fs.writeFileSync('components/AssessmentWorkspace.tsx', c);
