# GitHub to Azure DevOps Integration Guide

## Overview

This document explains how to integrate the Partner Portal project with Azure DevOps for enterprise-grade CI/CD pipelines, while maintaining GitHub as the source code repository.

## Integration Options

### Option 1: GitHub Actions Only (Current Setup)
- **File**: `/.github/workflows/azure-static-web-apps.yml`
- **Best for**: Simple deployments, GitHub-centric workflows
- **Features**: Direct GitHub integration, simple configuration

### Option 2: Azure DevOps Pipelines (Enterprise)
- **File**: `/azure-pipelines.yml`
- **Best for**: Enterprise environments, complex workflows, advanced reporting
- **Features**: Advanced pipeline features, integration with Azure services

### Option 3: Hybrid Approach
- Use GitHub Actions for PR validation
- Use Azure DevOps for production deployments
- Maintain code in GitHub, deploy through Azure DevOps

## Setting Up Azure DevOps Integration

### 1. Create Azure DevOps Project

```bash
# Using Azure DevOps CLI
az devops project create --name "Partner Portal" --description "Government Partner Portal Static Web App"
```

### 2. Connect GitHub Repository

1. **In Azure DevOps**:
   - Go to Project Settings → Service connections
   - Create new service connection → GitHub
   - Authorize Azure DevOps to access your GitHub repository

2. **Configure Repository Connection**:
   - Repository: `365Evergreen/static-web-app`
   - Branch: `partner-portal`
   - Pipeline file: `/azure-pipelines.yml`

### 3. Configure Pipeline Variables

In Azure DevOps → Pipelines → Library → Variable Groups:

#### Variable Group: "partner-portal-config"

| Variable Name | Value | Secret |
|---------------|-------|--------|
| `VITE_CLIENT_ID` | Your Azure AD Client ID | No |
| `VITE_TENANT_ID` | Your Azure AD Tenant ID | No |
| `VITE_SHAREPOINT_TENANT` | `365evergreen` | No |
| `VITE_HUB_SITE_URL` | SharePoint hub site URL | No |
| `VITE_WORDPRESS_URL` | WordPress site URL | No |
| `VITE_API_BASE_URL` | Static web app URL | No |
| `AZURE_STATIC_WEB_APPS_API_TOKEN` | Azure SWA deployment token | Yes |

### 4. Create Service Connections

#### Azure Resource Manager Connection
- **Name**: `azure-partner-portal-subscription`
- **Subscription**: Your Azure subscription
- **Resource Group**: `rg-partner-portal`

#### GitHub Connection
- **Name**: `github-365evergreen`
- **Repository**: `365Evergreen/static-web-app`
- **Authentication**: OAuth or Personal Access Token

## Pipeline Features

### Build Stage
- **Node.js Setup**: Configures Node.js 18.x environment
- **Dependency Caching**: Caches npm packages for faster builds
- **Type Checking**: Runs TypeScript compiler checks
- **Linting**: Code quality checks with ESLint
- **Build**: Production optimized build with Vite
- **Artifact Publishing**: Publishes build output for deployment

### Deploy Stage
- **Environment Gates**: Requires approval for production deployments
- **Azure Static Web Apps**: Deploys to Azure Static Web Apps
- **Conditional Deployment**: Only deploys from main/partner-portal branches

### Post-Deploy Stage
- **Health Checks**: Validates deployment success
- **Notifications**: Sends deployment status notifications

## Advanced Configurations

### Multi-Environment Deployment

```yaml
# Add to azure-pipelines.yml for multiple environments
- stage: DeployStaging
  displayName: 'Deploy to Staging'
  dependsOn: Build
  condition: eq(variables['Build.SourceBranch'], 'refs/heads/develop')
  variables:
    environmentName: 'staging'
    staticWebAppName: 'swa-partner-portal-staging'

- stage: DeployProduction
  displayName: 'Deploy to Production'
  dependsOn: Build
  condition: eq(variables['Build.SourceBranch'], 'refs/heads/main')
  variables:
    environmentName: 'production'
    staticWebAppName: 'swa-partner-portal-prod'
```

### Security Scanning

```yaml
# Add security scanning steps
- task: SonarCloudPrepare@1
  inputs:
    SonarCloud: 'SonarCloud-Connection'
    organization: 'your-org'
    scannerMode: 'CLI'

- task: Npm@1
  inputs:
    command: 'custom'
    customCommand: 'audit --audit-level moderate'
  displayName: 'Security audit'
```

### Performance Testing

```yaml
# Add performance testing
- task: PowerShell@2
  inputs:
    targetType: 'inline'
    script: |
      # Lighthouse CI performance testing
      npm install -g @lhci/cli
      lhci autorun --upload.target=temporary-public-storage
  displayName: 'Performance Testing'
```

## Comparison: GitHub Actions vs Azure DevOps

| Feature | GitHub Actions | Azure DevOps |
|---------|----------------|---------------|
| **Setup Complexity** | Simple | Moderate |
| **Integration** | Native GitHub | Requires setup |
| **Advanced Features** | Limited | Extensive |
| **Reporting** | Basic | Advanced |
| **Approvals** | Limited | Full workflow |
| **Environments** | Basic | Advanced |
| **Cost** | Free for public repos | Paid plans available |
| **Enterprise Features** | Limited | Full enterprise suite |

## Hybrid Approach Implementation

### GitHub Actions for PR Validation

```yaml
# .github/workflows/pr-validation.yml
name: PR Validation
on:
  pull_request:
    branches: [main, partner-portal]

jobs:
  validate:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run lint
      - run: npm run type-check
      - run: npm run build
```

### Azure DevOps for Production Deployment

Use the main `azure-pipelines.yml` for production deployments triggered by:
- Merge to main branch
- Manual deployment approval
- Scheduled deployments

## Monitoring and Reporting

### Azure DevOps Dashboard

1. **Pipeline Analytics**: Build success rates, duration trends
2. **Deployment Frequency**: Track deployment cadence
3. **Lead Time**: Measure time from commit to production
4. **Failure Rate**: Monitor deployment failures

### Integration with Azure Monitor

```yaml
# Add to pipeline for Azure Monitor integration
- task: AzureCLI@2
  inputs:
    azureSubscription: $(azureSubscription)
    scriptType: 'bash'
    scriptLocation: 'inlineScript'
    inlineScript: |
      # Send custom metrics to Azure Monitor
      az monitor metrics send --resource /subscriptions/.../resourceGroups/.../providers/Microsoft.Web/staticSites/...
```

## Troubleshooting

### Common Issues

1. **Service Connection Failures**
   - Verify Azure permissions
   - Check service principal expiration
   - Validate GitHub token permissions

2. **Build Failures**
   - Check environment variables
   - Verify Node.js version compatibility
   - Review dependency conflicts

3. **Deployment Issues**
   - Validate Azure Static Web Apps token
   - Check resource group permissions
   - Verify subscription access

### Debug Steps

1. **Enable Pipeline Debugging**:
   ```yaml
   variables:
     system.debug: true
   ```

2. **Check Agent Logs**: Review detailed pipeline execution logs
3. **Validate Permissions**: Ensure service connections have proper access
4. **Test Locally**: Run pipeline steps locally for debugging

## Migration Strategy

### From GitHub Actions to Azure DevOps

1. **Phase 1**: Set up Azure DevOps pipeline alongside GitHub Actions
2. **Phase 2**: Test Azure DevOps pipeline with staging deployments
3. **Phase 3**: Switch production deployments to Azure DevOps
4. **Phase 4**: Deprecate GitHub Actions deployment workflow

### Rollback Plan

1. Keep GitHub Actions workflow available
2. Maintain environment variables in both systems
3. Document switching procedures
4. Test rollback scenarios

## Support and Maintenance

### Regular Tasks

1. **Monthly**: Review pipeline performance metrics
2. **Quarterly**: Update service connection credentials
3. **Annually**: Review and update pipeline security settings

### Monitoring

- Set up alerts for pipeline failures
- Monitor deployment success rates
- Track build performance trends
- Review security scan results

---

**Note**: This integration requires appropriate Azure DevOps licensing and permissions. Consult with your organization's DevOps team for implementation guidance.