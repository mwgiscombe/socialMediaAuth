const jwt = require('jsonwebtoken')
const Post = require('../models/post.models')
const Comment = require('../models/comment.models')


// Authentication Middleware
const isAuthenticated = (req, res, next) => {
  try {
    const { token } = req.headers
    const {_id} = jwt.verify(token, process.env.JWT_SECRET_KEY)
    req._id = _id
  
    next()
  } catch (error) {
    return res.status(401).send('Authentication failed. Please login first')
  }
}

const isOwner = (req, res, next) => {
    const currentUserId = req._id
    if(currentUserId != req.params.id){ //checks if id matches the token supplied id
    return res.status(403).send('You aint authorized. You are not the owner of this profile') 
    }
    next()
  }

  const isPostAuthor = async(req, res, next) => {
   try{ 
    const currentUserId = req._id
    const postId = req.params.id
    const postAuthorId = await Post.findById(postId)
    
    if(currentUserId != postAuthorId){ //checks if id matches the token supplied id
    return res.status(403).send('You aint authorized. You are not the owner of this post') 
    }
    next()
  }catch(error) {
    return res.status(500).send('somethine went wrong')
    
  }
  }
  const isCommentAuthor = async(req, res, next) => {
   try{ 
    const currentUserId = req._id
    const commentId = req.params.id

    const comment = await Comment.findById(commentId)
    if(!comment){
        return res.send('no comment found')
    }

    const commentAuthor = comment.author
    
    if(currentUserId != commentAuthor){ //checks if id matches the token supplied id
    return res.status(403).send('You aint authorized. You are not the owner of this comment') 
    }
    next()
  }catch(error) {
    return res.status(500).send('somethine went wrong')
    
  }
  }

  const isCommentOrPostAuthor = async(req, res, next) => {
   try{ 
    const currentUserId = req._id
    const commentId = req.params.id

    const comment = await Comment.findById(commentId).populate('post')
    if(!comment){
        return res.status(500).send('no comment found')
    }
    const commentAuthor = comment.author
    
    if(currentUserId != commentAuthor || currentUserId != comment.post.author){ //checks if id matches the token supplied id
    return res.status(403).send('You aint authorized. You are not the owner of this comment or the owner of this post') 
    }
    next()
  }catch(error) {
    return res.status(500).send('somethine went wrong')
    
  }
  }


module.exports = {
  isAuthenticated,
  isOwner,
  isPostAuthor,
  isCommentAuthor,
  isCommentOrPostAuthor
  
}