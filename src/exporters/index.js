const exportJson = require('./json');
const exportCsv = require('./csv');
const exportMd = require('./md');
const fs = require('fs');
module.exports = (data, format) => {
  const outDir = './data';
  if (!fs.existsSync(outDir)) fs.mkdirSync(outDir);
  if (format === 'csv') return exportCsv(data, outDir);
  if (format === 'md') return exportMd(data, outDir);
  return exportJson(data, outDir);
};
