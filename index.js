const getArgs = require('./src/cli/args');
const promptUser = require('./src/cli/prompt');
const runScrape = require('./src/scraperRunner');
const exportData = require('./src/exporters');
const logger = require('./src/utils/logger');
async function main() {
  let { username, format } = getArgs();
  if (!username) username = await promptUser();
  if (!username) return logger.error('No username provided. Exiting.');
  try {
    const data = await runScrape(username);
    const file = exportData(data, format);
    logger.success(`Successfully scraped @${username}!`);
    logger.info(`Saved data to: ${file}`);
  } catch (err) {
    logger.error(`Failed to scrape @${username}: ${err.message}`);
  }
}
main();
