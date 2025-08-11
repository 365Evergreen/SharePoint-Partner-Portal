# Azure Static Web Apps Deployment Checklist

## Pre-Deployment Checklist

### 1. Azure Resources
- [ ] Azure Subscription active and accessible
- [ ] Resource Group created for the Partner Portal
- [ ] Azure AD tenant configured
- [ ] SharePoint Online tenant set up

### 2. GitHub Repository
- [ ] Code pushed to `partner-portal` branch
- [ ] GitHub Actions workflows enabled
- [ ] Repository secrets configured
- [ ] Collaborators have appropriate access

### 3. Azure AD Application
- [ ] App registration created
- [ ] Redirect URIs configured
- [ ] API permissions granted
- [ ] Admin consent provided
- [ ] Client secret generated (if needed)

### 4. SharePoint Configuration
- [ ] Hub site created: `/sites/partnerportal`
- [ ] Team sites created and associated
- [ ] Document libraries configured
- [ ] Permissions set up correctly
- [ ] Azure AD app granted SharePoint access

## Environment Variables Configuration

### Required GitHub Secrets
- [ ] `AZURE_STATIC_WEB_APPS_API_TOKEN`
- [ ] `VITE_CLIENT_ID`
- [ ] `VITE_TENANT_ID`
- [ ] `VITE_SHAREPOINT_TENANT`
- [ ] `VITE_HUB_SITE_URL`
- [ ] `VITE_API_BASE_URL`

### Optional GitHub Secrets
- [ ] `VITE_WORDPRESS_URL`

### Azure Static Web App Configuration
- [ ] Environment variables added in Azure Portal
- [ ] Custom domain configured (if applicable)
- [ ] SSL certificate validated

## Deployment Steps

### 1. Initial Deployment
- [ ] Create Azure Static Web App via Azure CLI or Portal
- [ ] Link to GitHub repository
- [ ] Configure build settings
- [ ] Test initial deployment

### 2. Configuration
- [ ] Add environment variables
- [ ] Configure authentication
- [ ] Set up custom domain (if needed)
- [ ] Configure routing rules

### 3. Testing
- [ ] Verify application loads correctly
- [ ] Test authentication flow
- [ ] Verify SharePoint integration
- [ ] Test WordPress blog integration (if configured)
- [ ] Check responsive design
- [ ] Validate error pages (403, 404)

### 4. Security
- [ ] Review security headers
- [ ] Test role-based access
- [ ] Verify CORS configuration
- [ ] Check authentication requirements

## Post-Deployment Checklist

### 1. Monitoring
- [ ] Application Insights configured
- [ ] Performance monitoring enabled
- [ ] Error tracking set up
- [ ] Custom alerts configured

### 2. Documentation
- [ ] Deployment documentation updated
- [ ] User guide created
- [ ] Admin guide documented
- [ ] Support contacts established

### 3. Access Management
- [ ] External partner access configured
- [ ] Internal user roles assigned
- [ ] Content editor permissions set
- [ ] Admin access verified

### 4. Backup and Recovery
- [ ] Configuration backup created
- [ ] Recovery procedures documented
- [ ] Environment variables exported
- [ ] DNS settings documented

## Validation Tests

### Functional Testing
- [ ] User authentication works
- [ ] SharePoint document access functional
- [ ] Document upload/download works
- [ ] Performance metrics display correctly
- [ ] Blog posts load (if WordPress configured)
- [ ] Search functionality works
- [ ] Mobile responsiveness verified

### Security Testing
- [ ] Unauthorized access blocked
- [ ] Role-based permissions enforced
- [ ] HTTPS redirect working
- [ ] Security headers present
- [ ] No sensitive data exposed

### Performance Testing
- [ ] Page load times acceptable (<3 seconds)
- [ ] Large file uploads work
- [ ] Concurrent user access tested
- [ ] Mobile performance validated
- [ ] Caching working correctly

## Troubleshooting Common Issues

### Authentication Issues
- [ ] Check Azure AD app registration
- [ ] Verify redirect URIs
- [ ] Confirm API permissions
- [ ] Check tenant configuration

### SharePoint Access Issues
- [ ] Verify site permissions
- [ ] Check API scopes
- [ ] Confirm user group memberships
- [ ] Test Graph API access

### Build/Deployment Issues
- [ ] Check environment variables
- [ ] Verify Node.js version
- [ ] Review build logs
- [ ] Check dependency versions

## Rollback Plan

### If Deployment Fails
1. [ ] Revert to previous working branch
2. [ ] Check and fix configuration issues
3. [ ] Re-run deployment pipeline
4. [ ] Verify functionality

### If Issues Found Post-Deployment
1. [ ] Document issues clearly
2. [ ] Assess impact and urgency
3. [ ] Apply hotfix or rollback
4. [ ] Communicate with stakeholders

## Sign-off

### Technical Lead
- [ ] Code review completed
- [ ] Security review passed
- [ ] Performance requirements met
- [ ] Documentation complete

### Business Owner
- [ ] Functional requirements met
- [ ] User acceptance testing passed
- [ ] Training materials ready
- [ ] Go-live approval granted

### Operations Team
- [ ] Monitoring configured
- [ ] Support procedures ready
- [ ] Backup verified
- [ ] Incident response plan ready

---

**Deployment Date**: _______________
**Deployed By**: _______________
**Approved By**: _______________
**Version**: _______________