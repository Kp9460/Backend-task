const express = require("express")
const postRouter = express.Router()
const postController = require("../controller/post.controller")
const multer = require("multer")
const upload = multer({storage:multer.memoryStorage()})
const identifyUser = require("../middlewares/auth.middleware")

/** 
 * @route POST /api/posts [protected]
 * @description Create the post with the content and image (optional) provided in the route
*/
postRouter.post("/", upload.single("image"), identifyUser , postController.createPostController)


/**
 * @route GET /api/posts/ [protected]
 * @description Get all the posts created by the user that the request come from. 
 */ 
postRouter.get("/", identifyUser , postController.getPostController)


/**
 * @route GET /api/posts/details/:postId
 * @description return an detail about specific post with the id. also check whether
 */ 
postRouter.get("/details/:postId", identifyUser , postController.getPostDetailsController)

/**
 * @route /api/posts/like/:postId
 * @description like the post with the id provided in the request params.
 */
postRouter.post("/like/:postId", identifyUser,  postController.likePostController) 


module.exports = postRouter