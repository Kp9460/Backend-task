const mongoose = require("mongoose")

const followSchema = new mongoose.Schema({
    follower: {
        type: String,
        required: true
    },
    followee: {
        type: String,
        required: true
    },
    status: {
        type: String,
        default: "Pending",
        enum: {
            values: ["Pending", "Accepted", "Rejected"],
            message: "status can only be pending, accepted or rejected."
        }
    }
},   {timestamps: true}
)

followSchema.index({ follower: 1, followee: 1 }, { unique: true })

const followModel = mongoose.model("follows", followSchema)

module.exports = followModel