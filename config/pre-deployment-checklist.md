# Pre-Deployment Checklist

## ✅ Code Readiness
- [x] React application complete with all components
- [x] Styling and UI components implemented
- [x] SharePoint integration configured
- [x] Authentication wrapper implemented
- [x] Environment configuration setup
- [x] Static Web Apps configuration file ready

## 🔧 Required Before Deployment

### Azure Resources Needed
- [ ] Azure subscription access
- [ ] Resource group created (or permission to create)
- [ ] Azure AD tenant access

### GitHub Setup
- [ ] Code pushed to GitHub repository: `365Evergreen/static-web-app`
- [ ] Using branch: `partner-portal`
- [ ] GitHub account connected to Azure (for automated deployments)

### Azure AD Application
- [ ] App registration created
- [ ] Client ID obtained
- [ ] Client secret created
- [ ] Redirect URIs configured
- [ ] API permissions granted

### SharePoint Configuration
- [ ] SharePoint tenant: `365evergreen.sharepoint.com`
- [ ] Hub site created: `/sites/partnerportal`
- [ ] Permissions configured for Azure AD app

### Environment Variables Ready
- [ ] VITE_CLIENT_ID
- [ ] VITE_TENANT_ID
- [ ] VITE_SHAREPOINT_TENANT
- [ ] VITE_HUB_SITE_URL
- [ ] AZURE_CLIENT_ID
- [ ] AZURE_CLIENT_SECRET

## 🚀 Deployment Commands

If everything above is ready, you can deploy with:

```bash
# Push your code (if not already done)
git add .
git commit -m "Ready for Azure deployment"
git push origin partner-portal

# Create Azure Static Web App
az staticwebapp create \
  --name "partner-portal-swa" \
  --resource-group "your-resource-group" \
  --source "https://github.com/365Evergreen/static-web-app" \
  --branch "partner-portal" \
  --location "East US 2"
```

## 📋 Post-Deployment Tasks
- [ ] Configure environment variables in Azure Portal
- [ ] Test application functionality
- [ ] Set up custom domain (if needed)
- [ ] Configure user roles and permissions
- [ ] Test with actual SharePoint data
- [ ] Set up monitoring and alerts