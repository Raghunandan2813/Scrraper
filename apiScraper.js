const fs = require('fs');
const { getHeaders } = require('./config');

module.exports = async function scrapeApi(username) {
  const url = `https://www.instagram.com/api/v1/users/web_profile_info/?username=${username}`;
  const res = await fetch(url, { headers: getHeaders(username) });
  const json = await res.json();
  const u = json.data.user;
  fs.writeFileSync(`${username}.json`, JSON.stringify({
    username: u.username, fullName: u.full_name, bio: u.biography,
    followers: u.edge_followed_by.count, following: u.edge_follow.count, posts: u.edge_owner_to_timeline_media.count
  }, null, 2));
};
