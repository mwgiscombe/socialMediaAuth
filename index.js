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

    - Routes:
      - users
        - GET /users (READ)
        - POST /users (CREATE)
        - PATCH /users/:id (UPDATE)
        - DELETE /users/:id (DELETE)
      - posts
        - GET /posts?author= (READ)
        - POST /posts (CREATE)
        - PATCH /posts/:id (UPDATE)
        - DELETE /posts/:id (DELETE)
        - POST /posts/:id/like-toggle (CREATE)
      - comment
        - GET /comments?postId= (GET)
        - POST /comments (CREATE)
        - PATCH /comments/:id (UPDATE)
        - DELETE /comments/:id (DELETE)
*/