import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  getPosts,
  createPost,
  updatePost,
  deletePost,
} from '../api';
import PostCard from '../components/PostCard';

export default function FeedPage() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
    try {
      setLoading(true);
      setError(null);
      const data = await getPosts();
      setPosts(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleCreatePost(event) {
    event.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) {
      return;
    }
    try {
      setError(null);
      const created = await createPost({
        title: newTitle.trim(),
        content: newContent.trim(),
      });
      setPosts((prev) => [created, ...prev]);
      navigate(`/posts/${created.id}`);
      setNewTitle('');
      setNewContent('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleUpdatePost(event) {
    event.preventDefault();
    if (!editTitle.trim() || !editContent.trim()) {
      return;
    }
    try {
      setError(null);
      const updated = await updatePost(editingId, {
        title: editTitle.trim(),
        content: editContent.trim(),
      });
      setPosts((prev) =>
        prev.map((post) => (post.id === updated.id ? updated : post))
      );
      setEditingId(null);
      setEditTitle('');
      setEditContent('');
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDeletePost(id) {
    if (!window.confirm('Are you sure you want to delete this post?')) {
      return;
    }
    try {
      setError(null);
      await deletePost(id);
      setPosts((prev) => prev.filter((post) => post.id !== id));
    } catch (err) {
      setError(err.message);
    }
  }

  function startEdit(post) {
    setEditingId(post.id);
    setEditTitle(post.title);
    setEditContent(post.content);
  }

  function cancelEdit() {
    setEditingId(null);
    setEditTitle('');
    setEditContent('');
  }

  if (loading) {
    return (
      <div className="loading-state">Loading posts...</div>
    );
  }

  if (error) {
    return (
      <div className="error-state">
        {error}
        <button
          type="button"
          className="btn btn-primary"
          onClick={loadPosts}
          style={{ marginTop: 12 }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="page-header">
        <h1 className="page-title">Feed</h1>
        <Link to="/" className="btn btn-primary">Refresh</Link>
      </header>

      {error && (
        <div className="error-state" style={{ marginBottom: 16 }}>
          {error}
        </div>
      )}

      <form onSubmit={handleCreatePost} className="edit-form" style={{ marginBottom: 24 }}>
        <h3 className="comment-section-title">Create Post</h3>
        <div className="form-group">
          <label className="form-label" htmlFor="create-title">Title</label>
          <input
            id="create-title"
            className="form-input"
            value={newTitle}
            onChange={(event) => setNewTitle(event.target.value)}
            placeholder="Post title"
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="create-content">Content</label>
          <textarea
            id="create-content"
            className="form-textarea"
            value={newContent}
            onChange={(event) => setNewContent(event.target.value)}
            placeholder="What's happening?"
          />
        </div>
        <button type="submit" className="btn btn-primary">Create Post</button>
      </form>

      {editingId ? (
        <div className="post-card" style={{ marginBottom: 24 }}>
          <form onSubmit={handleUpdatePost} className="edit-form">
            <h3 className="comment-section-title">Edit Post</h3>
            <div className="form-group">
              <label className="form-label" htmlFor="edit-title">Title</label>
              <input
                id="edit-title"
                className="form-input"
                value={editTitle}
                onChange={(event) => setEditTitle(event.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label" htmlFor="edit-content">Content</label>
              <textarea
                id="edit-content"
                className="form-textarea"
                value={editContent}
                onChange={(event) => setEditContent(event.target.value)}
              />
            </div>
            <div className="post-actions" style={{ marginTop: 8 }}>
              <button type="submit" className="btn btn-primary">Save</button>
              <button
                type="button"
                onClick={cancelEdit}
                className="btn btn-outline btn-sm"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      ) : null}

      <h2 className="page-title" style={{ marginBottom: 12 }}>Posts</h2>

      {posts.length === 0 ? (
        <p className="empty-state">No posts yet. Create one above!</p>
      ) : (
        <div className="post-list">
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              onDelete={handleDeletePost}
            />
          ))}
        </div>
      )}
    </div>
  );
}
