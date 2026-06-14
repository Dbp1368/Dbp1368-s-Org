const fs = require('fs');

let c = fs.readFileSync('components/Sidebar.tsx', 'utf8');

c = c.replace(/className="bg-blue-50 p-3 rounded text-xs text-blue-800 leading-relaxed"/g,
  'className="p-3 rounded text-xs leading-relaxed" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary }}');

fs.writeFileSync('components/Sidebar.tsx', c);
