const axios = require('axios');
const Post = require('../models/Post');

const JSONPLACEHOLDER_URL = 'https://jsonplaceholder.typicode.com/posts';

/**
 * Fetches all posts from JSONPlaceholder and upserts them into MongoDB.
 * Returns a summary of the operation.
 */
const fetchAndSavePosts = async () => {
  const response = await axios.get(JSONPLACEHOLDER_URL, { timeout: 10000 });
  const posts = response.data;

  const bulkOps = posts.map((post) => ({
    updateOne: {
      filter: { postId: post.id },
      update: {
        $set: {
          postId: post.id,
          userId: post.userId,
          title: post.title,
          body: post.body,
        },
      },
      upsert: true,
    },
  }));

  const result = await Post.bulkWrite(bulkOps);

  return {
    fetched: posts.length,
    upserted: result.upsertedCount,
    modified: result.modifiedCount,
  };
};

/**
 * Get all posts from MongoDB with optional pagination.
 */
const getAllPosts = async ({ page = 1, limit = 100 } = {}) => {
  const skip = (page - 1) * limit;
  const [posts, total] = await Promise.all([
    Post.find({}).sort({ postId: 1 }).skip(skip).limit(limit).lean(),
    Post.countDocuments(),
  ]);
  return { posts, total, page: Number(page), limit: Number(limit) };
};

/**
 * Get a single post by its JSONPlaceholder postId.
 */
const getPostById = async (id) => {
  const post = await Post.findOne({ postId: Number(id) }).lean();
  return post;
};

/**
 * Search posts by title or body (case-insensitive regex).
 */
const searchPosts = async (query) => {
  if (!query || query.trim() === '') {
    return Post.find({}).sort({ postId: 1 }).limit(100).lean();
  }
  const regex = new RegExp(query.trim(), 'i');
  return Post.find({
    $or: [{ title: regex }, { body: regex }],
  })
    .sort({ postId: 1 })
    .limit(50)
    .lean();
};

module.exports = { fetchAndSavePosts, getAllPosts, getPostById, searchPosts };
