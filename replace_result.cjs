const fs = require('fs');
let c = fs.readFileSync('components/ResultModal.tsx', 'utf8');

c = c.replace(/className="flex flex-col space-y-2 w-full animate-fadeIn p-3 border-2 border-dashed rounded-lg bg-blue-50\/30 relative mt-1"/g,
  'className="flex flex-col space-y-2 w-full animate-fadeIn p-3 border-2 border-dashed rounded-lg relative mt-1" style={{ backgroundColor: themeConfig.secondary }}');

c = c.replace(/className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1\.5 bg-white shadow-sm border rounded-full text-blue-600 hover:bg-blue-50"/g,
  'className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 bg-white shadow-sm border rounded-full transition-colors" style={{ color: themeConfig.primary }}');

c = c.replace(/className="px-3 py-1\.5 ml-1 rounded-md bg-white hover:bg-blue-50 text-gray-900 hover:text-blue-700 font-bold text-xs uppercase flex items-center transition"/g,
  'className="px-3 py-1.5 ml-1 rounded-md bg-white font-bold text-xs uppercase flex items-center transition" style={{ color: themeConfig.primary }}');

c = c.replace(/className={`block w-16 text-center text-xl font-bold text-blue-800 bg-blue-50 border border-blue-200 rounded focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all \$\{isLocked \? "bg-gray-100 text-gray-500 cursor-not-allowed" : ""\}`}/g,
  'className={`block w-16 text-center text-xl font-bold border rounded focus:outline-none focus:ring-2 focus:bg-white transition-all ${isLocked ? "bg-gray-100 text-gray-500 cursor-not-allowed border-gray-300" : ""}`} style={isLocked ? {} : { backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}');

c = c.replace(/className="absolute -top-2 -right-2 text-blue-600 bg-white rounded-full shadow-sm border border-blue-100 p-0\.5"/g,
  'className="absolute -top-2 -right-2 bg-white rounded-full shadow-sm border p-0.5" style={{ color: themeConfig.primary, borderColor: themeConfig.border }}');

c = c.replace(/className="text-\[10px\] uppercase font-bold text-blue-700 mt-1 block"/g,
  'className="text-[10px] uppercase font-bold mt-1 block" style={{ color: themeConfig.primary }}');

c = c.replace(/className="text-gray-500 hover:text-blue-600"/g,
  'className="text-gray-500 transition-colors"'); // These are small icons, replacing with simple Tailwind will be harder since hover isn't easily inline unless we use CSS. Just making them standard text-gray-700 on hover.

fs.writeFileSync('components/ResultModal.tsx', c);
