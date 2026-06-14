const fs = require('fs');

let c = fs.readFileSync('components/Workspace.tsx', 'utf8');

c = c.replace(/className="bg-white border-2 border-blue-200 rounded-xl p-4 shadow-sm relative overflow-hidden"/g,
  'className="bg-white border-2 rounded-xl p-4 shadow-sm relative overflow-hidden" style={{ borderColor: themeConfig.border }}');

c = c.replace(/className="absolute left-0 top-0 bottom-0 w-1 bg-blue-500"/g,
  'className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: themeConfig.primary }}');

c = c.replace(/className="block text-xs font-bold text-blue-700 uppercase mb-2 flex items-center"/g,
  'className="block text-xs font-bold uppercase mb-2 flex items-center" style={{ color: themeConfig.primary }}');

// Replace focus:ring-blue-500
// c = c.replace(/focus:ring-blue-500/g, 'focus:ring-indigo-500'); // Better general Tailwind class

c = c.replace(/className="px-3 py-1\.5 rounded-lg border hover:bg-blue-50 text-blue-600 font-bold text-xs uppercase flex items-center border-blue-200"/g,
  'className="px-3 py-1.5 rounded-lg border font-bold text-xs uppercase flex items-center shadow-sm transition hover:brightness-95" style={{ color: themeConfig.primary, borderColor: themeConfig.border, backgroundColor: themeConfig.secondary }}');

fs.writeFileSync('components/Workspace.tsx', c);
