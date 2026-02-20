# Typing Indicators

## Overview
Provides visual feedback when another participant in the chat room is currently typing a message, improving the real-time conversational feel.

## UI/UX Design Guidelines
- **Color Palette & Design**:
  - Utilize the provided animated SVG loader.
  - Theme matched: Blue dots on white/dark background for received indicators.
- **UX**: 
  - Shown inline at the bottom of the chat list, just above the input area, as if it's the newest incoming message.
  - Smoothly fades in and out.

## Frontend Implementation Plan (React Native + Expo)
1. **Input Tracking**:
   - On the `ChatInput`'s `onChangeText` event, emit a `typing` event to the server.
   - Use a debounce or throttle mechanism (e.g., using `lodash.debounce`) to limit firing the event to once every 2 seconds.
   - When text is cleared or submitted, emit a `stop_typing` event immediately.
2. **Display Logic**:
   - Listen for `typing` events from the active Socket.
   - Maintain an array of `typingUsers`.
   - Render the custom animated SVG (via `react-native-webview` or `react-native-svg`) inside a message bubble when `typingUsers.length > 0`.
   - Auto-remove a user from `typingUsers` if a `stop_typing` event is received, or via a timeout (e.g., 5 seconds without a new typing event).

## Backend Implementation Plan (Socket.io)
1. **Data Volatility**:
   - Crucially, typing events should *not* hit the MongoDB database or any permanent storage. They are transient real-time states.
2. **Socket Listeners**:
   - `socket.on('typing', ({ roomId, userId, username }) => { ... })`
     - Broadcast this event to everyone in the room *except* the sender:
     - `socket.to(roomId).emit('user_typing', { userId, username });`
   - `socket.on('stop_typing', ({ roomId, userId }) => { ... })`
     - Broadcast the cessation:
     - `socket.to(roomId).emit('user_stopped_typing', { userId });`
