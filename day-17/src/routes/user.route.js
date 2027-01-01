const express = require("express")
const userController = require("../controller/user.controller")
const identifyUser = require("../middlewares/auth.middleware")

const userRouter = express.Router()

/**
 * @route POST /api/users/follow/:userId
 * @description follow a user
 * @access Private
 */ 
userRouter.post("/follow/:username", identifyUser, userController.followUserController)


/**
 * @route POST /api/users/unfollow/:userId
 * @description unfollow a user
 * @access Private
 */ 
userRouter.post("/unfollow/:username", identifyUser, userController.unFollowUserController)


/**
 * @route POST /api/users/accept/:username
 * @description Accept follow request
 * @access Private
 */
userRouter.post("/accept/:username", identifyUser, userController.acceptFollowRequestController)


/**
 * @route POST /api/users/reject/:username
 * @description Reject follow request
 * @access Private
 */
userRouter.post("/reject/:username", identifyUser, userController.rejectFollowRequestController)


module.exports = userRouter