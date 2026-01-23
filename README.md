# Things to do - Eisenhower Matrix Task Manager

A Progressive Web App (PWA) for managing tasks using the Eisenhower Matrix method, with real-time cloud sync via Firebase.

## Features

- ✅ **Eisenhower Matrix**: Organize tasks by urgency and importance
- 📱 **Progressive Web App**: Install on any device, works offline
- ☁️ **Cloud Sync**: Real-time synchronization across devices with Firebase
- 📊 **Dashboard**: Live clock, date, and weather for New Delhi
- ✔️ **Checkboxes**: Quick task completion with animations
- 📋 **Sub-tasks**: Break down complex tasks into smaller steps
- 🎨 **Beautiful Design**: Earthy sage green and warm beige aesthetic
- 🔄 **Drag & Drop**: Move tasks between quadrants easily
- 📦 **Offline Support**: Works without internet connection
- 💾 **LocalStorage**: Automatic local backup

## Quick Start

### 1. Generate App Icons

Open `generate-icons.html` in your browser:

```bash
open generate-icons.html
```

Then:
1. Click "Generate 192x192 Icon"
2. Right-click the canvas → "Save image as..." → save as `icon-192.png`
3. Click "Generate 512x512 Icon"
4. Right-click the canvas → "Save image as..." → save as `icon-512.png`

### 2. Firebase Setup (Optional - For Cloud Sync)

If you want cloud synchronization across devices:

#### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project" and follow the setup wizard
3. Once created, click on the web icon (`</>`) to add a web app

#### Step 2: Get Configuration

1. Register your app with a nickname (e.g., "To-Do App")
2. Copy the `firebaseConfig` object shown
3. Create a new file called `firebase-config.js` in the project root:

```bash
cp firebase-config-template.js firebase-config.js
```

4. Edit `firebase-config.js` and replace placeholder values with your actual config

#### Step 3: Enable Realtime Database

1. In Firebase Console, go to "Realtime Database"
2. Click "Create Database"
3. Choose a location closest to you
4. Start in "test mode" (we'll secure it next)

#### Step 4: Enable Anonymous Authentication

1. Go to "Authentication" → "Sign-in method"
2. Enable "Anonymous" provider
3. Click "Save"

#### Step 5: Secure Your Database

1. Go to "Realtime Database" → "Rules"
2. Replace with these rules:

```json
{
  "rules": {
    "users": {
      "$userId": {
        ".read": "auth != null",
        ".write": "auth != null"
      }
    }
  }
}
```

3. Click "Publish"

### 3. Run Locally

Simply open `index.html` in a web browser:

```bash
open index.html
```

Or use a local server:

```bash
python3 -m http.server 8000
# Then visit http://localhost:8000
```

### 4. Deploy to Firebase Hosting (Optional)

#### Install Firebase CLI

```bash
npm install -g firebase-tools
```

#### Login and Initialize

```bash
firebase login
firebase init hosting
```

Select:
- Use existing project (select your Firebase project)
- Public directory: `.` (current directory)
- Single-page app: `Yes`
- GitHub autodeploy: `No` (optional)

#### Deploy

```bash
firebase deploy
```

Your app will be live at: `https://your-project-id.web.app`

## Usage

### Adding Tasks

- Type in the "+ Add task..." field at the bottom of any quadrant
- Press Enter to create the task
- Tasks appear with title, description, and timestamps

### Managing Tasks

- **Edit**: Click on task title or description to edit inline
- **Complete**: Check the checkbox to mark complete (moves to archive after animation)
- **Delete**: Click the × button to delete permanently
- **Move**: Drag and drop tasks between quadrants
- **Sub-tasks**: Click "+ Add subtask" to break down complex tasks

### Quadrants

1. **Do First** (Urgent & Important): Critical tasks requiring immediate attention
2. **Schedule** (Not Urgent & Important): Important tasks to plan for
3. **Delegate** (Urgent & Not Important): Tasks to assign or minimize
4. **Eliminate** (Not Urgent & Not Important): Low-priority tasks to consider removing

### Archive

- Click "View Archive" to see completed tasks
- Archive shows completion dates and times
- Click "Clear Archive" to remove all archived tasks

### Dashboard

- **Date**: Current date in readable format
- **Time**: Live clock updating every second
- **Weather**: Current temperature and conditions for New Delhi

### Installing as PWA

#### Desktop (Chrome, Edge, Brave)

1. Click the install icon (⊕) in the address bar
2. Or go to Menu → "Install Things to do"

#### Android

1. Tap browser menu (⋮)
2. Select "Add to Home screen"
3. Tap "Add" to confirm

#### iOS (Safari)

1. Tap the Share button (⬆️)
2. Scroll down and tap "Add to Home Screen"
3. Tap "Add" to confirm

## Offline Mode

The app works perfectly offline:

- All data saved in browser's LocalStorage
- Service Worker caches app files
- Firebase sync resumes automatically when back online
- Sync indicator shows connection status:
  - 🟢 **Connected**: Syncing with cloud
  - 🟠 **Syncing**: Currently uploading changes
  - ⚪ **Offline**: No cloud connection (local mode)

## File Structure

```
.
├── index.html                    # Main app file
├── manifest.json                 # PWA manifest
├── service-worker.js             # Offline caching
├── firebase-config-template.js   # Firebase config template
├── firebase-config.js            # Your Firebase config (gitignored)
├── firebase.json                 # Firebase hosting config
├── database.rules.json           # Firebase security rules
├── generate-icons.html           # Icon generator tool
├── icon.svg                      # SVG icon source
├── icon-192.png                  # 192x192 app icon
├── icon-512.png                  # 512x512 app icon
├── .gitignore                    # Git ignore rules
├── CLAUDE.md                     # AI assistant guide
└── README.md                     # This file
```

## Security Notes

- ⚠️ **Never commit `firebase-config.js`** - it contains your API keys
- The `.gitignore` file is configured to exclude it
- Firebase security rules restrict data access to authenticated users only
- Each user gets a unique anonymous ID stored locally

## Browser Support

- Chrome/Edge/Brave: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support (iOS 11.3+)
- Opera: ✅ Full support

## Troubleshooting

### Icons not showing

1. Generate icons using `generate-icons.html`
2. Save them as `icon-192.png` and `icon-512.png` in the root directory
3. Clear browser cache and reload

### Firebase not syncing

1. Check browser console for errors
2. Verify `firebase-config.js` exists with correct credentials
3. Ensure Anonymous Authentication is enabled in Firebase
4. Check Firebase Database rules are set correctly
5. Check internet connection
6. Look at sync indicator status

### App not installing

1. Ensure you're using HTTPS (or localhost)
2. Check that manifest.json is accessible
3. Verify icons exist and are correctly sized
4. Try clearing cache and reloading

### Service Worker issues

1. Open DevTools → Application → Service Workers
2. Click "Unregister" to remove old service worker
3. Reload page to register new one
4. Check "Update on reload" during development

## Technologies Used

- **Vanilla JavaScript**: No frameworks, pure JS
- **Firebase**: Realtime Database and Anonymous Auth
- **Service Workers**: Offline functionality
- **LocalStorage**: Local data persistence
- **CSS3**: Modern styling with flexbox and grid
- **HTML5**: Semantic markup and PWA features

## Development

### Making Changes

1. Edit `index.html` for app logic and styling
2. Edit `service-worker.js` for offline caching strategy
3. Update `CACHE_NAME` version in service-worker.js after changes
4. Test thoroughly in offline mode

### Firebase Updates

If you change the Firebase structure:

1. Update security rules in `database.rules.json`
2. Deploy rules: `firebase deploy --only database`

## License

MIT License - Feel free to use and modify as needed.

## Credits

Created with Claude Code - An AI-powered development assistant.

---

**Enjoy organizing your tasks! 📝✨**
