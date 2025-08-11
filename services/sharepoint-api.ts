// SharePoint API Service for Azure Static Web App Integration
import { Client } from '@microsoft/microsoft-graph-client';
import { AuthCodeMSALBrowserAuthenticationProvider } from '@microsoft/microsoft-graph-client/authProviders/authCodeMsalBrowser';
import { PublicClientApplication, Configuration, LogLevel } from '@azure/msal-browser';
import { environmentConfig, getMSALConfig, getSharePointConfig } from '../config/environment';

// Get MSAL configuration from environment
const msalConfig: Configuration = getMSALConfig();

// Get SharePoint configuration from environment
export const SHAREPOINT_CONFIG = getSharePointConfig();

// WordPress Integration Configuration
export const WORDPRESS_CONFIG = {
  baseUrl: environmentConfig.wordPressUrl || 'https://partnerportal.pauljmurphy.com',
  apiEndpoint: '/wp-json/wp/v2'
};

class SharePointService {
  private msalInstance: PublicClientApplication;
  private graphClient: Client | null = null;
  private currentUser: any = null;

  constructor() {
    this.msalInstance = new PublicClientApplication(msalConfig);
  }

  // Initialize authentication
  async initialize(): Promise<void> {
    await this.msalInstance.initialize();
    
    // Handle redirect response
    try {
      const response = await this.msalInstance.handleRedirectPromise();
      if (response) {
        this.currentUser = response.account;
        await this.initializeGraphClient();
      }
    } catch (error) {
      console.error('Error handling redirect:', error);
    }

    // Check if user is already signed in
    const accounts = this.msalInstance.getAllAccounts();
    if (accounts.length > 0) {
      this.currentUser = accounts[0];
      await this.initializeGraphClient();
    }
  }

  // Sign in user
  async signIn(): Promise<void> {
    try {
      const loginRequest = {
        scopes: SHAREPOINT_CONFIG.scopes,
        prompt: 'select_account'
      };

      const response = await this.msalInstance.loginPopup(loginRequest);
      this.currentUser = response.account;
      await this.initializeGraphClient();
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    }
  }

  // Sign out user
  async signOut(): Promise<void> {
    await this.msalInstance.logoutPopup();
    this.currentUser = null;
    this.graphClient = null;
  }

  // Initialize Microsoft Graph client
  private async initializeGraphClient(): Promise<void> {
    try {
      const authProvider = new AuthCodeMSALBrowserAuthenticationProvider(
        this.msalInstance,
        {
          account: this.currentUser,
          scopes: SHAREPOINT_CONFIG.scopes,
          interactionType: 'popup'
        }
      );

      this.graphClient = Client.initWithMiddleware({
        authProvider
      });
    } catch (error) {
      console.error('Failed to initialize Graph client:', error);
      throw error;
    }
  }

  // Get current user info
  getCurrentUser(): any {
    return this.currentUser;
  }

  // Check if user is authenticated
  isAuthenticated(): boolean {
    return this.currentUser !== null && this.graphClient !== null;
  }

  // Get user's accessible sites based on their permissions
  async getUserAccessibleSites(): Promise<any[]> {
    if (!this.graphClient) throw new Error('Not authenticated');

    try {
      // Get user's groups to determine site access
      const userGroups = await this.graphClient.api('/me/memberOf').get();
      
      // Filter sites based on user's group membership
      // This is a simplified example - you'd implement proper permission checking
      const accessibleSites = SHAREPOINT_CONFIG.teamSites.filter(siteUrl => {
        // Extract site name from URL for group matching
        const siteName = siteUrl.split('/').pop();
        return userGroups.value.some((group: any) => 
          group.displayName?.toLowerCase().includes(siteName?.toLowerCase() || '')
        );
      });

      return accessibleSites;
    } catch (error) {
      console.error('Error getting user sites:', error);
      return [];
    }
  }

  // Get documents from user's accessible sites
  async getUserDocuments(siteUrl: string, libraryName: string = 'Documents'): Promise<any[]> {
    if (!this.graphClient) throw new Error('Not authenticated');

    try {
      // Extract site path from URL
      const sitePath = siteUrl.replace('https://365evergreen.sharepoint.com', '');
      
      // Get site ID
      const site = await this.graphClient
        .api(`/sites/365evergreen.sharepoint.com:${sitePath}`)
        .get();

      // Get document library
      const drive = await this.graphClient
        .api(`/sites/${site.id}/drives`)
        .filter(`name eq '${libraryName}'`)
        .get();

      if (drive.value.length === 0) {
        return [];
      }

      // Get documents from the library
      const documents = await this.graphClient
        .api(`/drives/${drive.value[0].id}/root/children`)
        .expand('thumbnails')
        .get();

      return documents.value.map((doc: any) => ({
        id: doc.id,
        name: doc.name,
        size: doc.size,
        lastModified: doc.lastModifiedDateTime,
        downloadUrl: doc['@microsoft.graph.downloadUrl'],
        webUrl: doc.webUrl,
        thumbnail: doc.thumbnails?.[0]?.medium?.url,
        createdBy: doc.createdBy?.user?.displayName
      }));
    } catch (error) {
      console.error('Error fetching documents:', error);
      return [];
    }
  }

  // Get list items (contracts, tasks, etc.)
  async getListItems(siteUrl: string, listName: string): Promise<any[]> {
    if (!this.graphClient) throw new Error('Not authenticated');

    try {
      const sitePath = siteUrl.replace('https://365evergreen.sharepoint.com', '');
      
      const site = await this.graphClient
        .api(`/sites/365evergreen.sharepoint.com:${sitePath}`)
        .get();

      const list = await this.graphClient
        .api(`/sites/${site.id}/lists`)
        .filter(`displayName eq '${listName}'`)
        .get();

      if (list.value.length === 0) {
        return [];
      }

      const items = await this.graphClient
        .api(`/sites/${site.id}/lists/${list.value[0].id}/items`)
        .expand('fields')
        .get();

      return items.value.map((item: any) => ({
        id: item.id,
        ...item.fields
      }));
    } catch (error) {
      console.error('Error fetching list items:', error);
      return [];
    }
  }

  // Submit document to SharePoint
  async submitDocument(siteUrl: string, libraryName: string, file: File, metadata: any): Promise<any> {
    if (!this.graphClient) throw new Error('Not authenticated');

    try {
      const sitePath = siteUrl.replace('https://365evergreen.sharepoint.com', '');
      
      const site = await this.graphClient
        .api(`/sites/365evergreen.sharepoint.com:${sitePath}`)
        .get();

      const drive = await this.graphClient
        .api(`/sites/${site.id}/drives`)
        .filter(`name eq '${libraryName}'`)
        .get();

      if (drive.value.length === 0) {
        throw new Error(`Library '${libraryName}' not found`);
      }

      // Upload file
      const uploadedFile = await this.graphClient
        .api(`/drives/${drive.value[0].id}/root:/${file.name}:/content`)
        .put(file);

      // Update metadata if provided
      if (metadata && Object.keys(metadata).length > 0) {
        await this.graphClient
          .api(`/drives/${drive.value[0].id}/items/${uploadedFile.id}/listItem/fields`)
          .patch(metadata);
      }

      return uploadedFile;
    } catch (error) {
      console.error('Error submitting document:', error);
      throw error;
    }
  }

  // Get performance metrics from SharePoint lists
  async getPerformanceMetrics(partnerName: string): Promise<any> {
    if (!this.graphClient) throw new Error('Not authenticated');

    try {
      // This would fetch from a performance tracking list
      const performanceSite = 'https://365evergreen.sharepoint.com/sites/performance';
      const metrics = await this.getListItems(performanceSite, 'PerformanceMetrics');
      
      // Filter by partner name
      const partnerMetrics = metrics.filter(metric => 
        metric.PartnerName === partnerName
      );

      // Aggregate metrics
      return {
        totalContracts: partnerMetrics.length,
        averageScore: partnerMetrics.reduce((sum, m) => sum + (m.Score || 0), 0) / partnerMetrics.length,
        completedTasks: partnerMetrics.filter(m => m.Status === 'Completed').length,
        pendingTasks: partnerMetrics.filter(m => m.Status === 'Pending').length
      };
    } catch (error) {
      console.error('Error fetching performance metrics:', error);
      return {
        totalContracts: 0,
        averageScore: 0,
        completedTasks: 0,
        pendingTasks: 0
      };
    }
  }
}

// WordPress Service for content management
class WordPressService {
  private baseUrl: string;

  constructor() {
    this.baseUrl = WORDPRESS_CONFIG.baseUrl + WORDPRESS_CONFIG.apiEndpoint;
  }

  // Get posts/pages
  async getPosts(params: any = {}): Promise<any[]> {
    try {
      const queryParams = new URLSearchParams(params).toString();
      const response = await fetch(`${this.baseUrl}/posts?${queryParams}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching WordPress posts:', error);
      return [];
    }
  }

  // Get pages
  async getPages(params: any = {}): Promise<any[]> {
    try {
      const queryParams = new URLSearchParams(params).toString();
      const response = await fetch(`${this.baseUrl}/pages?${queryParams}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch pages');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching WordPress pages:', error);
      return [];
    }
  }

  // Get single post by ID or slug
  async getPost(idOrSlug: string | number): Promise<any> {
    try {
      const endpoint = typeof idOrSlug === 'number' ? 
        `${this.baseUrl}/posts/${idOrSlug}` : 
        `${this.baseUrl}/posts?slug=${idOrSlug}`;
      
      const response = await fetch(endpoint);
      
      if (!response.ok) {
        throw new Error('Failed to fetch post');
      }

      const result = await response.json();
      return Array.isArray(result) ? result[0] : result;
    } catch (error) {
      console.error('Error fetching WordPress post:', error);
      return null;
    }
  }

  // Get categories
  async getCategories(): Promise<any[]> {
    try {
      const response = await fetch(`${this.baseUrl}/categories?per_page=100`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch categories');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching WordPress categories:', error);
      return [];
    }
  }

  // Get tags
  async getTags(): Promise<any[]> {
    try {
      const response = await fetch(`${this.baseUrl}/tags?per_page=100`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch tags');
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching WordPress tags:', error);
      return [];
    }
  }

  // Get posts with advanced filtering
  async getPostsWithFilters(filters: {
    page?: number;
    per_page?: number;
    categories?: string;
    tags?: string;
    search?: string;
    orderby?: string;
    order?: 'asc' | 'desc';
    author?: number;
    before?: string;
    after?: string;
  } = {}): Promise<{ posts: any[], totalPages: number, total: number }> {
    try {
      const params = new URLSearchParams();
      
      // Add filters to params
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          params.append(key, value.toString());
        }
      });

      const response = await fetch(`${this.baseUrl}/posts?${params.toString()}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch posts');
      }

      const posts = await response.json();
      const totalPages = parseInt(response.headers.get('X-WP-TotalPages') || '1');
      const total = parseInt(response.headers.get('X-WP-Total') || '0');

      return { posts, totalPages, total };
    } catch (error) {
      console.error('Error fetching WordPress posts with filters:', error);
      return { posts: [], totalPages: 1, total: 0 };
    }
  }

  // Get announcements (custom post type)
  async getAnnouncements(): Promise<any[]> {
    try {
      const response = await fetch(`${this.baseUrl}/announcements`);
      
      if (!response.ok) {
        // Fallback to regular posts with announcement category
        return this.getPosts({ categories: 'announcements' });
      }

      return await response.json();
    } catch (error) {
      console.error('Error fetching announcements:', error);
      return [];
    }
  }
}

// Export service instances
export const sharePointService = new SharePointService();
export const wordPressService = new WordPressService();

// Initialize SharePoint service on app load
export const initializeServices = async (): Promise<void> => {
  try {
    await sharePointService.initialize();
  } catch (error) {
    console.error('Failed to initialize services:', error);
  }
};