const mongoose = require('mongoose');

const postSchema = new mongoose.Schema(
  {
    postId: {
      type: Number,
      required: true,
      unique: true,
      index: true,
    },
    userId: {
      type: Number,
      required: true,
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    body: {
      type: String,
      required: true,
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

// Text index for efficient search
postSchema.index({ title: 'text', body: 'text' });

const Post = mongoose.model('Post', postSchema);

module.exports = Post;
