'use strict';

const express = require('express');
const router = express.Router();
const postController = require('../controllers/postController');
const commentController = require('../controllers/commentController');
const { validatePostFields, validateCommentContent } = require('../middleware/validation');

router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPostById);
router.post('/', validatePostFields, postController.createPost);
router.put('/:id', validatePostFields, postController.updatePost);
router.delete('/:id', postController.deletePost);
router.get('/:id/comments', commentController.getComments);
router.post('/:id/comments', validateCommentContent, commentController.addComment);

module.exports = router;
