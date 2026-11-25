import { Link } from 'react-router-dom';

export default function PostCard({ post, onDelete }) {
  return (
    <article className="post-card">
      <div className="post-card-header">
        <div>
          <h3 className="post-title">{post.title}</h3>
          <p className="post-meta">
            Created {new Date(post.createdAt).toLocaleString()}
          </p>
        </div>
        <div className="post-actions">
          <Link to={`/posts/${post.id}`} className="btn btn-outline btn-sm">
            View Comments
          </Link>
          <button
            onClick={() => onDelete(post.id)}
            className="btn btn-danger btn-sm"
          >
            Delete
          </button>
        </div>
      </div>
      <p className="post-content">{post.content}</p>
    </article>
  );
}
