const mongoose = require("mongoose")

const userSchema = new mongoose.Schema({
    userName: {
        type: String,
        unique: [true, "User name is already exists"],
        required: [true, "User name is required"]
    },
    email: {
        type: String,
        unique: [true, "This email is already used try other email address"],
        required: [true, "Email is required"]
    },
    password: {
        type: String,
        required: [true, "Password is required"]
    },
    bio: String,
    profileImage: {
        type: String,
        default: "https://ik.imagekit.io/kp2003/default-image.webp"
    }
})

const userModel = mongoose.model("users", userSchema)


module.exports = userModel