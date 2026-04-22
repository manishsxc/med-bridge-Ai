# MedBridge AI - Ghana Healthcare Intelligence Platform

An intelligent healthcare analytics platform that transforms unstructured facility documents into actionable insights for Ghana's healthcare ecosystem.

## 🚀 Features

- **Intelligent Document Processing (IDP)** - ML-powered extraction from facility reports
- **Medical Desert Detection** - Anomaly detection across 7 gap categories
- **Real-time Analytics Dashboard** - Interactive visualization of 245+ facilities
- **Regional Coverage Analysis** - Heatmaps and trend analysis across Ghana's 16 regions
- **Citation Tracing** - Step-level provenance tracking

## 📋 Prerequisites

- Node.js 18+ (Download from https://nodejs.org/)
- npm or yarn package manager

## 🛠️ Installation

1. **Extract the zip file** to your desired location

2. **Install dependencies:**
   ```bash
   npm install
   ```
   or
   ```bash
   yarn install
   ```

## 🏃 Running Locally

**Development mode with hot reload:**
```bash
npm run dev
```
or
```bash
yarn dev
```

The app will open automatically at `http://localhost:3000`

## 🏗️ Building for Production

**Create optimized production build:**
```bash
npm run build
```
or
```bash
yarn build
```

This creates a `dist/` folder with optimized static files ready for deployment.

**Preview production build locally:**
```bash
npm run preview
```

## 🌐 Deployment Options

### Option 1: Vercel (Recommended - Easiest)

1. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```

2. Deploy:
   ```bash
   vercel
   ```

3. Follow the prompts. Your site will be live in seconds!

### Option 2: Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Drag and drop the `dist/` folder to [Netlify Drop](https://app.netlify.com/drop)

### Option 3: GitHub Pages

1. Install gh-pages:
   ```bash
   npm install --save-dev gh-pages
   ```

2. Add to package.json scripts:
   ```json
   "deploy": "vite build && gh-pages -d dist"
   ```

3. Deploy:
   ```bash
   npm run deploy
   ```

### Option 4: Traditional Web Hosting

1. Build the project:
   ```bash
   npm run build
   ```

2. Upload the entire `dist/` folder to your web server via FTP/SFTP

3. Configure your web server to serve `index.html` for all routes

## 📁 Project Structure

```
medbridge-ai/
├── src/
│   ├── App.jsx          # Main application component
│   └── main.jsx         # React entry point
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── vite.config.js       # Vite configuration
└── README.md           # This file
```

## 🔧 Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Recharts** - Data visualization
- **Lucide React** - Icon library

## 🎨 Key Tabs

1. **Dashboard** - Overview of healthcare coverage and facility statistics
2. **IDP Agent** - Document processing demonstration
3. **Medical Map** - Interactive map of Ghana's healthcare facilities
4. **Planning** - Resource allocation and gap analysis tools
5. **Citations** - Source provenance and confidence scores

## 🤝 Contributing

This project was built for the Accenture Databricks Hackathon.

## 📝 License

Copyright © 2026 Virtue Foundation

## 🆘 Troubleshooting

**Port already in use:**
```bash
# Change port in vite.config.js or:
npm run dev -- --port 3001
```

**Build errors:**
```bash
# Clear cache and reinstall:
rm -rf node_modules package-lock.json
npm install
```

## 📧 Support

For questions about this project, please contact the Virtue Foundation team.

---

Built with ❤️ for improving healthcare access in Ghana
