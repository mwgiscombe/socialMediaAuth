const express = require('express')
const router = express.Router()
const upload = require('../middlewares/upload')

const {isAuthenticated, isOwner} = require('../middlewares/auth')

const {
  fetchUsers,
  signupUser,
  signinUser,
  updateUser,
  deleteUser
} = require('../controllers/user.controllers')



router.get('/users', isAuthenticated, fetchUsers)

router.post('/users/signup', upload.single('profilePic'), signupUser)

router.post('/users/signin', signinUser)

router.patch('/users/:id',isAuthenticated, isOwner, updateUser)

router.delete('/users/:id', isAuthenticated,isOwner, deleteUser)

module.exports = router