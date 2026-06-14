const fs = require('fs');
let c = fs.readFileSync('components/Workspace.tsx', 'utf8');

c = c.replace(/className="p-4 bg-emerald-50 rounded-xl border border-emerald-100 shadow-sm"/g,
  'className="p-4 rounded-xl border shadow-sm" style={{ backgroundColor: themeConfig.secondary, borderColor: themeConfig.border }}');
c = c.replace(/className="font-bold text-emerald-800 mb-3 uppercase text-xs flex items-center"/g,
  'className="font-bold mb-3 uppercase text-xs flex items-center" style={{ color: themeConfig.primary }}');

fs.writeFileSync('components/Workspace.tsx', c);
