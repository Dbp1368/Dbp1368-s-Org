const fs = require('fs');
let c = fs.readFileSync('components/NavigationSidebar.tsx', 'utf8');

// Replace duplicate styles. 
// Just find the block where the second style is defined and remove it.

c = c.replace(/className=\{\`w-full flex items-center px-3 py-2\.5 rounded-lg text-sm font-medium transition-colors border \$\{isActive \? "shadow-sm" : "border-transparent hover:bg-gray-50"\}\`\} style=\{isActive \? \{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border \} : \{ color: "#374151" \}\}\n\s*style=\{\n\s*isActive\n[\s\S]*?:\n[\s\S]*?\}\n\s*\}/g,
  'className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border ${isActive ? "shadow-sm" : "border-transparent hover:bg-gray-50"}`} style={isActive ? { backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border } : { color: "#374151" }}');

c = c.replace(/style=\{subItem\.isActive \? \{ color: themeConfig\.primary \} : \{ color: "#4B5563" \}\}\n\s*style=\{\n\s*subItem.isActive\n[\s\S]*?:\n[\s\S]*?\}\n\s*\}/g,
  'style={subItem.isActive ? { color: themeConfig.primary } : { color: "#4B5563" }}');

c = c.replace(/className=\{\`w-full flex items-center px-3 py-2\.5 rounded-lg text-sm font-medium transition-colors border \$\{item\.isActive \? "shadow-sm" : "border-transparent hover:bg-gray-50"\}\`\} style=\{item.isActive \? \{ backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border \} : \{ color: "#374151" \}\}\n\s*style=\{\n\s*item.isActive\n[\s\S]*?:\n[\s\S]*?\}\n\s*\}/g,
  'className={`w-full flex items-center px-3 py-2.5 rounded-lg text-sm font-medium transition-colors border ${item.isActive ? "shadow-sm" : "border-transparent hover:bg-gray-50"}`} style={item.isActive ? { backgroundColor: themeConfig.secondary, color: themeConfig.primary, borderColor: themeConfig.border } : { color: "#374151" }}');


fs.writeFileSync('components/NavigationSidebar.tsx', c);
