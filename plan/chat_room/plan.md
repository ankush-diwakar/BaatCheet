# Real-Time Chat Room

## Overview
The core messaging interface where users send and receive text messages in real-time within a specific conversation.

## UI/UX Design Guidelines
- **Font**: Poppins
- **Color Palette**:
  - **Light Mode**: Background - Light gray/white. Sent Bubble - Light Blue (#1DA1F2). Received Bubble - White with Blue outline/shadow.
  - **Dark Mode**: Background - Matte Black. Sent Bubble - Light Blue. Received Bubble - Dark Gray/Black with Blue outline/border.
- **Design Goals**: Engaging, easily readable at a glance, clear distinction between sent and received messages.

### Screen Specifics
- **Header**: Participant name/avatar, online status ("Online" or "last seen").
- **Message List**: Bubbles with soft rounded corners (`border-radius`), timestamps inside or next to bubbles.
- **Input Bar**: Sticky input field at the bottom with a send button (turns Blue when text is entered) and attachment icon.

## Frontend Implementation Plan (React Native + Expo)
1. **Screens**:
   - `ChatRoomScreen`
2. **Components**:
   - `MessageBubble`: Dynamically styled based on sender.
   - `ChatInput`: Text input that expands slightly with multi-line text.
3. **List Rendering**:
   - Vital: Use `@shopify/flash-list` or `FlatList` with `inverted={true}` to handle large volumes of messages smoothly.
   - Auto-scroll to bottom upon new message arrival.
4. **State & Real-time Integration**:
   - Fetch historical messages initially.
   - Connect to Socket.io and emit `join_room` with the specific Conversation ID.
   - Listen for `receive_message`. Append directly to local state.
   - Emit `send_message` when the user submits text. Use optimistic UI updates (show message instantly, mark as 'sending', then update on server confirmation).

## Backend Implementation Plan (Node.js + Express + Socket.io + MongoDB)
1. **Database Schema (Message Model)**:
   - `conversationId`: ObjectId (Ref to Conversation)
   - `senderId`: ObjectId (Ref to User)
   - `text`: String
   - `createdAt`: Timestamp
2. **Endpoints**:
   - `GET /api/chats/:id/messages`: Paginated retrieval of messages (e.g., skip 20, limit 20) sorted by timestamp.
3. **Real-time Handlers**:
   - `join_room(roomId)`: Subscribes the socket to a specific room.
   - `send_message(payload)`:
     - Validate payload.
     - Save to `Messages` collection.
     - Update `lastMessageAt` in the `Conversations` collection.
     - Broadcast via `io.to(roomId).emit('receive_message', newMsg)`.
