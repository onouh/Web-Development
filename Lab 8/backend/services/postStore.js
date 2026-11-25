'use strict';

/**
 * In-memory data store for posts and comments.
 * Encapsulated so it can be swapped for a real database later.
 */

const posts = new Map();

function generateId() {
  return String(Date.now() + Math.floor(Math.random() * 1000));
}

function now() {
  return new Date().toISOString();
}

function findPost(id) {
  return posts.get(id);
}

function getAllPosts() {
  return Array.from(posts.values()).map((post) => ({ ...post }));
}

function createPost({ title, content }) {
  const id = generateId();
  const createdAt = now();
  const post = {
    id,
    title,
    content,
    createdAt,
    comments: [],
  };
  posts.set(id, post);
  return { ...post };
}

function updatePost(id, { title, content }) {
  const post = posts.get(id);
  if (!post) {
    return null;
  }
  if (title !== undefined) {
    post.title = title;
  }
  if (content !== undefined) {
    post.content = content;
  }
  posts.set(id, post);
  return { ...post };
}

function deletePost(id) {
  const existed = posts.has(id);
  posts.delete(id);
  return existed;
}

function getComments(postId) {
  const post = posts.get(postId);
  if (!post) {
    return null;
  }
  return post.comments.map((comment) => ({ ...comment }));
}

function addComment(postId, { content, author }) {
  const post = posts.get(postId);
  if (!post) {
    return null;
  }
  const comment = {
    id: generateId(),
    content,
    author: author || 'Anonymous',
    createdAt: now(),
  };
  post.comments.push(comment);
  return { ...comment };
}

module.exports = {
  getAllPosts,
  createPost,
  updatePost,
  deletePost,
  getComments,
  addComment,
  findPost,
};
