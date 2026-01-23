/**
 * Firebase Configuration Template
 *
 * SETUP INSTRUCTIONS:
 *
 * 1. Go to https://console.firebase.google.com/
 * 2. Create a new project (or select existing)
 * 3. Click on "Web" icon (</>)  to add a web app
 * 4. Register your app with a nickname
 * 5. Copy the firebaseConfig object from the setup page
 * 6. Create a new file called 'firebase-config.js' (copy this template)
 * 7. Replace the placeholder values below with your actual Firebase config
 * 8. Enable Realtime Database:
 *    - In Firebase console, go to "Realtime Database"
 *    - Click "Create Database"
 *    - Choose a location
 *    - Start in "test mode" for development
 * 9. Enable Anonymous Authentication:
 *    - Go to "Authentication" > "Sign-in method"
 *    - Enable "Anonymous" provider
 * 10. Set up database rules (for production):
 *    {
 *      "rules": {
 *        "users": {
 *          "$uid": {
 *            ".read": "auth != null && auth.uid == $uid",
 *            ".write": "auth != null && auth.uid == $uid"
 *          }
 *        }
 *      }
 *    }
 *
 * IMPORTANT: Add 'firebase-config.js' to .gitignore to keep your credentials safe!
 */

export const firebaseConfig = {
  apiKey: "YOUR_API_KEY_HERE",
  authDomain: "your-project.firebaseapp.com",
  databaseURL: "https://your-project-default-rtdb.firebaseio.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};

// Example of what a real config looks like:
// export const firebaseConfig = {
//   apiKey: "AIzaSyDXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
//   authDomain: "my-todo-app-12345.firebaseapp.com",
//   databaseURL: "https://my-todo-app-12345-default-rtdb.firebaseio.com",
//   projectId: "my-todo-app-12345",
//   storageBucket: "my-todo-app-12345.appspot.com",
//   messagingSenderId: "987654321098",
//   appId: "1:987654321098:web:1234567890abcdef"
// };
