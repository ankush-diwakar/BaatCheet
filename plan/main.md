# BaatCheet - Product Requirements Document (PRD)

## 1. Executive Summary
**App Name:** BaatCheet
**Objective:** Build a highly responsive, cross-platform mobile real-time chat application.
**Core Value Proposition:** Deliver a seamless messaging experience with real-time feedback, typing indicators, and reliable push notifications.
**Design Theme:** Modern, strict Blue (#1DA1F2) and White theme, inspired by a clean, Twitter-like aesthetic.

---

## 2. Technical Stack & Architecture



* **Frontend:** React Native (managed via Expo)
* **Backend REST API:** Node.js with Express.js
* **Real-Time Engine:** Socket.io
* **Database:** MongoDB
* **Authentication:** JWT (JSON Web Tokens)
* **Deployment & Infrastructure:** AWS (Amazon Web Services)

---

## 3. Frontend Features (React Native + Expo)

### User Authentication Flow
* Login and registration screens with email/password.
* Secure JWT token storage using Expo SecureStore for persistent sessions.
* Auto-login handling and graceful token expiration management.

### Chat List & Navigation
* Paginated list of active conversations sorted by the latest message.
* Unread message badges and brief previews of the last sent text.
* Smooth screen transitions using Expo Router or React Navigation.

### Real-Time Chat Room
* Scrollable message list with auto-scroll to the newest message.
* Distinct UI bubbles for sent (Blue) versus received (White with Blue outline) messages.
* Optimized list component (e.g., FlashList) to handle extensive chat histories.

### Typing Indicators
* Track text input focus and keystrokes.
* Emit a `typing` event to the server with a debounce function (e.g., 2 seconds) to prevent event spamming.
* Display an animated SVG loader when receiving a `typing` event.

### Push Notifications
* Request device notification permissions on the first launch.
* Generate and register the Expo Push Token with the backend.
* Handle foreground and background notification taps to deep-link users into specific chat rooms.

---

## 4. Backend Features (Express.js & Socket.io)



### RESTful API Endpoints
* `POST /api/auth/register`: Create a new user and hash the password.
* `POST /api/auth/login`: Authenticate credentials and issue a JWT.
* `GET /api/chats`: Fetch user conversations and participant metadata.
* `GET /api/chats/:id/messages`: Retrieve paginated chat history for a specific room.

### Real-Time Event Handlers (WebSocket)
* `join_room`: Isolate message broadcasting by adding the user's socket to a specific conversation room ID.
* `send_message`: Receive the payload, persist to MongoDB, and broadcast to the specific room.
* `typing` & `stop_typing`: Broadcast typing status exclusively to room participants (no database interaction).
* `disconnect`: Handle unexpected drops and update the user's last-seen status.

---

## 5. Database Schema (MongoDB)

### Users Collection
* Stores user credentials (hashed passwords), profile metadata.
* Stores associated Expo Push Token for notifications.
* Indexes the email/username for fast authentication lookups.

### Conversations Collection
* Container for chats, storing an array of participant User IDs.
* Maintains a `lastMessageAt` timestamp to efficiently sort the inbox.

### Messages Collection
* Stores the text, sender ID, associated Conversation ID, and creation timestamp.
* Indexed by Conversation ID to optimize history retrieval.

---

## 6. Security & Performance
* **Data Protection:** Password hashing via bcrypt; strict HTTPS/TLS enforcement.
* **API Security:** JWT verification middleware on all protected routes; rate limiting to prevent spam/brute-force attacks.
* **Input Validation:** Payload sanitization to prevent injection attacks and message length restrictions.

---

## 7. UI Assets

### Modern Blue & White Loading/Typing SVG
This SVG provides a continuous floating animation and pulsing dots, fitting the app's primary blue (`#1DA1F2`) and white theme. It is designed to be wrapped in a React Native `WebView` component for accurate CSS animation rendering.

```xml
<svg width="300" height="300" viewBox="0 0 300 300" fill="none" xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)">
  <defs>
    <style>
      :root {
        --brand-blue: #1DA1F2;
        --brand-white: #FFFFFF;
      }
      @keyframes floatLeft {
        0%, 100% { transform: translateY(0px) translateX(0px); }
        50% { transform: translateY(-6px) translateX(-2px); }
      }
      @keyframes floatRight {
        0%, 100% { transform: translateY(0px) translateX(0px); }
        50% { transform: translateY(6px) translateX(2px); }
      }
      @keyframes pulseDot {
        0%, 100% { transform: scale(0.8); opacity: 0.4; }
        50% { transform: scale(1.2); opacity: 1; }
      }
      .bg-white-bubble {
        fill: var(--brand-white);
        stroke: var(--brand-blue);
        stroke-width: 4;
        animation: floatRight 4s ease-in-out infinite;
      }
      .bg-blue-bubble {
        fill: var(--brand-blue);
        animation: floatLeft 4s ease-in-out infinite;
      }
      .dot-blue { fill: var(--brand-blue); animation: pulseDot 1.4s infinite ease-in-out; }
      .dot-white { fill: var(--brand-white); animation: pulseDot 1.4s infinite ease-in-out; }
      .d1 { animation-delay: 0s; }
      .d2 { animation-delay: 0.2s; }
      .d3 { animation-delay: 0.4s; }
    </style>
    <filter id="soft-shadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#1DA1F2" flood-opacity="0.15" />
    </filter>
  </defs>

  <g transform="translate(20, 30)">
    <g class="bg-white-bubble" filter="url(#soft-shadow)">
      <path d="M 110 40 C 110 15 130 -5 160 -5 L 220 -5 C 250 -5 270 15 270 40 L 270 90 C 270 115 250 135 220 135 L 180 135 L 140 165 L 145 125 C 120 115 110 95 110 80 Z" stroke-linejoin="round"/>
      <circle cx="160" cy="65" r="6" class="dot-blue d1" style="transform-origin: 160px 65px;" />
      <circle cx="190" cy="65" r="6" class="dot-blue d2" style="transform-origin: 190px 65px;" />
      <circle cx="220" cy="65" r="6" class="dot-blue d3" style="transform-origin: 220px 65px;" />
    </g>

    <g class="bg-blue-bubble" filter="url(#soft-shadow)">
      <path d="M 10 110 C 10 85 30 65 60 65 L 120 65 C 150 65 170 85 170 110 L 170 160 C 170 185 150 205 120 205 L 80 205 L 40 235 L 45 195 C 20 185 10 165 10 150 Z" stroke-linejoin="round"/>
      <circle cx="60" cy="135" r="6" class="dot-white d1" style="transform-origin: 60px 135px;" />
      <circle cx="90" cy="135" r="6" class="dot-white d2" style="transform-origin: 90px 135px;" />
      <circle cx="120" cy="135" r="6" class="dot-white d3" style="transform-origin: 120px 135px;" />
    </g>
  </g>
</svg>