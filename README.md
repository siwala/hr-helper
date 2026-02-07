# HR Pro Toolkit - Raffle & Team Maker

A modern React application for HR professionals to manage team activities.

## 🚀 Getting Started

### Prerequisites
- Node.js (v20 recommended)
- npm

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

### Build

Build for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```


## 🛠 Deployment

This project is configured to automatically deploy to **GitHub Pages** using GitHub Actions.

### Setup
1. Go to your repository **Settings** -> **Pages**.
2. Under "Build and deployment", select **GitHub Actions** as the source.
3. The deployment workflow can be found in `.github/workflows/deploy.yml`.
4. Push your changes to the `main` branch to trigger a deployment.

## 📂 Project Structure

- `src/` - Source code
- `dist/` - Production build output (gitignored)
- `.github/workflows/` - CI/CD configurations
