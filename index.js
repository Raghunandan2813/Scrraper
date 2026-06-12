const fs = require('fs');
const username = process.argv[2] || 'instagram';
const url = `https://www.instagram.com/api/v1/users/web_profile_info/?username=${username}`;
const headers = {
  'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
  'x-ig-app-id': '936619743392459',
  Referer: `https://www.instagram.com/${username}/`
};
fetch(url, { headers })
  .then(res => res.json())
  .then(json => {
    const u = json.data.user;
    fs.writeFileSync(`${username}.json`, JSON.stringify({
      username: u.username, fullName: u.full_name, bio: u.biography,
      followers: u.edge_followed_by.count, following: u.edge_follow.count, posts: u.edge_owner_to_timeline_media.count
    }, null, 2));
  })
  .catch(() => {
    fetch(`https://www.instagram.com/${username}/`, { headers }).then(res => res.text()).then(html => {
      const desc = (html.match(/<meta[^>]*property=["']og:description["'][^>]*content=["']([^"']+)["']/i) || [])[1] || '';
      const match = desc.match(/([\d,.]+[MK]?)\s+Followers,\s+([\d,.]+[MK]?)\s+Following,\s+([\d,.]+[MK]?)\s+Posts/);
      fs.writeFileSync(`${username}.json`, JSON.stringify({ username, bio: desc, followers: match ? match[1] : 0, following: match ? match[2] : 0, posts: match ? match[3] : 0 }, null, 2));
    });
  });
