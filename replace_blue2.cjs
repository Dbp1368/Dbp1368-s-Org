const fs = require('fs');

let c = fs.readFileSync('components/AdvancedSettingsView.tsx', 'utf8');

c = c.replace(/className="mr-2 text-blue-600"/g,
  'className="mr-2 text-gray-700"'); // KeyRound icon, just gray

c = c.replace(/className="bg-blue-50 p-3 rounded-lg text-sm text-blue-800 leading-relaxed border border-blue-100 mb-4"/g,
  'className="p-3 rounded-lg text-sm leading-relaxed border mb-4" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}');

fs.writeFileSync('components/AdvancedSettingsView.tsx', c);
