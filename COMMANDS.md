# 🚀 Commands Reference

## Essential Commands

### 1. Navigate to Project
```bash
cd "/home/vedhu/FSD PROJECT/waste-management-system"
```

### 2. Install Dependencies
```bash
npm install
```
**Time**: ~2-3 minutes  
**What it does**: Installs all required packages from package.json

### 3. Start Development Server
```bash
npm run dev
```
**Opens at**: http://localhost:5173  
**What it does**: Starts Vite dev server with hot reload

### 4. Build for Production
```bash
npm run build
```
**Output**: `dist/` folder  
**What it does**: Creates optimized production build

### 5. Preview Production Build
```bash
npm run preview
```
**What it does**: Serves the production build locally

---

## Complete Setup Flow

```bash
# Step 1: Navigate
cd "/home/vedhu/FSD PROJECT/waste-management-system"

# Step 2: Install
npm install

# Step 3: Run
npm run dev

# Step 4: Open browser
# Go to http://localhost:5173
```

---

## Troubleshooting Commands

### Clear and Reinstall
```bash
rm -rf node_modules package-lock.json
npm cache clean --force
npm install
```

### Check Node Version
```bash
node --version
# Should be v16 or higher
```

### Check npm Version
```bash
npm --version
```

### List Installed Packages
```bash
npm list --depth=0
```

### Update Dependencies
```bash
npm update
```

---

## Development Commands

### Install New Package
```bash
npm install package-name
```

### Install Dev Dependency
```bash
npm install -D package-name
```

### Remove Package
```bash
npm uninstall package-name
```

### Check for Outdated Packages
```bash
npm outdated
```

---

## Build Commands

### Development Build
```bash
npm run dev
```
- Hot reload enabled
- Source maps included
- Fast refresh
- Development mode

### Production Build
```bash
npm run build
```
- Minified code
- Optimized assets
- Tree shaking
- Production mode

### Analyze Build Size
```bash
npm run build -- --mode analyze
```

---

## Git Commands (Optional)

### Initialize Git
```bash
git init
```

### Add All Files
```bash
git add .
```

### Commit
```bash
git commit -m "Initial commit: Smart Waste Management System"
```

### Add Remote
```bash
git remote add origin <your-repo-url>
```

### Push
```bash
git push -u origin main
```

---

## Testing the Application

### Test Login
1. Start server: `npm run dev`
2. Open: http://localhost:5173
3. Login with any credentials + role

### Test Admin Dashboard
```bash
# After login as Admin
# Navigate to: http://localhost:5173/admin/dashboard
```

### Test Driver Dashboard
```bash
# After login as Driver
# Navigate to: http://localhost:5173/driver/dashboard
```

### Test Citizen Dashboard
```bash
# After login as Citizen
# Navigate to: http://localhost:5173/citizen/dashboard
```

---

## Port Management

### If Port 5173 is Busy
Vite automatically uses next available port (5174, 5175, etc.)

### Force Specific Port
```bash
npm run dev -- --port 3000
```

### Check What's Using Port
```bash
lsof -i :5173
```

### Kill Process on Port
```bash
kill -9 $(lsof -t -i:5173)
```

---

## File Operations

### View File Structure
```bash
ls -la
```

### View Source Files
```bash
ls -R src/
```

### Count Files
```bash
find . -type f -not -path "*/node_modules/*" | wc -l
```

### Count Lines of Code
```bash
find src -name "*.jsx" -o -name "*.js" | xargs wc -l
```

---

## Package.json Scripts

Your project has these scripts:

| Command | Script | Purpose |
|---------|--------|---------|
| `npm run dev` | `vite` | Start dev server |
| `npm run build` | `vite build` | Build for production |
| `npm run preview` | `vite preview` | Preview production build |

---

## Environment Variables (Optional)

### Create .env file
```bash
touch .env
```

### Example .env content
```
VITE_API_URL=http://localhost:3000/api
VITE_APP_NAME=Smart Waste Management
```

### Access in code
```javascript
const apiUrl = import.meta.env.VITE_API_URL;
```

---

## Deployment Commands

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm install -g netlify-cli
netlify deploy
```

### Deploy to GitHub Pages
```bash
npm run build
# Then push dist/ folder to gh-pages branch
```

---

## Maintenance Commands

### Clean Build Cache
```bash
rm -rf dist
```

### Clean Node Modules
```bash
rm -rf node_modules
```

### Full Clean
```bash
rm -rf node_modules dist package-lock.json
npm install
```

---

## Quick Reference

### Most Used Commands
```bash
npm install          # Install dependencies
npm run dev          # Start development
npm run build        # Build for production
```

### One-Line Setup
```bash
cd "/home/vedhu/FSD PROJECT/waste-management-system" && npm install && npm run dev
```

---

## Keyboard Shortcuts (in Dev Server)

When dev server is running:

- `r` - Restart server
- `u` - Show server URL
- `o` - Open in browser
- `c` - Clear console
- `q` - Quit server

---

## Browser DevTools

### Open DevTools
- Chrome/Edge: `F12` or `Ctrl+Shift+I`
- Firefox: `F12` or `Ctrl+Shift+I`
- Safari: `Cmd+Option+I`

### Toggle Device Toolbar (Responsive)
- `Ctrl+Shift+M` (Windows/Linux)
- `Cmd+Shift+M` (Mac)

---

## Common Issues & Solutions

### Issue: npm not found
```bash
# Install Node.js from https://nodejs.org
```

### Issue: Permission denied
```bash
sudo npm install
# Or fix npm permissions
```

### Issue: Port already in use
```bash
# Vite will auto-select next port
# Or kill the process using the port
```

### Issue: Module not found
```bash
npm install
# Reinstall dependencies
```

---

## Performance Commands

### Check Bundle Size
```bash
npm run build
ls -lh dist/assets/
```

### Analyze Dependencies
```bash
npm list --depth=0
```

### Check for Security Issues
```bash
npm audit
```

### Fix Security Issues
```bash
npm audit fix
```

---

## Documentation Commands

### View README
```bash
cat README.md
```

### View Setup Guide
```bash
cat SETUP_GUIDE.md
```

### View All Documentation
```bash
ls *.md
```

---

## Success Indicators

After `npm run dev`, you should see:

```
✓ VITE v5.0.8  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
```

This means your app is running successfully! 🎉

---

## Quick Start (Copy-Paste Ready)

```bash
# Complete setup in one go
cd "/home/vedhu/FSD PROJECT/waste-management-system" && \
npm install && \
npm run dev
```

**That's it! Your Smart Waste Management System is running! 🚀**
