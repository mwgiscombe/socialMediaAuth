const dns = require("node:dns/promises"); dns.setServers(["1.1.1.1", "8.8.8.8"]);
const express = require('express')
const mongoose = require('mongoose')
const dotenv = require('dotenv')
dotenv.config()

const userRoutes = require('./src/routes/user.routes')
const postRoutes = require('./src/routes/post.routes')
const commentRoutes = require('./src/routes/comment.routes')

const app = express()

app.use(express.urlencoded({ extended: false }))
app.use('/uploads', express.static('uploads'))

app.use('', userRoutes)
app.use('', postRoutes)
app.use('', commentRoutes)

app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Social Media API',
    now: new Date()
  })
})
  
mongoose.connect(process.env.MONGODB_URL)
  .then(() => {
    console.log('MongoDB connected successfully ✅')
    app.listen(process.env.PORT, () => {
      console.log(`Server is running on ${process.env.PORT} ✅`)
    })
  })




/*
  # Social Media App
    - Model
      - User
        - username (String, unique)
        - email (String, unique)
        - fullName (String)
        - bio (String)
        - profilePic (String)
        - timestamps (Date)
      - Post
        - author (ObjectId ref -> User)
        - content (String)
        - likes (Array[ObjectId ref -> User])
        - timestamps (Date)
      - Comment
        - post (ObjectId ref -> Post)
        - author (ObjectId ref -> User)
        - content (String)
        - timestamps (Date)


    Need to create:
    Middlware:
      -authentication
      -authorization


    - Routes: (all routes should be protected, except signup and signin)
      - users
        - GET /users (READ) --> available to anyone that is signed in, but remove email and password
        - POST /users (CREATE) --> 
            -change to :
              /users/signup to register for site
            -add:
              /users/signin to sign in to the site
        - PATCH /users/:id (UPDATE)
            -a user can update only their profile
        - DELETE /users/:id (DELETE)
            -a user can delete only their profile
      - posts
        - GET /posts?author= (READ)
        - POST /posts (CREATE)
            -a user can only create their own post (for their own account)
        - PATCH /posts/:id (UPDATE)
            -a post can only be updated by its owner/user
        - DELETE /posts/:id (DELETE)
            -a post can only be deleted by owner
        - POST /posts/:id/like-toggle (CREATE)
            -a post can only be liked/unliked by its creator/user
      - comment
        - GET /comments?postId= (GET)
        - POST /comments (CREATE)
        - PATCH /comments/:id (UPDATE)
        - DELETE /comments/:id (DELETE)
*/