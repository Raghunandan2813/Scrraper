const { getHeaders } = require('../config');
module.exports = async function scrapeHtml(username) {
  const url = `https://www.instagram.com/${username}/`;
  const res = await fetch(url, { headers: getHeaders(username) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const html = await res.text();
  const descMatch = html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i);
  const desc = descMatch ? descMatch[1] : '';
  const match = desc.match(/([\d,.]+[MK]?)\s+Followers,\s+([\d,.]+[MK]?)\s+Following,\s+([\d,.]+[MK]?)\s+Posts/);
  return {
    username,
    fullName: '',
    bio: desc,
    followers: match ? match[1] : 0,
    following: match ? match[2] : 0,
    posts: match ? match[3] : 0
  };
};
