import React from 'react';
import './PostSkeleton.css';

const PostSkeleton = () => {
  return (
    <article className="post-skeleton">
      <div className="post-skeleton__header">
        <div className="post-skeleton__avatar shimmer"></div>
        <div className="post-skeleton__meta">
          <div className="post-skeleton__line shimmer" style={{ width: '80px', height: '12px' }}></div>
          <div className="post-skeleton__line shimmer" style={{ width: '60px', height: '10px' }}></div>
        </div>
      </div>
      
      <div className="post-skeleton__title shimmer"></div>
      
      <div className="post-skeleton__body">
        <div className="post-skeleton__line shimmer" style={{ width: '100%' }}></div>
        <div className="post-skeleton__line shimmer" style={{ width: '90%' }}></div>
        <div className="post-skeleton__line shimmer" style={{ width: '75%' }}></div>
      </div>
    </article>
  );
};

export default PostSkeleton;
