const fs = require('fs');
let c = fs.readFileSync('components/MobileConnectModal.tsx', 'utf8');

c = c.replace(/className="animate-fadeIn w-28 h-28 rounded-full bg-blue-50 border-4 border-blue-200 flex items-center justify-center shadow-md"/g,
  'className="animate-fadeIn w-28 h-28 rounded-full border-4 flex items-center justify-center shadow-md" style={{ backgroundColor: themeConfig.secondary, borderColor: themeConfig.border }}');
c = c.replace(/className="animate-spin text-blue-600"/g,
  'className="animate-spin" style={{ color: themeConfig.primary }}');
c = c.replace(/className="font-bold text-blue-700"/g,
  'className="font-bold" style={{ color: themeConfig.primary }}');
c = c.replace(/className="text-xs text-blue-600 mt-1"/g,
  'className="text-xs mt-1" style={{ color: themeConfig.primary }}');
c = c.replace(/className="font-bold text-indigo-700"/g,
  'className="font-bold" style={{ color: themeConfig.primary }}');
c = c.replace(/className="text-xs text-indigo-600 mt-1"/g,
  'className="text-xs mt-1" style={{ color: themeConfig.primary }}');
c = c.replace(/: "bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:shadow-xl hover:scale-\[1.02\] active:scale-\[0.98\] border border-transparent"/g,
  ': "text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] border border-transparent" style={!isSyncing && !hasImagesToReceive ? { backgroundColor: themeConfig.primary } : {}}');

fs.writeFileSync('components/MobileConnectModal.tsx', c);
