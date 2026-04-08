import React from 'react';
import PostCard from './PostCard';
import PostSkeleton from './PostSkeleton';
import './PostList.css';

const PostList = ({ posts, isSearching, isLoading, viewMode = 'grid' }) => {
  if (isLoading) {
    return (
      <section className={`post-list ${viewMode === 'list' ? 'post-list--list' : ''}`} aria-label="Loading posts">
        {Array.from({ length: 9 }).map((_, i) => (
          <PostSkeleton key={i} />
        ))}
      </section>
    );
  }

  if (!posts || posts.length === 0) {
    return (
      <div className="post-list__empty">
        <div className="post-list__empty-icon">{isSearching ? '🔍' : '📪'}</div>
        <h3>{isSearching ? 'No results found' : 'No posts available'}</h3>
        <p>
          {isSearching
            ? 'Try a different search term or check spelling.'
            : 'Click "Load Posts" to fetch data from the server.'}
        </p>
      </div>
    );
  }

  return (
    <section className={`post-list ${viewMode === 'list' ? 'post-list--list' : ''}`} aria-label="Posts">
      {posts.map((post) => (
        <PostCard key={post.postId || post._id} post={post} />
      ))}
    </section>
  );
};

export default PostList;
