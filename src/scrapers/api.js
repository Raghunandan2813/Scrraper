const { getHeaders } = require('../config');
module.exports = async function scrapeApi(username) {
  const url = `https://www.instagram.com/api/v1/users/web_profile_info/?username=${username}`;
  const res = await fetch(url, { headers: getHeaders(username) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const json = await res.json();
  const u = json.data.user;
  if (!u) throw new Error('User not found in API response');
  return {
    username: u.username,
    fullName: u.full_name || '',
    bio: u.biography || '',
    followers: u.edge_followed_by?.count || 0,
    following: u.edge_follow?.count || 0,
    posts: u.edge_owner_to_timeline_media?.count || 0
  };
};
