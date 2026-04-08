const express = require('express');
const router = express.Router();
const {
  fetchAndSavePosts,
  getAllPosts,
  getPostById,
} = require('../services/postService');

// POST /api/posts/fetch — Fetch from JSONPlaceholder and upsert into MongoDB
router.post('/fetch', async (req, res) => {
  try {
    const result = await fetchAndSavePosts();
    res.status(200).json({
      success: true,
      message: 'Posts fetched and saved successfully',
      data: result,
    });
  } catch (error) {
    console.error('Error fetching posts:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch posts from JSONPlaceholder',
      error: error.message,
    });
  }
});

// GET /api/posts — Get all posts with optional pagination (?page=1&limit=20)
router.get('/', async (req, res) => {
  try {
    const { page = 1, limit = 100 } = req.query;
    const result = await getAllPosts({
      page: parseInt(page),
      limit: parseInt(limit),
    });
    res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error('Error getting posts:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve posts',
      error: error.message,
    });
  }
});

// GET /api/posts/:id — Get a single post by postId
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (isNaN(id)) {
      return res.status(400).json({
        success: false,
        message: 'Post ID must be a number',
      });
    }
    const post = await getPostById(id);
    if (!post) {
      return res.status(404).json({
        success: false,
        message: `Post with id ${id} not found`,
      });
    }
    res.status(200).json({ success: true, data: post });
  } catch (error) {
    console.error('Error getting post:', error.message);
    res.status(500).json({
      success: false,
      message: 'Failed to retrieve post',
      error: error.message,
    });
  }
});

module.exports = router;
