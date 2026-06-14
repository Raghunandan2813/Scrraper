const fs = require('fs');
const { getHeaders } = require('./config');

module.exports = async function scrapeHtml(username) {
  const url = `https://www.instagram.com/${username}/`;
  const res = await fetch(url, { headers: getHeaders(username) });
  const html = await res.text();
  const desc = (html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i) || [])[1] || '';
  const match = desc.match(/([\d,.]+[MK]?)\s+Followers,\s+([\d,.]+[MK]?)\s+Following,\s+([\d,.]+[MK]?)\s+Posts/);
  fs.writeFileSync(`${username}.json`, JSON.stringify({
    username, bio: desc,
    followers: match ? match[1] : 0, following: match ? match[2] : 0, posts: match ? match[3] : 0
  }, null, 2));
};
