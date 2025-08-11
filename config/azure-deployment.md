# Azure Static Web Apps Deployment Guide

## Partner Portal Deployment Configuration

This document outlines the deployment setup for the Government Partner Portal to Azure Static Web Apps.

## Prerequisites

1. **Azure Subscription** with access to create Static Web Apps
2. **GitHub Repository** access to [365Evergreen/static-web-app](https://github.com/365Evergreen/static-web-app)
3. **Azure Active Directory** tenant for authentication
4. **SharePoint Online** tenant configured
5. **WordPress Site** (optional) for blog functionality

## Environment Variables

The following environment variables need to be configured in Azure Static Web Apps:

### Required Variables

| Variable Name | Description | Example Value |
|---------------|-------------|---------------|
| `VITE_CLIENT_ID` | Azure AD Application Client ID | `12345678-1234-1234-1234-123456789012` |
| `VITE_TENANT_ID` | Azure AD Tenant ID | `87654321-4321-4321-4321-210987654321` |
| `VITE_SHAREPOINT_TENANT` | SharePoint tenant name | `365evergreen` |
| `VITE_HUB_SITE_URL` | SharePoint hub site URL | `https://365evergreen.sharepoint.com/sites/partnerportal` |
| `VITE_ENVIRONMENT` | Deployment environment | `production` |

### Optional Variables

| Variable Name | Description | Default Value |
|---------------|-------------|---------------|
| `VITE_WORDPRESS_URL` | WordPress blog URL | `https://partnerportal.pauljmurphy.com` |
| `VITE_API_BASE_URL` | API base URL | `https://your-swa.azurestaticapps.net` |

### Azure Authentication Variables

| Variable Name | Description | Required For |
|---------------|-------------|--------------|
| `AZURE_CLIENT_ID` | Same as VITE_CLIENT_ID | Azure Static Web Apps Auth |
| `AZURE_CLIENT_SECRET` | Azure AD Application Secret | Azure Static Web Apps Auth |

## Azure AD Application Configuration

### Application Registration

1. **Name**: Partner Portal Static Web App
2. **Supported Account Types**: Accounts in this organizational directory only
3. **Redirect URIs**: 
   - Type: Web
   - URL: `https://YOUR_SWA_URL.azurestaticapps.net/.auth/login/aad/callback`

### API Permissions

The Azure AD application requires the following permissions:

| API | Permission | Type | Description |
|-----|------------|------|-------------|
| Microsoft Graph | User.Read | Delegated | Read user profile |
| Microsoft Graph | Sites.Read.All | Delegated | Read SharePoint sites |
| Microsoft Graph | Files.Read.All | Delegated | Read files in SharePoint |
| SharePoint | AllSites.Read | Delegated | Read SharePoint content |

### Authentication Configuration

1. **Access tokens**: Enabled for implicit flow
2. **ID tokens**: Enabled for implicit flow
3. **Live SDK support**: Disabled
4. **Supported account types**: Single tenant

## Build Configuration

### Build Command
```bash
npm run build:production
```

### Build Output Directory
```
dist/
```

### Node.js Version
```
18.x
```

## Deployment Steps

### 1. Create Azure Static Web App

```bash
# Using Azure CLI
az staticwebapp create \
  --name "partner-portal-swa" \
  --resource-group "your-resource-group" \
  --source "https://github.com/365Evergreen/static-web-app" \
  --branch "partner-portal" \
  --location "East US 2" \
  --login-with-github
```

### 2. Configure Environment Variables

In the Azure Portal:
1. Navigate to your Static Web App
2. Go to Configuration
3. Add each environment variable from the tables above
4. Save the configuration

### 3. Configure Custom Domain (Optional)

1. In Azure Portal, navigate to Custom domains
2. Add your custom domain
3. Configure DNS records as instructed
4. Validate domain ownership

### 4. Monitor Deployment

1. Check the GitHub Actions workflow
2. Monitor build logs in Azure Portal
3. Test the deployed application

## SharePoint Configuration

### Site Structure

The application expects the following SharePoint site structure:

```
Hub Site: https://365evergreen.sharepoint.com/sites/partnerportal
├── Team Sites:
│   ├── /sites/contracts (Contract documents)
│   ├── /sites/documents (General documents) 
│   ├── /sites/performance (Performance metrics)
│   └── /sites/support (Support documentation)
```

### Required Lists and Libraries

1. **Documents Library** (in each team site)
2. **Performance Metrics List** (in performance site)
3. **Contract Tracking List** (in contracts site)

### Permissions

Ensure the Azure AD application has appropriate permissions to access SharePoint sites and content.

## Security Configuration

### Content Security Policy

The application implements strict CSP headers through the `staticwebapp.config.json`:

- `X-Content-Type-Options: nosniff`
- `X-Frame-Options: DENY`
- `X-XSS-Protection: 1; mode=block`
- `Strict-Transport-Security: max-age=31536000`

### Role-Based Access

Configure user roles in Azure AD groups:
- **Partners**: External users with limited access
- **Internal**: Internal staff with broader access  
- **Editors**: Content management capabilities

## Monitoring and Analytics

### Azure Monitor

1. Enable Application Insights
2. Configure custom telemetry
3. Set up alerts for errors and performance

### Performance Monitoring

- Monitor Core Web Vitals
- Track API response times
- Monitor SharePoint integration performance

## Troubleshooting

### Common Issues

1. **Authentication failures**: Check Azure AD configuration
2. **SharePoint access denied**: Verify permissions and scopes
3. **Build failures**: Check environment variables and dependencies
4. **CORS issues**: Verify allowed hosts in configuration

### Debug Mode

For debugging, temporarily set:
```
VITE_ENVIRONMENT=development
```

## Backup and Recovery

### Configuration Backup

1. Export environment variables
2. Backup Azure AD application settings
3. Document SharePoint permissions
4. Save DNS configuration

### Recovery Steps

1. Recreate Azure Static Web App
2. Restore environment variables
3. Reconfigure custom domain
4. Test all functionality

## Support

For deployment issues:
1. Check Azure Static Web Apps documentation
2. Review GitHub Actions logs
3. Contact Azure support if needed

## Version History

- v1.0.0: Initial deployment configuration
- v1.0.1: Added WordPress integration
- v1.0.2: Enhanced security headers