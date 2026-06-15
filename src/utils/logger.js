const colors = { reset: '\x1b[0m', red: '\x1b[31m', green: '\x1b[32m', yellow: '\x1b[33m', cyan: '\x1b[36m' };
const log = (color, prefix, msg) => console.log(`${color}[${prefix}] ${msg}${colors.reset}`);
module.exports = {
  info: (msg) => log(colors.cyan, 'INFO', msg),
  success: (msg) => log(colors.green, 'SUCCESS', msg),
  warn: (msg) => log(colors.yellow, 'WARN', msg),
  error: (msg) => log(colors.red, 'ERROR', msg)
};
