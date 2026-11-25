'use strict';

/**
 * Request validation middleware.
 * Validates required fields and returns 400 Bad Request for invalid input.
 */

function validatePostFields(req, res, next) {
  const { title, content } = req.body;

  if (title === undefined || title === null || String(title).trim() === '') {
    return res.status(400).json({ error: 'title is required' });
  }

  if (content === undefined || content === null || String(content).trim() === '') {
    return res.status(400).json({ error: 'content is required' });
  }

  next();
}

function validateCommentContent(req, res, next) {
  const { content } = req.body;

  if (content === undefined || content === null || String(content).trim() === '') {
    return res.status(400).json({ error: 'content is required' });
  }

  next();
}

module.exports = {
  validatePostFields,
  validateCommentContent,
};
