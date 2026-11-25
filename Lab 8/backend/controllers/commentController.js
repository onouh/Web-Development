'use strict';

const postService = require('../services/postStore');

function getComments(req, res) {
  const { id } = req.params;
  const comments = postService.getComments(id);

  if (comments === null) {
    return res.status(404).json({ error: 'Post not found' });
  }

  res.status(200).json(comments);
}

function addComment(req, res) {
  const { id } = req.params;
  const { content, author } = req.body;
  const comment = postService.addComment(id, { content, author });

  if (comment === null) {
    return res.status(404).json({ error: 'Post not found' });
  }

  res.status(201).json(comment);
}

module.exports = {
  getComments,
  addComment,
};
