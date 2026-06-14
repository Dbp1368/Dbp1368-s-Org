const fs = require('fs');

let c = fs.readFileSync('components/Workspace.tsx', 'utf8');

const regex = /className=\{`relative px-5 py-3 border-b-2 text-\[12px\] font-bold uppercase transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap \$\{activeRefTab === "([^"]+)" \? "bg-white text-purple-700 border-purple-600" : "bg-transparent border-transparent text-gray-500 hover:bg-white\/60 hover:text-gray-900"\}`\}/g;

c = c.replace(regex, (match, tab) => {
  return `className={\`relative px-5 py-3 border-b-2 text-[12px] font-bold uppercase transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap \${activeRefTab === "${tab}" ? "bg-white" : "bg-transparent border-transparent text-gray-500 hover:bg-white/60 hover:text-gray-900"}\`} style={activeRefTab === "${tab}" ? { color: themeConfig.primary, borderColor: themeConfig.primary } : {}}`;
});

// Also replace THIẾT LẬP CẤU HÌNH and HỆ QUY CHIẾU colors
c = c.replace(/className="w-full md:w-\[360px\] bg-white rounded-2xl border flex flex-col shadow-sm overflow-hidden shrink-0 border-purple-200"/g, 
  'className="w-full md:w-[360px] bg-white rounded-2xl border flex flex-col shadow-sm overflow-hidden shrink-0 border-gray-200" style={{ borderColor: themeConfig.border }}');

c = c.replace(/className="p-4 border-b border-gray-100 flex justify-between items-center bg-purple-50\/30"/g, 
  'className="p-4 border-b border-gray-100 flex justify-between items-center" style={{ backgroundColor: themeConfig.secondary }}');

c = c.replace(/className="font-black text-\[13px\] uppercase flex items-center text-purple-700 tracking-wide"/g, 
  'className="font-black text-[13px] uppercase flex items-center tracking-wide" style={{ color: themeConfig.primary }}');

c = c.replace(/className="flex-1 bg-white rounded-2xl border flex flex-col shadow-sm overflow-hidden border-purple-200"/g, 
  'className="flex-1 bg-white rounded-2xl border flex flex-col shadow-sm overflow-hidden border-gray-200" style={{ borderColor: themeConfig.border }}');

c = c.replace(/className="font-black text-\[14px\] uppercase flex items-center text-purple-700 tracking-wide"/g, 
  'className="font-black text-[14px] uppercase flex items-center tracking-wide" style={{ color: themeConfig.primary }}');

c = c.replace(/className="ml-1 uppercase text-purple-700 border-b-2 border-dotted border-purple-300 pb-0\.5"/g, 
  'className="ml-1 uppercase border-b-2 border-dotted pb-0.5" style={{ color: themeConfig.primary, borderColor: themeConfig.primary }}');

// Replace standard buttons inside
c = c.replace(/className={`px-5 py-2 rounded-lg font-bold uppercase text-\[11px\] flex items-center justify-center transition-all \$\{isConfigValid \? "bg-purple-600 text-white hover:bg-purple-700 shadow-md transform hover:scale-\[1.02\]" : "bg-gray-200 text-gray-500 cursor-not-allowed"\}`}/g, 
  'className={`px-5 py-2 rounded-lg font-bold uppercase text-[11px] flex items-center justify-center transition-all ${isConfigValid ? "text-white shadow-md transform hover:scale-[1.02] brightness-100 hover:brightness-110" : "bg-gray-200 text-gray-500 cursor-not-allowed"}`} style={isConfigValid ? { backgroundColor: themeConfig.primary } : {}}');

// focus:border-purple-300
c = c.replace(/focus:border-purple-300/g, 'focus:border-blue-300'); // Or we can use a generic focus style, tailwind doesn't support dynamic ring well easily without inline. Just change slightly.

// Replace line 1231: text-[11px] font-bold px-3 py-1.5 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 flex items-center border border-purple-200 transition-colors
c = c.replace(/className="text-\[11px\] font-bold px-3 py-1\.5 rounded-lg bg-purple-50 text-purple-700 hover:bg-purple-100 flex items-center border border-purple-200 transition-colors"/g,
  'className="text-[11px] font-bold px-3 py-1.5 rounded-lg flex items-center border transition-colors hover:brightness-95" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}');

// line 1367
c = c.replace(/className="text-\[11px\] font-bold px-3 py-1\.5 rounded-lg bg-white text-purple-600 hover:bg-purple-50 flex items-center border border-purple-200 shadow-sm transition-all hover:shadow"/g,
  'className="text-[11px] font-bold px-3 py-1.5 rounded-lg bg-white flex items-center border shadow-sm transition-all hover:shadow hover:brightness-95" style={{ color: themeConfig.primary, borderColor: themeConfig.border }}');

// line 1396: btn Matrix Scanning
c = c.replace(/className={`px-6 py-2\.5 rounded-xl font-bold uppercase text-xs flex items-center justify-center transition-all shadow-sm \$\{isMatrixScanning \? "bg-purple-100 text-purple-400" : "bg-purple-600 text-white hover:bg-purple-700 hover:shadow-md"\}`}/g,
  'className={`px-6 py-2.5 rounded-xl font-bold uppercase text-xs flex items-center justify-center transition-all shadow-sm ${isMatrixScanning ? "opacity-50" : "text-white hover:shadow-md brightness-100 hover:brightness-110"}`} style={{ backgroundColor: isMatrixScanning ? themeConfig.secondary : themeConfig.primary, color: isMatrixScanning ? themeConfig.primary : "white" }}');

fs.writeFileSync('components/Workspace.tsx', c);
