# Export and Deploy Your Partner Portal

## Step 1: Export Code from Figma Make

1. **Download/Export all files** from Figma Make
   - Use the export/download feature in Figma Make
   - This will give you a ZIP file or folder with all your project files
   - Extract the files to a local folder on your computer

## Step 2: Set Up Local Git Repository

```bash
# Navigate to your extracted project folder
cd path/to/your/partner-portal-files

# Initialize git repository (if not already done)
git init

# Add all files to git
git add .

# Make initial commit
git commit -m "Initial Partner Portal application from Figma Make"

# Add your GitHub repository as remote
git remote add origin https://github.com/365Evergreen/static-web-app.git

# Create and switch to partner-portal branch
git checkout -b partner-portal

# Push to GitHub
git push -u origin partner-portal
```

## Step 3: Verify Your Files Are Ready

Make sure you have these key files in your project:

### ✅ Core Application Files
- `App.tsx` (your main app file)
- `package.json` (dependencies)
- `vite.config.ts` (build configuration)
- `staticwebapp.config.json` (Azure Static Web Apps config)

### ✅ Components Directory
- All your React components (30+ files)
- UI components from shadcn
- figma/ImageWithFallback.tsx

### ✅ Configuration Files
- `config/environment.ts`
- `styles/globals.css`
- `hooks/useSharePointAuth.ts`
- `services/sharepoint-api.ts`

### ✅ Azure Files
- `azure-pipelines.yml`
- `workflows/azure-static-web-apps.yml`
- `public/403.html` and `404.html`

## Step 4: Create package.json (if missing)

If you don't have a package.json, create one:

```json
{
  "name": "partner-portal",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "build:production": "tsc && vite build --mode production",
    "preview": "vite preview",
    "lint": "eslint . --ext ts,tsx --report-unused-disable-directives --max-warnings 0"
  },
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "@microsoft/msal-browser": "^3.0.0",
    "@microsoft/msal-react": "^2.0.0",
    "lucide-react": "^0.400.0",
    "recharts": "^2.8.0",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0",
    "react-hook-form": "^7.55.0",
    "motion": "^11.0.0",
    "sonner": "^2.0.3"
  },
  "devDependencies": {
    "@types/react": "^18.2.43",
    "@types/react-dom": "^18.2.17",
    "@typescript-eslint/eslint-plugin": "^6.14.0",
    "@typescript-eslint/parser": "^6.14.0",
    "@vitejs/plugin-react": "^4.2.1",
    "eslint": "^8.55.0",
    "eslint-plugin-react-hooks": "^4.6.0",
    "eslint-plugin-react-refresh": "^0.4.5",
    "typescript": "^5.2.2",
    "vite": "^5.0.8",
    "@tailwindcss/vite": "^4.0.0-alpha.15"
  }
}
```

## Step 5: Create vite.config.ts (if missing)

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  build: {
    outDir: 'dist',
    sourcemap: true,
    rollupOptions: {
      output: {
        manualChunks: {
          vendor: ['react', 'react-dom'],
          msal: ['@microsoft/msal-browser', '@microsoft/msal-react']
        }
      }
    }
  },
  server: {
    port: 3000,
    open: true
  }
})
```

## Step 6: Deploy to Azure Static Web Apps

### Option A: Using Azure Portal
1. Go to [Azure Portal](https://portal.azure.com)
2. Create new "Static Web Apps" resource
3. Configure with these settings:
   - **Source**: GitHub
   - **Organization**: 365Evergreen
   - **Repository**: static-web-app
   - **Branch**: partner-portal
   - **Build Presets**: React
   - **App location**: `/`
   - **Build output location**: `dist`

### Option B: Using Azure CLI
```bash
az staticwebapp create \
  --name "partner-portal-swa" \
  --resource-group "your-resource-group" \
  --source "https://github.com/365Evergreen/static-web-app" \
  --branch "partner-portal" \
  --location "East US 2" \
  --login-with-github
```

## Step 7: Configure Environment Variables

In Azure Portal → Your Static Web App → Configuration:

```
VITE_CLIENT_ID=your-azure-ad-client-id
VITE_TENANT_ID=your-azure-ad-tenant-id
VITE_SHAREPOINT_TENANT=365evergreen
VITE_HUB_SITE_URL=https://365evergreen.sharepoint.com/sites/partnerportal
VITE_ENVIRONMENT=production
VITE_WORDPRESS_URL=https://partnerportal.pauljmurphy.com
AZURE_CLIENT_ID=same-as-vite-client-id
AZURE_CLIENT_SECRET=your-azure-ad-client-secret
```

## Step 8: Set Up Azure AD Application

1. Go to Azure AD → App registrations
2. Create new registration
3. Configure redirect URI: `https://your-swa-url/.auth/login/aad/callback`
4. Add API permissions:
   - Microsoft Graph → User.Read
   - Microsoft Graph → Sites.Read.All
   - Microsoft Graph → Files.Read.All

## Step 9: Test Your Deployment

1. Wait for GitHub Actions to complete
2. Visit your Azure Static Web App URL
3. Test authentication and all features
4. Configure custom domain if needed

## Common Issues and Solutions

### Build Failures
- Check that all dependencies are in package.json
- Verify TypeScript types are installed
- Check for missing imports

### Authentication Issues
- Verify Azure AD app configuration
- Check environment variables
- Ensure redirect URIs match

### Missing Files
- Make sure all components are exported from Figma Make
- Check that configuration files are included
- Verify static assets are in public folder

## Your Application Features Ready for Deployment

✅ **Landing Page** with hero section and feature highlights
✅ **Document Management** with SharePoint integration
✅ **Contract Tracking** with workflow visualization
✅ **Performance Metrics** with interactive charts
✅ **B2B Messaging** with secure chat interface
✅ **Team Calendar** with Teams-style functionality
✅ **Partner Dashboard** with role-based access
✅ **Page Management** with editing capabilities
✅ **Search and Filtering** across all content
✅ **Azure AD Authentication** with B2B support
✅ **Mobile Responsive** design throughout
✅ **SharePoint Document Library** integration

## Next Steps After Deployment

1. **Test all functionality** with real Azure AD users
2. **Configure SharePoint permissions** for your app
3. **Set up partner access** using Azure AD B2B
4. **Monitor performance** and optimize as needed
5. **Add custom domain** for professional URL