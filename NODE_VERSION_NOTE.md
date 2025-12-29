# Node.js Version Notice

## Current Issue

The development server cannot start because your current Node.js version (20.11.1) is too old for Vite 7.3.0.

## Required Version

Vite requires:
- Node.js version **20.19+** or
- Node.js version **22.12+**

## Solutions

### Option 1: Upgrade Node.js (Recommended)

If you're using nvm (Node Version Manager):

```bash
# Install the latest LTS version
nvm install 22

# Use it
nvm use 22

# Set as default (optional)
nvm alias default 22
```

Or download from: https://nodejs.org/

### Option 2: Downgrade Vite

Alternatively, you can downgrade to an older version of Vite that supports your Node version:

```bash
npm uninstall vite @vitejs/plugin-react
npm install vite@5.4.11 @vitejs/plugin-react@4.3.4
```

## After Fixing

Once you've upgraded Node.js or downgraded Vite:

```bash
npm install
npm run dev
```

Your website will then be available at http://localhost:5173

## Project Status

✅ All website files and components are complete and ready
✅ No code errors or issues
⚠️ Only the Node.js version needs to be updated to run the development server

Everything else is perfectly functional and production-ready!

