import React from 'react';
import { useParams, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { atomDark } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { posts } from '../data/posts';

const PostDetail = () => {
  const { id } = useParams();
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="page-container container fade-in">
        <h1 className="glow-text">POST <span>NOT FOUND</span></h1>
        <Link to="/" className="read-more" style={{ marginTop: '2rem' }}>RETURN HOME</Link>
      </div>
    );
  }

  return (
    <div className="page-container container fade-in">
      <div className="post-header">
        <span className="post-category">{post.category}</span>
        <h1 className="glow-text">{post.title}</h1>
        <div className="post-meta">
          <span>Date: {post.date}</span>
        </div>
      </div>

      <div className="post-content-body glass">
        <ReactMarkdown
          components={{
            code({ node, inline, className, children, ...props }) {
              const match = /language-(\w+)/.exec(className || '');
              return !inline && match ? (
                <SyntaxHighlighter
                  style={atomDark}
                  language={match[1]}
                  PreTag="div"
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              ) : (
                <code className={className} {...props}>
                  {children}
                </code>
              );
            },
          }}
        >
          {post.content}
        </ReactMarkdown>
      </div>

      <div className="post-navigation">
        <Link to={post.category === 'Tech' ? '/tech' : '/games'} className="read-more">
          ← BACK TO LIST
        </Link>
      </div>

      <style jsx>{`
        .page-container {
          padding-top: 5rem;
          padding-bottom: 5rem;
          max-width: 800px;
        }
        .post-header {
          margin-bottom: 3rem;
          text-align: center;
        }
        .post-category {
          color: var(--accent-primary);
          font-weight: 800;
          text-transform: uppercase;
          letter-spacing: 2px;
          font-size: 0.9rem;
        }
        .post-header h1 {
          font-size: 3rem;
          margin: 1rem 0;
        }
        .post-meta {
          color: var(--text-secondary);
          font-size: 0.9rem;
        }
        .post-content-body {
          padding: 3rem;
          line-height: 1.8;
          font-size: 1.1rem;
          color: var(--text-primary);
        }
        .post-content-body h2 {
          margin: 2rem 0 1rem;
          color: var(--accent-primary);
        }
        .post-content-body p {
          margin-bottom: 1.5rem;
        }
        .post-navigation {
          margin-top: 4rem;
          display: flex;
          justify-content: center;
        }
        .read-more {
          background: none;
          border: 1px solid var(--accent-primary);
          color: var(--accent-primary);
          padding: 0.8rem 2rem;
          border-radius: 8px;
          font-weight: 800;
          transition: all 0.3s ease;
        }
        .read-more:hover {
          background: var(--accent-primary);
          color: #000;
          box-shadow: 0 0 20px var(--glow-primary);
        }
      `}</style>
    </div>
  );
};

export default PostDetail;
