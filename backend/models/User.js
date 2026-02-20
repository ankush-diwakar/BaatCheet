const mongoose = require('mongoose');

const userSchema = mongoose.Schema(
    {
        username: { type: String, required: true },
        email: { type: String, required: true, unique: true },
        password: { type: String, required: true },
        profilePicture: {
            type: String,
            default: "https://icon-library.com/images/anonymous-avatar-icon/anonymous-avatar-icon-25.jpg",
        },
        expoPushToken: { type: String, default: "" },
    },
    { timestamps: true }
);

const User = mongoose.model("User", userSchema);
module.exports = User;
