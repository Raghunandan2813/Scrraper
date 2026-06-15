module.exports = () => {
  const args = process.argv.slice(2);
  const format = args.find(a => a.startsWith('--format='))?.split('=')[1] || 'json';
  const username = args.find(a => !a.startsWith('-'));
  return { username, format };
};
