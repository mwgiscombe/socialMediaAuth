const express = require('express')
const router = express.Router()
const {isAuthenticated, isCommentAuthor, isCommentOrPostAuthor} = require('../middlewares/auth')
const {
  fetchComments,
  createComment,
  updateComment,
  deleteComment,
} = require('../controllers/comment.controllers')
router.use(isAuthenticated) //use this middleaer on all these routes
router.get('/comments', fetchComments)

router.post('/comments', createComment)

router.patch('/comments/:id', isCommentAuthor, updateComment)

router.delete('/comments/:id', isCommentOrPostAuthor, deleteComment)

module.exports = router