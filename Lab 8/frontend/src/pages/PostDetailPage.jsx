import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  getPostById,
  updatePost,
  deletePost,
} from '../api';
import CommentSection from '../components/CommentSection';

export default function PostDetailPage() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  useEffect(() => {
    loadPost();
  }, [id]);

  async function loadPost() {
    try {
      setLoading(true);
      setError(null);
      const post = await getPostById(id);
      setPost(post);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleUpdate(event) {
    event.preventDefault();
    if (!editTitle.trim() || !editContent.trim()) {
      return;
    }
    try {
      setError(null);
      const updated = await updatePost(id, {
        title: editTitle.trim(),
        content: editContent.trim(),
      });
      setPost(updated);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete() {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }
    try {
      setError(null);
      await deletePost(id);
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <div className="loading-state">Loading post...</div>;
  }

  if (error || !post) {
    return (
      <div className="not-found">
        <h1 className="not-found-title">{error || 'Post not found'}</h1>
        <Link to="/" className="btn btn-primary">Back to Feed</Link>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="page-header">
        <Link to="/" className="btn btn-outline btn-sm">
          Back to Feed
        </Link>
      </header>

      <article className="post-card">
        <h1 className="post-title">{editing ? <EditForm /> : post.title}</h1>
        {!editing && (
          <p className="post-meta">
            Created {new Date(post.createdAt).toLocaleString()}
          </p>
        )}
        <p className="post-content">
          {editing ? <EditForm /> : post.content}
        </p>
        <div className="post-actions">
          {editing ? (
            <>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="btn btn-outline btn-sm"
              >
                Cancel
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => {
                  setEditTitle(post.title);
                  setEditContent(post.content);
                  setEditing(true);
                }}
                className="btn btn-outline btn-sm"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={handleDelete}
                className="btn btn-danger btn-sm"
              >
                Delete
              </button>
            </>
          )}
        </div>
      </article>

      <CommentSection postId={id} />
    </div>
  );

  function EditForm() {
    return (
      <form onSubmit={handleUpdate} className="edit-form">
        <div className="form-group">
          <label className="form-label" htmlFor="detail-edit-title">Title</label>
          <input
            id="detail-edit-title"
            className="form-input"
            value={editTitle}
            onChange={(event) => setEditTitle(event.target.value)}
            autoFocus
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="detail-edit-content">Content</label>
          <textarea
            id="detail-edit-content"
            className="form-textarea"
            value={editContent}
            onChange={(event) => setEditContent(event.target.value)}
          />
        </div>
        <div className="post-actions" style={{ marginTop: 8 }}>
          <button type="submit" className="btn btn-primary">Save</button>
          <button
            type="button"
            onClick={() => setEditing(false)}
            className="btn btn-outline btn-sm"
          >
            Cancel
          </button>
        </div>
      </form>
    );
  }
}
