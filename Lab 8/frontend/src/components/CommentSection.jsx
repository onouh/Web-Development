import { useState, useEffect } from 'react';
import { addComment, getComments } from '../api';

export default function CommentSection({ postId }) {
  const [comments, setComments] = useState([]);
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadComments();
  }, [postId]);

  async function loadComments() {
    try {
      setLoading(true);
      setError(null);
      const data = await getComments(postId);
      setComments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  async function handleAddComment(event) {
    event.preventDefault();
    if (!content.trim()) {
      return;
    }
    try {
      setError(null);
      const newComment = await addComment(postId, {
        content: content.trim(),
        author: author.trim() || undefined,
      });
      setComments((prev) => [...prev, newComment]);
      setContent('');
      setAuthor('');
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return <div className="loading-state">Loading comments...</div>;
  }

  if (error) {
    return <div className="error-state">{error}</div>;
  }

  return (
    <section className="comment-section">
      <h2 className="comment-section-title">Comments</h2>

      <form onSubmit={handleAddComment} className="comment-form">
        <div className="form-group">
          <label className="form-label" htmlFor="comment-author">
            Your name (optional)
          </label>
          <input
            id="comment-author"
            className="form-input"
            value={author}
            onChange={(event) => setAuthor(event.target.value)}
            placeholder="Anonymous"
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="comment-content">
            Comment
          </label>
          <textarea
            id="comment-content"
            className="form-textarea"
            value={content}
            onChange={(event) => setContent(event.target.value)}
            placeholder="Write a comment..."
          />
        </div>
        <button type="submit" className="btn btn-primary">
          Add Comment
        </button>
      </form>

      <div className="comment-list">
        {comments.length === 0 ? (
          <p className="empty-state">No comments yet.</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment">
              <div className="comment-header">
                <span className="comment-author">{comment.author}</span>
                <span className="comment-date">
                  {new Date(comment.createdAt).toLocaleString()}
                </span>
              </div>
              <p className="comment-content">{comment.content}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
