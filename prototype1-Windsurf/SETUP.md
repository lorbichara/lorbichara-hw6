# Setup Instructions

## Option 1: Full React Application (Recommended)

### Prerequisites
You need to install Node.js first.

### Installing Node.js on macOS

**Method 1: Using Homebrew (Recommended)**
```bash
# Install Homebrew if you don't have it
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"

# Install Node.js
brew install node

# Verify installation
node --version
npm --version
```

**Method 2: Download from Official Website**
1. Visit https://nodejs.org/
2. Download the LTS (Long Term Support) version for macOS
3. Run the installer
4. Verify installation by opening Terminal and running:
   ```bash
   node --version
   npm --version
   ```

### Running the Application

Once Node.js is installed:

```bash
# Navigate to project directory
cd /Users/lorraine/Documents/Harvard/EC/1060/lorbichara-hw6

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open automatically in your browser at `http://localhost:3000`

## Option 2: Standalone HTML Version (No Installation Required)

If you want to run the app immediately without installing Node.js, I can create a standalone HTML version that runs directly in your browser. This version will have all the same features but will use CDN-hosted libraries instead of npm packages.

Would you like me to create the standalone version?

## Troubleshooting

### "command not found: npm"
This means Node.js is not installed. Follow the installation steps above.

### Port 3000 already in use
Vite will automatically use the next available port (3001, 3002, etc.)

### Dependencies installation fails
Try clearing npm cache:
```bash
npm cache clean --force
rm -rf node_modules package-lock.json
npm install
```

## Next Steps After Installation

1. **Explore the Dashboard**: View all financial metrics and visualizations
2. **Modify Mock Data**: Edit `/public/mock/plaid-data.json` to see different scenarios
3. **Customize Styling**: Update Tailwind classes or `tailwind.config.js`
4. **Add Features**: Extend components in `/src/components/`

## Development Commands

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
