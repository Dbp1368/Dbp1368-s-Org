const fs = require('fs');

let files = [
  'components/Workspace.tsx',
  'components/StudentListView.tsx',
  'components/WelcomeModal.tsx',
  'components/NavigationSidebar.tsx',
  'components/StandardsModal.tsx',
  'components/ResultModal.tsx',
  'components/AssessmentWorkspace.tsx'
];

files.forEach(f => {
  if (fs.existsSync(f)) {
    let c = fs.readFileSync(f, 'utf8');

    // Navigation Sidebar
    c = c.replace(/className={`w-full flex items-center px-3 py-2\.5 rounded-lg text-sm font-medium transition-colors \$\{isActive \? "bg-blue-50 text-blue-700 shadow-sm border border-blue-100" : "text-gray-700 bg-transparent border border-transparent hover:bg-gray-50"\}`}/g,
      'className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border ${isActive ? "shadow-sm" : "border-transparent hover:bg-gray-50"}`} style={isActive ? { backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border } : { color: "#374151" }}');
    
    // Also subItems
    c = c.replace(/className={`w-full flex items-center px-3 py-2\.5 rounded-lg text-sm font-medium transition-colors relative \$\{subItem.isActive \? "text-blue-700 font-bold" : "text-gray-600 bg-transparent hover:bg-gray-50 hover:text-gray-900"\}`}/g,
      'className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors relative ${subItem.isActive ? "font-bold" : "bg-transparent hover:bg-gray-50 hover:text-gray-900"}`} style={subItem.isActive ? { color: themeConfig.primary } : { color: "#4B5563" }}');

    c = c.replace(/className={`w-full flex items-center px-3 py-2\.5 rounded-lg text-sm font-medium transition-colors \$\{item.isActive \? "bg-blue-50 text-blue-700 shadow-sm border border-blue-100" : "text-gray-700 bg-transparent border border-transparent hover:bg-gray-50"\}`}/g,
      'className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border ${item.isActive ? "shadow-sm" : "border-transparent hover:bg-gray-50"}`} style={item.isActive ? { backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border } : { color: "#374151" }}');

    // WelcomeModal
    c = c.replace(/ className="w-14 h-14 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-xl flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner"/g,
      ' className="w-14 h-14 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0 group-hover:scale-110 transition-transform shadow-inner" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary }}');
    c = c.replace(/className="flex items-center gap-5 p-5 rounded-2xl border border-blue-100 bg-blue-50\/50 hover:bg-blue-50 transition-colors group shadow-sm"/g,
      'className="flex items-center gap-5 p-5 rounded-2xl border transition-colors group shadow-sm bg-opacity-50 hover:bg-opacity-100" style={{ borderColor: themeConfig.border, backgroundColor: themeConfig.secondary }}');
    c = c.replace(/className="font-bold text-blue-600"/g,
      'className="font-bold" style={{ color: themeConfig.primary }}');

    // StudentListView
    c = c.replace(/className="mb-2 p-2 bg-blue-50 border border-blue-100 rounded text-xs text-blue-800 leading-relaxed font-medium"/g,
      'className="mb-2 p-2 rounded text-xs leading-relaxed font-medium border" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}');

    // Workspace.tsx step 1 highlight
    c = c.replace(/className="p-3 bg-indigo-50 rounded-full mb-3 text-indigo-600"/g,
      'className="p-3 rounded-full mb-3" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary }}');
    c = c.replace(/className="text-xs md:text-sm font-black text-indigo-900 uppercase tracking-widest"/g,
      'className="text-xs md:text-sm font-black uppercase tracking-widest" style={{ color: themeConfig.primary }}');

    // Workspace.tsx headers
    c = c.replace(/className="font-bold text-blue-800 mb-3 uppercase text-xs flex items-center"/g,
      'className="font-bold mb-3 uppercase text-xs flex items-center" style={{ color: themeConfig.primary }}');
    c = c.replace(/className="p-4 bg-blue-50 rounded-xl border border-blue-100 shadow-sm"/g,
      'className="p-4 rounded-xl border shadow-sm" style={{ backgroundColor: themeConfig.secondary, borderColor: themeConfig.border }}');
    c = c.replace(/className="px-2 py-0\.5 bg-blue-50 text-blue-700 border border-blue-100 text-xs font-bold rounded-full shadow-sm"/g,
      'className="px-2 py-0.5 border text-xs font-bold rounded-full shadow-sm" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}');

    // Workspace "Đạt (A):" inline text
    c = c.replace(/className="text-blue-600 mt-0\.5 shrink-0"/g,
      'className="mt-0.5 shrink-0" style={{ color: themeConfig.primary }}');
    c = c.replace(/className="text-blue-700">Đạt \(A\):/g,
      '">Đạt (A):'); // keep default tailwind color removed, leave as is, since it has style on parent maybe?
    c = c.replace(/<b className="text-blue-700">Đạt \(A\):<\/b>/g,
      '<b style={{ color: themeConfig.primary }}>Đạt (A):</b>');
    c = c.replace(/className="inline-flex items-center justify-center px-4 py-1\.5 rounded-full bg-blue-50 text-blue-600 text-\[10px\] font-black uppercase tracking-widest mb-4 border border-blue-100\/50"/g,
      'className="inline-flex items-center justify-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest mb-4 border" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border }}');
    
    // StandardsModal.tsx
    c = c.replace(/className="bg-blue-50 border border-blue-100 p-4 rounded-xl shadow-sm mb-6"/g,
      'className="border p-4 rounded-xl shadow-sm mb-6" style={{ backgroundColor: themeConfig.secondary, borderColor: themeConfig.border }}');
    c = c.replace(/className="text-xs font-black text-blue-800 uppercase mb-3 flex items-center"/g,
      'className="text-xs font-black uppercase mb-3 flex items-center" style={{ color: themeConfig.primary }}');
    c = c.replace(/className="font-bold text-blue-700 w-16 shrink-0"/g,
      'className="font-bold w-16 shrink-0" style={{ color: themeConfig.primary }}');
    c = c.replace(/className="absolute -left-3 top-0 bottom-0 w-1 bg-blue-500 rounded-full"/g,
      'className="absolute -left-3 top-0 bottom-0 w-1 rounded-full" style={{ backgroundColor: themeConfig.primary }}');
    c = c.replace(/className="text-sm font-black text-blue-700 uppercase mb-2 flex items-center"/g,
      'className="text-sm font-black uppercase mb-2 flex items-center" style={{ color: themeConfig.primary }}');
    c = c.replace(/className="w-1\.5 h-1\.5 rounded-full bg-blue-400 mt-1\.5 mr-2 shrink-0"/g,
      'className="w-1.5 h-1.5 rounded-full mt-1.5 mr-2 shrink-0" style={{ backgroundColor: themeConfig.primary }}');
    c = c.replace(/className="bg-blue-50 text-blue-800 font-bold uppercase"/g,
      'className="font-bold uppercase" style={{ backgroundColor: themeConfig.secondary, color: themeConfig.primary }}');

    fs.writeFileSync(f, c);
  }
});
