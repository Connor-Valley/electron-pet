# Electron Pet

A charming desktop companion app that lives in the corner of your screen.

## Setup

```bash
# Install dependencies
npm install

# Run the app
npm start

# Run in development mode (with DevTools)
npm run dev
```

## Project Structure

```
electron-pet/
├── main.js              # Electron main process
├── renderer/
│   ├── index.html      # Pet UI
│   ├── styles.css      # Styling
│   └── renderer.js     # Pet interaction logic
├── assets/             # Images, sprites, etc.
└── PROJECT_VISION.md   # Full project vision and roadmap
```

## Current Status

**Phase 1** - Basic window + geometric pet + click to pet

- ✅ Transparent, always-on-top window
- ✅ Simple geometric pet (purple bouncing circle)
- ✅ Click to pet (shows heart animation)
- ⏳ Right-click menu (placeholder)

## Next Steps

See `PROJECT_VISION.md` for the full roadmap and feature list.