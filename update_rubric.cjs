const fs = require("fs");

let content = fs.readFileSync("data/curriculum.ts", "utf-8");

// Extract the CURRICULUM_DATA array
const match = content.match(/export const CURRICULUM_DATA:\s*CurriculumStandard\[\]\s*=\s*(\[[\s\S]*\]);/);
if (match) {
  let data = eval(match[1]);
  data = data.map(item => {
    if (item.grading_matrix && (!item.rubric || item.rubric.length === 0)) {
       item.rubric = item.grading_matrix.map(m => ({
         criteria: m.criteria,
         good: m.levels.good,
         pass: m.levels.pass,
         improvement: m.levels.fail
       }));
    }
    return item;
  });
  
  const newDataStr = JSON.stringify(data, null, 2);
  content = content.replace(/export const CURRICULUM_DATA:\s*CurriculumStandard\[\]\s*=\s*\[[\s\S]*\];/, `export const CURRICULUM_DATA: CurriculumStandard[] = ${newDataStr};`);
  fs.writeFileSync("data/curriculum.ts", content);
  console.log("Updated data/curriculum.ts with rubric from grading_matrix");
} else {
  console.log("Could not find CURRICULUM_DATA");
}
