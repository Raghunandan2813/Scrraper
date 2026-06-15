const fs = require('fs');
const path = require('path');
module.exports = (data, outputDir) => {
  const file = path.join(outputDir, `${data.username}.csv`);
  const headers = Object.keys(data).join(',');
  const values = Object.values(data).map(v => `"${String(v).replace(/"/g, '""')}"`).join(',');
  fs.writeFileSync(file, `${headers}\n${values}`);
  return file;
};
