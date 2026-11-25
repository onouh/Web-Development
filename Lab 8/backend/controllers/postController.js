'use strict';

const postService = require('../services/postStore');

function getAllPosts(req, res) {
  const posts = postService.getAllPosts();
  res.status(200).json(posts);
}

function createPost(req, res) {
  const { title, content } = req.body;
  const post = postService.createPost({ title, content });
  res.status(201).json(post);
}

function updatePost(req, res) {
  const { id } = req.params;
  const { title, content } = req.body;
  const post = postService.updatePost(id, { title, content });

  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }

  res.status(200).json(post);
}

function getPostById(req, res) {
  const { id } = req.params;
  const post = postService.findPost(id);

  if (!post) {
    return res.status(404).json({ error: 'Post not found' });
  }

  res.status(200).json(post);
}

function deletePost(req, res) {
  const { id } = req.params;
  const existed = postService.deletePost(id);

  if (!existed) {
    return res.status(404).json({ error: 'Post not found' });
  }

  res.status(204).send();
}

module.exports = {
  getAllPosts,
  getPostById,
  createPost,
  updatePost,
  deletePost,
};
