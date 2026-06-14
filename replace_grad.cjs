const fs = require('fs');

let c = fs.readFileSync('components/Workspace.tsx', 'utf8');

c = c.replace(/className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr from-purple-50 to-transparent rounded-tr-full opacity-60"/g,
  'className="absolute bottom-0 left-0 w-64 h-64 bg-gradient-to-tr to-transparent rounded-tr-full opacity-60" style={{ "--tw-gradient-from": `${themeConfig.secondary} var(--tw-gradient-from-position)`, "--tw-gradient-to": "transparent", "--tw-gradient-stops": "var(--tw-gradient-from), var(--tw-gradient-to)" } as React.CSSProperties}');

c = c.replace(/className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl from-blue-50 to-transparent rounded-bl-full opacity-60"/g,
  'className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-bl to-transparent rounded-bl-full opacity-60" style={{ "--tw-gradient-from": `${themeConfig.secondary} var(--tw-gradient-from-position)`, "--tw-gradient-to": "transparent", "--tw-gradient-stops": "var(--tw-gradient-from), var(--tw-gradient-to)" } as React.CSSProperties}');

c = c.replace(/className="absolute inset-0 bg-blue-200 rounded-full blur-3xl opacity-30 animate-pulse"/g,
  'className="absolute inset-0 rounded-full blur-3xl opacity-30 animate-pulse" style={{ backgroundColor: themeConfig.primary }}');

c = c.replace(/className="relative w-full h-full bg-gradient-to-br from-white to-blue-50\/50 rounded-full border-4 border-white shadow-xl flex items-center justify-center text-blue-500"/g,
  'className="relative w-full h-full rounded-full border-4 border-white shadow-xl flex items-center justify-center bg-gray-50/50" style={{ color: themeConfig.primary }}');

fs.writeFileSync('components/Workspace.tsx', c);
