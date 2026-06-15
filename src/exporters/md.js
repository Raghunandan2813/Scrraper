const fs = require('fs');
const path = require('path');
module.exports = (data, outputDir) => {
  const file = path.join(outputDir, `${data.username}.md`);
  const content = `# Instagram Profile: @${data.username}\n\n` +
    `| Field | Value |\n| --- | --- |\n` +
    Object.entries(data).map(([k, v]) => `| **${k}** | ${v} |`).join('\n');
  fs.writeFileSync(file, content);
  return file;
};
