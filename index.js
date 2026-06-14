const scrapeApi = require('./apiScraper');
const scrapeHtml = require('./htmlScraper');

const username = process.argv[2] || 'instagram';

scrapeApi(username)
  .then(() => console.log(`Scraped ${username} via API`))
  .catch(() => {
    scrapeHtml(username)
      .then(() => console.log(`Scraped ${username} via HTML fallback`))
      .catch((err) => console.error(`Failed: ${err.message}`));
  });
