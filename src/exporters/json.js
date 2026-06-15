const fs = require('fs');
const path = require('path');
module.exports = (data, outputDir) => {
  const file = path.join(outputDir, `${data.username}.json`);
  fs.writeFileSync(file, JSON.stringify(data, null, 2));
  return file;
};
