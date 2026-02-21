const express = require('express')
const router = express.Router()

const{isAuthenticated, isPostAuthor} = require('../middlewares/auth')


const {
  fetchPosts,
  createPost,
  updatePost,
  deletePost,
  togglePostLike
} = require('../controllers/post.controllers')
router.use(isAuthenticated) //use this middleaer on all these routes
router.get('/posts', fetchPosts)

router.post('/posts', createPost)

router.patch('/posts/:id', isPostAuthor, updatePost)

router.delete('/posts/:id', isPostAuthor, deletePost)

router.post('/posts/:id/like-toggle', togglePostLike)

module.exports = router