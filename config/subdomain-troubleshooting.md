# Subdomain Troubleshooting Guide

## Common Subdomain Issues and Solutions

### 1. Custom Domain Not Configured in Azure

**Check if your custom domain is properly configured:**

1. Go to Azure Portal → Your Static Web App → Custom domains
2. Verify your subdomain is listed and validated
3. Check the CNAME record status

**If missing, add your subdomain:**
- Click "Add" in Custom domains
- Enter your subdomain (e.g., `partnerportal.yourdomain.com`)
- Follow validation steps

### 2. DNS Configuration Issues

**Required DNS Records:**

For subdomain `partnerportal.yourdomain.com`:
```
Type: CNAME
Name: partnerportal
Value: [your-static-web-app-url].azurestaticapps.net
TTL: 300 (or your DNS provider default)
```

**Verify DNS propagation:**
```bash
# Check if DNS is resolving correctly
nslookup partnerportal.yourdomain.com

# Or use online tools
# https://dnschecker.org/
```

### 3. Azure Static Web App URL Issues

**Check your actual deployment URL:**
1. Go to Azure Portal → Your Static Web App → Overview
2. Note the URL (should be something like `https://happy-sea-123456789.2.azurestaticapps.net`)
3. Test if this URL works directly

### 4. Environment Variable Configuration

**Required environment variables in Azure Static Web Apps:**
```
VITE_CLIENT_ID=[your-azure-ad-client-id]
VITE_TENANT_ID=[your-azure-ad-tenant-id]
VITE_SHAREPOINT_TENANT=365evergreen
VITE_HUB_SITE_URL=https://365evergreen.sharepoint.com/sites/partnerportal
VITE_ENVIRONMENT=production
VITE_API_BASE_URL=https://[your-custom-domain-or-swa-url]

# For Azure Static Web Apps authentication
AZURE_CLIENT_ID=[same-as-vite-client-id]
AZURE_CLIENT_SECRET=[your-azure-ad-client-secret]
```

### 5. Azure AD App Registration Issues

**Check redirect URIs in your Azure AD app:**
1. Go to Azure AD → App registrations → Your app
2. Go to Authentication
3. Ensure redirect URIs include:
   - `https://[your-subdomain]/.auth/login/aad/callback`
   - `https://[your-swa-url]/.auth/login/aad/callback`

### 6. SSL Certificate Issues

**For custom domains, check SSL:**
- Azure Static Web Apps provides free SSL certificates
- It may take 5-10 minutes after domain validation
- Check certificate status in Azure Portal

### 7. GitHub Actions Deployment

**Verify deployment is successful:**
1. Go to your GitHub repository
2. Check Actions tab
3. Ensure latest deployment completed successfully
4. Check for any build errors

### 8. Branch Configuration

**Verify correct branch is deployed:**
- Your staticwebapp.config.json mentions `partner-portal` branch
- Ensure your Azure Static Web App is configured to deploy from this branch
- Check in Azure Portal → Deployment → Source

## Testing Steps

### 1. Test Direct SWA URL
```
https://[your-app-name].azurestaticapps.net
```

### 2. Test Custom Domain
```
https://[your-subdomain]
```

### 3. Test Authentication
```
https://[your-domain]/.auth/login/aad
```

### 4. Test API Endpoints
```
https://[your-domain]/api/[endpoint]
```

## Immediate Actions to Take

1. **Check Azure Portal:**
   - Verify your Static Web App exists and is running
   - Check custom domain configuration
   - Verify environment variables

2. **Check DNS:**
   - Verify CNAME record is correct
   - Wait for DNS propagation (can take up to 24 hours)

3. **Check GitHub:**
   - Ensure latest code is pushed to correct branch
   - Verify GitHub Actions deployment succeeded

4. **Test URLs:**
   - Try the direct Azure SWA URL first
   - Then test your custom subdomain

## Debug Commands

```bash
# Test DNS resolution
nslookup your-subdomain.com

# Test HTTP response
curl -I https://your-subdomain.com

# Check SSL certificate
openssl s_client -connect your-subdomain.com:443 -servername your-subdomain.com
```

## Common Error Messages and Solutions

### "This site can't be reached"
- DNS issue: Check CNAME record
- Domain not configured in Azure

### "404 Not Found"
- Check if custom domain is validated in Azure
- Verify deployment completed successfully

### "ERR_SSL_VERSION_OR_CIPHER_MISMATCH"
- SSL certificate still provisioning
- Wait 10-15 minutes after domain validation

### Authentication redirect loops
- Check Azure AD app redirect URIs
- Verify AZURE_CLIENT_ID environment variable

## Next Steps

If subdomain still doesn't work:

1. **Temporarily use the direct Azure SWA URL** to verify the app works
2. **Check Azure Portal logs** for any errors
3. **Contact Azure Support** if custom domain validation fails
4. **Consider using a different subdomain** to test if it's domain-specific