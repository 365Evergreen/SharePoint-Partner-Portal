// Environment configuration for the Partner Portal
// This file manages environment variables for different deployment scenarios

export interface EnvironmentConfig {
  clientId: string;
  tenantId: string;
  sharePointTenant: string;
  hubSiteUrl: string;
  wordPressUrl?: string;
  environment: 'development' | 'staging' | 'production';
  apiBaseUrl: string;
}

// Default configuration for development
const defaultConfig: EnvironmentConfig = {
  clientId: 'YOUR_CLIENT_ID_HERE',
  tenantId: 'YOUR_TENANT_ID_HERE',
  sharePointTenant: '365evergreen',
  hubSiteUrl: 'https://365evergreen.sharepoint.com/sites/partnerportal',
  wordPressUrl: 'YOUR_WORDPRESS_SITE_URL',
  environment: 'development',
  apiBaseUrl: 'https://localhost:3000'
};

// Function to get environment variables
// For Azure Static Web Apps and Vite, environment variables are available via import.meta.env
const getEnvVar = (key: string, fallback: string = ''): string => {
  // Check if we're in a Vite environment
  if (typeof import.meta !== 'undefined' && import.meta.env) {
    const value = import.meta.env[key];
    if (value) {
      return value;
    }
  }
  
  // Fallback for development/testing
  if (typeof window !== 'undefined') {
    const envMapping: Record<string, string> = {
      'VITE_CLIENT_ID': defaultConfig.clientId,
      'VITE_TENANT_ID': defaultConfig.tenantId,
      'VITE_SHAREPOINT_TENANT': defaultConfig.sharePointTenant,
      'VITE_HUB_SITE_URL': defaultConfig.hubSiteUrl,
      'VITE_WORDPRESS_URL': defaultConfig.wordPressUrl || '',
      'VITE_ENVIRONMENT': defaultConfig.environment,
      'VITE_API_BASE_URL': defaultConfig.apiBaseUrl
    };
    
    return envMapping[key] || fallback;
  }
  
  return fallback;
};

// Build the configuration object
export const environmentConfig: EnvironmentConfig = {
  clientId: getEnvVar('VITE_CLIENT_ID', defaultConfig.clientId),
  tenantId: getEnvVar('VITE_TENANT_ID', defaultConfig.tenantId),
  sharePointTenant: getEnvVar('VITE_SHAREPOINT_TENANT', defaultConfig.sharePointTenant),
  hubSiteUrl: getEnvVar('VITE_HUB_SITE_URL', defaultConfig.hubSiteUrl),
  wordPressUrl: getEnvVar('VITE_WORDPRESS_URL', defaultConfig.wordPressUrl),
  environment: getEnvVar('VITE_ENVIRONMENT', defaultConfig.environment) as 'development' | 'staging' | 'production',
  apiBaseUrl: getEnvVar('VITE_API_BASE_URL', defaultConfig.apiBaseUrl)
};

// Validation function
export const validateEnvironmentConfig = (): boolean => {
  const requiredFields = ['clientId', 'tenantId', 'sharePointTenant', 'hubSiteUrl'];
  
  for (const field of requiredFields) {
    const value = environmentConfig[field as keyof EnvironmentConfig];
    if (!value || value.includes('YOUR_') || value.includes('HERE')) {
      console.warn(`Environment variable ${field} is not properly configured`);
      return false;
    }
  }
  
  return true;
};

// Development mode helper
export const isDevelopment = (): boolean => {
  return environmentConfig.environment === 'development';
};

// Production mode helper
export const isProduction = (): boolean => {
  return environmentConfig.environment === 'production';
};

// SharePoint configuration helper
export const getSharePointConfig = () => {
  return {
    hubSiteUrl: environmentConfig.hubSiteUrl,
    teamSites: [
      `https://${environmentConfig.sharePointTenant}.sharepoint.com/sites/contracts`,
      `https://${environmentConfig.sharePointTenant}.sharepoint.com/sites/documents`,
      `https://${environmentConfig.sharePointTenant}.sharepoint.com/sites/performance`,
      `https://${environmentConfig.sharePointTenant}.sharepoint.com/sites/support`
    ],
    scopes: [
      'https://graph.microsoft.com/Sites.Read.All',
      'https://graph.microsoft.com/Files.Read.All',
      'https://graph.microsoft.com/User.Read'
    ]
  };
};

// MSAL configuration helper
export const getMSALConfig = () => {
  return {
    auth: {
      clientId: environmentConfig.clientId,
      authority: `https://login.microsoftonline.com/${environmentConfig.tenantId}`,
      redirectUri: typeof window !== 'undefined' ? window.location.origin : environmentConfig.apiBaseUrl,
    },
    cache: {
      cacheLocation: 'sessionStorage' as const,
      storeAuthStateInCookie: false,
    },
    system: {
      loggerOptions: {
        loggerCallback: (level: any, message: string, containsPii: boolean) => {
          if (containsPii) return;
          if (isDevelopment()) {
            console.log(`MSAL [${level}]: ${message}`);
          }
        }
      }
    }
  };
};