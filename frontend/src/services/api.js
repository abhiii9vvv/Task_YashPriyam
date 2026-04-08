const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/**
 * Fetch all posts from the backend.
 * @param {number} page
 * @param {number} limit
 */
export const fetchPosts = async (page = 1, limit = 100) => {
  const res = await fetch(`${BASE_URL}/api/posts?page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to fetch posts`);
  const json = await res.json();
  return json.data; // { posts, total, page, limit }
};

/**
 * Trigger backend to pull posts from JSONPlaceholder into MongoDB.
 */
export const triggerFetch = async () => {
  const res = await fetch(`${BASE_URL}/api/posts/fetch`, { method: 'POST' });
  if (!res.ok) throw new Error(`HTTP ${res.status}: Failed to trigger fetch`);
  return res.json();
};

/**
 * Get a single post by postId.
 * @param {number} id
 */
export const fetchPostById = async (id) => {
  const res = await fetch(`${BASE_URL}/api/posts/${id}`);
  if (!res.ok) throw new Error(`HTTP ${res.status}: Post not found`);
  const json = await res.json();
  return json.data;
};
