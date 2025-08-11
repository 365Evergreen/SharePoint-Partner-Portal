# Partner Portal Deployment Steps

## You Already Have Everything Ready!

Your current project structure shows you have:
✅ Complete React application with all components
✅ Azure Static Web Apps configuration (`staticwebapp.config.json`)
✅ Environment configuration files
✅ GitHub Actions workflows
✅ All UI components and styling

## Next Steps to Deploy

### 1. Push to GitHub (if not already done)

```bash
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit your code
git commit -m "Initial Partner Portal application"

# Add your GitHub repository as remote
git remote add origin https://github.com/365Evergreen/static-web-app.git

# Push to the partner-portal branch
git checkout -b partner-portal
git push -u origin partner-portal
```

### 2. Create Azure Static Web App

#### Option A: Using Azure Portal
1. Go to [Azure Portal](https://portal.azure.com)
2. Click "Create a resource"
3. Search for "Static Web Apps"
4. Click "Create"
5. Fill in the details:
   - **Subscription**: Your Azure subscription
   - **Resource Group**: Create new or use existing
   - **Name**: `partner-portal-swa`
   - **Plan type**: Free (for development) or Standard (for production)
   - **Region**: Choose closest to your users
   - **Source**: GitHub
   - **Organization**: 365Evergreen
   - **Repository**: static-web-app
   - **Branch**: partner-portal
   - **Build Presets**: React
   - **App location**: `/` (root)
   - **Build output location**: `dist`

#### Option B: Using Azure CLI
```bash
# Login to Azure
az login

# Create the Static Web App
az staticwebapp create \
  --name "partner-portal-swa" \
  --resource-group "your-resource-group" \
  --source "https://github.com/365Evergreen/static-web-app" \
  --branch "partner-portal" \
  --location "East US 2" \
  --login-with-github
```

### 3. Configure Environment Variables

After creating the Static Web App, add these environment variables in Azure Portal:

**Go to your Static Web App → Configuration → Environment variables**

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

### 4. Set Up Azure AD Application

1. Go to Azure AD → App registrations
2. Create new registration:
   - **Name**: Partner Portal Static Web App
   - **Account types**: Single tenant
   - **Redirect URI**: `https://your-swa-url.azurestaticapps.net/.auth/login/aad/callback`

3. Configure API permissions:
   - Microsoft Graph → User.Read (Delegated)
   - Microsoft Graph → Sites.Read.All (Delegated)
   - Microsoft Graph → Files.Read.All (Delegated)

4. Create client secret:
   - Go to Certificates & secrets
   - New client secret
   - Copy the secret value (use for AZURE_CLIENT_SECRET)

### 5. Configure Custom Domain (Optional)

1. In your Static Web App → Custom domains
2. Add your subdomain
3. Configure DNS CNAME record:
   ```
   Type: CNAME
   Name: partnerportal (or your subdomain)
   Value: your-swa-url.azurestaticapps.net
   ```

### 6. Monitor Deployment

1. Check GitHub Actions in your repository
2. Monitor build logs in Azure Portal
3. Test your deployed application

## Your Application Will Be Available At:

- **Default URL**: `https://your-generated-name.azurestaticapps.net`
- **Custom URL** (if configured): `https://partnerportal.yourdomain.com`

## Testing Your Deployment

Once deployed, your Partner Portal will have:
- ✅ Landing page with hero section
- ✅ Document submission portal
- ✅ Contract tracking
- ✅ Performance metrics
- ✅ B2B messaging system
- ✅ Team calendar integration
- ✅ SharePoint document library
- ✅ Page management system
- ✅ Azure AD authentication
- ✅ Role-based access control

## Next Steps After Deployment

1. **Test all functionality** with your Azure AD credentials
2. **Configure SharePoint permissions** for your Azure AD app
3. **Set up user roles** in Azure AD groups
4. **Test with partner users** using Azure AD B2B
5. **Monitor performance** and adjust as needed