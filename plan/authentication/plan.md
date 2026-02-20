# User Authentication Flow

## Overview
This feature handles user registration, secure login, and session management using email and password.

## UI/UX Design Guidelines
- **Font**: Poppins
- **Color Palette**:
  - **Light Mode**: White background (#FFFFFF), Light Blue accents (#1DA1F2 for primary buttons, active states, text links).
  - **Dark Mode**: Matte Black background (#121212 or #000000), Light Blue accents (#1DA1F2).
- **Design Goals**: Very professional, clean, visually appealing, and modern interface. 

### Login Screen Specifics
- **Layout**: Large app logo or illustration at the top.
- **Inputs**: Clear, modern input fields for Email and Password with smooth focus states.
- **Buttons**: Prominent "Sign In" button (Blue background, White text), and a clearly visible "Sign up" link below.
- **Feedback**: Loading spinners during authentication, inline error messages for invalid credentials.

## Frontend Implementation Plan (React Native + Expo)
1. **Screens**: 
   - `LoginScreen`
   - `RegisterScreen`
2. **Components**:
   - `CustomTextInput`: Reusable input component with Poppins font and theming support.
   - `PrimaryButton`: Reusable button component.
3. **State Management**:
   - Use React Context or Zustand to manage user session state (e.g., `user`, `isAuthenticated`).
4. **Storage**:
   - Securely store JWT using `expo-secure-store`.
5. **Flow**:
   - On app launch, check `expo-secure-store` for an existing valid token.
   - If token exists: Auto-login and navigate to Chat List.
   - If token missing/expired: Show Login Screen.
   - Handle API errors gracefully and display toast notifications.

## Backend Implementation Plan (Node.js + Express + MongoDB)
1. **Database Schema (User Model)**:
   - `email`: String, Unique, Indexed
   - `password`: String (Hashed)
   - `username`, `profilePicture`, `pushToken`
2. **Endpoints**:
   - `POST /api/auth/register`: 
     - Validate input email and password complexity.
     - Hash password using `bcrypt`.
     - Save user to MongoDB.
     - Return success message.
   - `POST /api/auth/login`:
     - Verify email exists.
     - Compare password hash.
     - Generate JWT with user ID and expiration (e.g., 7 days).
     - Return JWT and user metadata.
3. **Security**:
   - Implement rate limiting on auth routes to prevent brute-force attacks.
   - Protect subsequent routes using an authentication middleware that verifies the JWT.
