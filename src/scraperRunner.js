const scrapeApi = require('./scrapers/api');
const scrapeHtml = require('./scrapers/html');
const logger = require('./utils/logger');
module.exports = async (username) => {
  try {
    logger.info(`Attempting API scraping for @${username}...`);
    return await scrapeApi(username);
  } catch (err) {
    logger.warn(`API scraping failed (${err.message}). Trying HTML fallback...`);
    return await scrapeHtml(username);
  }
};
