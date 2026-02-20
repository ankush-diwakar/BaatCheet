# Chat List & Navigation

## Overview
Displays all active conversations a user is part of, sorted by recent activity, with previews of the latest messages and unread counts.

## UI/UX Design Guidelines
- **Font**: Poppins
- **Color Palette**:
  - **Light Mode**: White background, Light Blue details (badges, highlights for active items).
  - **Dark Mode**: Matte Black background, Light Blue unread badges.
- **Design Goals**: Clean, uncluttered list view with smooth screen transitions.

### Screen Specifics
- **Header**: Simple top bar with App name or "Chats", search icon, and profile picture avatar.
- **List Items**: 
  - Avatar on the left.
  - Chat name/Username in bold Poppins.
  - Preview of the last message in a subdued text color.
  - Time of the last message on the right.
  - Unread badge (Blue circle with white text) if applicable.

## Frontend Implementation Plan (React Native + Expo)
1. **Screens**:
   - `ChatListScreen`
2. **Components**:
   - `ChatListItem`: Individual row component.
   - `SkeletonLoader`: For initial data fetching state.
3. **Navigation**:
   - Use Expo Router (or React Navigation) for stack-based seamless transitions to the actual Chat Room.
4. **Data Handling**:
   - Fetch the list layout from `/api/chats`.
   - Implement a pull-to-refresh mechanism.
   - Manage pagination if the user has many chats.
   - Listen to real-time `latest_message` events from Socket.io to re-order the list dynamically without fully reloading.

## Backend Implementation Plan (Node.js + Express + Socket.io + MongoDB)
1. **Database Queries**:
   - Fetch conversations where the user's ID exists in the `participants` array.
   - Sort results by `lastMessageAt` descending.
   - Attach the latest message text to the conversation object via a `$lookup` or denormalized field.
2. **Endpoints**:
   - `GET /api/chats`: Returns the list of conversations with pagination support.
3. **Real-time Engine**:
   - When a new message is saved to the db in *any* chat, emit an event to the participants' individual socket rooms so they can update their chat list UI in real-time.
