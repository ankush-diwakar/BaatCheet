const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');

const authRoutes = require('./routes/authRoutes');
const chatRoutes = require('./routes/chatRoutes');
const Message = require('./models/Message');
const Conversation = require('./models/Conversation');

dotenv.config();
connectDB();

const app = express();
app.use(express.json()); // to accept JSON data
app.use(cors());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/chats', chatRoutes);

app.get('/', (req, res) => {
    res.send('API is running...');
});

const server = http.createServer(app);

// Socket.io initialization
const io = new Server(server, {
    cors: {
        origin: "*",
    },
});

io.on('connection', (socket) => {
    console.log('Connected to socket.io');

    // User connects logic
    socket.on('setup', (userData) => {
        socket.join(userData._id);
        socket.emit('connected');
    });

    // User joins a specific conversation room
    socket.on('join_room', (room) => {
        socket.join(room);
        console.log('User Joined Room: ' + room);
    });

    // Typing indicators
    socket.on('typing', ({ roomId, userId, username }) => socket.to(roomId).emit('user_typing', { userId, username }));
    socket.on('stop_typing', ({ roomId, userId }) => socket.to(roomId).emit('user_stopped_typing', { userId }));

    // Messaging handler
    socket.on('send_message', async (newMessagePayload) => {
        const { senderId, text, conversationId } = newMessagePayload;

        try {
            // Save message to DB
            const newMessage = await Message.create({ senderId, text, conversationId });
            await Conversation.findByIdAndUpdate(conversationId, { latestMessage: newMessage._id });

            // Populating the sender details before sending
            const fullMessage = await Message.findById(newMessage._id).populate("senderId", "username profilePicture");

            // Broadcast to the whole room
            io.to(conversationId).emit('receive_message', fullMessage);

        } catch (error) {
            console.error("Message save error: ", error.message);
        }
    });

    socket.on('disconnect', () => {
        console.log('USER DISCONNECTED');
    });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, console.log(`Server started on port ${PORT}`));
