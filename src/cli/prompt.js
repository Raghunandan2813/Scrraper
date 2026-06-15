const readline = require('readline');
module.exports = () => new Promise((resolve) => {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  rl.question('Enter Instagram username: ', (answer) => {
    rl.close();
    resolve(answer.trim());
  });
});
