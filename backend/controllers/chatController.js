const Conversation = require('../models/Conversation');
const Message = require('../models/Message');

const fetchChats = async (req, res) => {
    try {
        const chats = await Conversation.find({ participants: { $elemMatch: { $eq: req.user._id } } })
            .populate('participants', '-password')
            .populate('latestMessage')
            .sort({ updatedAt: -1 });

        res.status(200).json(chats);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const fetchMessages = async (req, res) => {
    try {
        const messages = await Message.find({ conversationId: req.params.id })
            .populate("senderId", "username profilePicture email")
            .populate("conversationId");

        res.json(messages);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

// Create a new conversaton or get existing one between users
const accessChat = async (req, res) => {
    const { userId } = req.body;

    if (!userId) {
        return res.status(400).json({ message: "UserId param not sent with request" });
    }

    var isChat = await Conversation.find({
        $and: [
            { participants: { $elemMatch: { $eq: req.user._id } } },
            { participants: { $elemMatch: { $eq: userId } } },
        ],
    })
        .populate("participants", "-password")
        .populate("latestMessage");

    if (isChat.length > 0) {
        res.send(isChat[0]);
    } else {
        var chatData = {
            participants: [req.user._id, userId],
        };

        try {
            const createdChat = await Conversation.create(chatData);
            const FullChat = await Conversation.findOne({ _id: createdChat._id }).populate(
                "participants",
                "-password"
            );
            res.status(200).json(FullChat);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    }
};

module.exports = { fetchChats, fetchMessages, accessChat };
