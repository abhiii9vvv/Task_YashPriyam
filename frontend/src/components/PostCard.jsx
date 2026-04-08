import React, { useState } from 'react';
import './PostCard.css';

const PostCard = ({ post }) => {
  const [copied, setCopied] = useState(false);
  const avatarColor = `hsl(${(post.userId * 47) % 360}, 65%, 55%)`;
  const initial = post.title.charAt(0).toUpperCase();

  const handleCopy = () => {
    navigator.clipboard.writeText(`${post.title}\n\n${post.body}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article className="post-card">
      <div className="post-card__header">
        <div
          className="post-card__avatar"
          style={{ background: avatarColor }}
          aria-label={`User ${post.userId}`}
        >
          {initial}
        </div>
        <div className="post-card__meta">
          <span className="post-card__user">User #{post.userId}</span>
          <span className="post-card__id">Post #{post.postId}</span>
        </div>
        <button 
          className="post-card__copy" 
          onClick={handleCopy}
          aria-label="Copy post content"
          title="Copy post content"
        >
          {copied ? '✓' : '⧉'}
        </button>
      </div>

      <h2 className="post-card__title">{post.title}</h2>
      <p className="post-card__body">{post.body}</p>
    </article>
  );
};

export default PostCard;
