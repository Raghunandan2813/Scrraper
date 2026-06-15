const getUA = require('./utils/ua');
module.exports = {
  getHeaders: (username) => ({
    'User-Agent': getUA(),
    'x-ig-app-id': '936619743392459',
    Referer: `https://www.instagram.com/${username}/`
  })
};
