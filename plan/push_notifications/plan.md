# Push Notifications

## Overview
Alerts the user of new messages or events when the app is in the background or fully closed, driving engagement.

## UI/UX Design Guidelines
- Standard OS notifications but utilizing the app's branding (logo as the notification icon).
- When a user taps a notification, they should be deep-linked directly into the specific `ChatRoomScreen` to continue the conversation seamlessly.

## Frontend Implementation Plan (React Native + Expo)
1. **Permissions**:
   - On app startup (or first login), request notification permissions using `expo-notifications`.
2. **Token Generation**:
   - If permission is granted, retrieve the Expo Push Token: `Notifications.getExpoPushTokenAsync()`.
   - Send this token to the backend to be stored with the User profile.
3. **Notification Handling**:
   - Configure `expo-notifications` to show alerts even when the app is in the foreground (optional, based on UX preference).
   - Set up listeners:
     - `addNotificationReceivedListener`: Handle foreground displays.
     - `addNotificationResponseReceivedListener`: Handle background taps. Extract the `data.roomId` from the notification payload and navigate the user natively to that chat room.

## Backend Implementation Plan (Node.js + Expo Server SDK)
1. **Database Schema**:
   - Ensure the User model has a field `expoPushToken` (String, nullable).
   - Update endpoint: `PUT /api/users/push-token` to save/update the token upon user login or token refresh.
2. **Triggering Notifications**:
   - In the `send_message` Socket/REST handler or a background worker:
     - Retrieve the push tokens for all offline users in the `participants` list of the current conversation.
   - Use the `expo-server-sdk` (Node.js) package.
   - Construct the payload:
     - `to`: The user's Push Token.
     - `sound`: 'default'.
     - `title`: Sender's name or Chat Name.
     - `body`: The actual message text preview.
     - `data`: `{ roomId: conversationId }` (crucial for deep linking).
3. **Delivery & Clean up**:
   - Send the batch of notifications to the Expo push servers.
   - Maintain logic to remove invalid or expired push tokens if Expo responds with `DeviceNotRegistered` errors.
