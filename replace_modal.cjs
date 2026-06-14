const fs = require('fs');

let c = fs.readFileSync('components/StandardsModal.tsx', 'utf8');

c = c.replace(/className="absolute -left-3 top-0 bottom-0 w-1 bg-purple-500 rounded-full"/g,
  'className="absolute -left-3 top-0 bottom-0 w-1 rounded-full" style={{ backgroundColor: themeConfig.primary }}');

c = c.replace(/className="text-sm font-black text-purple-700 uppercase mb-2 flex items-center"/g,
  'className="text-sm font-black uppercase mb-2 flex items-center" style={{ color: themeConfig.primary }}');

c = c.replace(/className="text-sm text-gray-700 bg-white p-2 rounded border border-purple-100 shadow-sm flex items-start"/g,
  'className="text-sm text-gray-700 bg-white p-2 rounded border shadow-sm flex items-start" style={{ borderColor: themeConfig.border }}');

c = c.replace(/className="w-1\.5 h-1\.5 rounded-full bg-purple-400 mt-1\.5 mr-2 shrink-0"/g,
  'className="w-1.5 h-1.5 rounded-full mt-1.5 mr-2 shrink-0" style={{ backgroundColor: themeConfig.primary }}');

c = c.replace(/className="bg-purple-50 text-purple-800 font-bold uppercase"/g,
  'className="font-bold uppercase" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary }}');

c = c.replace(/className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-bold"/g,
  'className="px-2 py-1 rounded text-xs font-bold" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary }}');

fs.writeFileSync('components/StandardsModal.tsx', c);
