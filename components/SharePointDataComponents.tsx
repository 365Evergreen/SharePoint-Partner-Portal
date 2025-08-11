// Components that integrate with SharePoint data
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Skeleton } from './ui/skeleton';
import { 
  FileText, 
  Download, 
  Upload, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Users,
  TrendingUp,
  ExternalLink
} from 'lucide-react';
import { sharePointService, wordPressService } from '../services/sharepoint-api';
import { useUserData } from '../hooks/useSharePointAuth';
import { useMockData } from './MockDataProvider';
import { isDevelopment } from '../config/environment';
import { ImageWithFallback } from './figma/ImageWithFallback';

// Enhanced Document Portal with SharePoint integration
export function SharePointDocumentPortal() {
  // Use mock data in development or when SharePoint is not configured
  const mockData = isDevelopment() ? useMockData() : null;
  const realData = !isDevelopment() ? useUserData() : { userData: null, loading: false };
  
  // Choose data source based on environment
  const userData = mockData?.documents ? { documents: mockData.documents } : realData.userData;
  const loading = mockData?.loading || realData.loading || false;
  
  const [uploadProgress, setUploadProgress] = useState<number | null>(null);
  const [recentDocuments, setRecentDocuments] = useState<any[]>([]);

  useEffect(() => {
    if (userData?.documents) {
      setRecentDocuments(userData.documents.slice(0, 5));
    }
  }, [userData]);

  const handleFileUpload = async (files: FileList) => {
    if (!files.length) return;

    try {
      setUploadProgress(0);
      
      for (const file of Array.from(files)) {
        // Upload to user's primary accessible site
        const primarySite = userData?.accessibleSites?.[0];
        if (primarySite) {
          await sharePointService.submitDocument(
            primarySite,
            'Documents',
            file,
            {
              Title: file.name,
              SubmittedBy: userData?.profile?.displayName,
              SubmissionDate: new Date().toISOString(),
              DocumentType: 'Partner Submission'
            }
          );
        }
        setUploadProgress(100);
      }

      // Refresh document list
      // This would trigger a refetch in a real implementation
      setTimeout(() => setUploadProgress(null), 2000);
    } catch (error) {
      console.error('Upload failed:', error);
      setUploadProgress(null);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Document Portal</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-32 w-full" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Upload Area */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Upload className="w-5 h-5" />
            <span>Submit Documents</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div 
            className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-green-400 transition-colors cursor-pointer"
            onClick={() => document.getElementById('fileInput')?.click()}
          >
            <input
              id="fileInput"
              type="file"
              multiple
              className="hidden"
              onChange={(e) => e.target.files && handleFileUpload(e.target.files)}
              accept=".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx"
            />
            
            {uploadProgress !== null ? (
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                  <Upload className="w-8 h-8 text-green-600" />
                </div>
                <div className="space-y-2">
                  <p className="font-medium">Uploading to SharePoint...</p>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${uploadProgress}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-600">{uploadProgress}% complete</p>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                  <FileText className="w-8 h-8 text-green-600" />
                </div>
                <div>
                  <p className="text-lg font-medium">Drop files here or click to upload</p>
                  <p className="text-sm text-gray-600">
                    Supported: PDF, Word, Excel, PowerPoint (Max 10MB per file)
                  </p>
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Recent Documents */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <FileText className="w-5 h-5" />
              <span>Recent Documents</span>
            </div>
            <Badge variant="secondary">{recentDocuments.length} files</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {recentDocuments.length > 0 ? (
            <div className="space-y-3">
              {recentDocuments.map((doc, index) => (
                <div key={index} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <FileText className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-medium">{doc.name}</p>
                      <p className="text-sm text-gray-600">
                        Modified {new Date(doc.lastModified).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm" asChild>
                      <a href={doc.downloadUrl} target="_blank" rel="noopener noreferrer">
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </a>
                    </Button>
                    <Button variant="outline" size="sm" asChild>
                      <a href={doc.webUrl} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4 mr-1" />
                        View
                      </a>
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8">
              <FileText className="w-12 h-12 mx-auto text-gray-400 mb-4" />
              <p className="text-gray-600">No documents found. Upload your first document above.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// Performance Dashboard with SharePoint data
export function SharePointPerformanceDashboard() {
  // Use mock data in development or when SharePoint is not configured
  const mockData = isDevelopment() ? useMockData() : null;
  const realData = !isDevelopment() ? useUserData() : { userData: null, loading: false };
  
  // Choose data source based on environment
  const userData = mockData?.performanceMetrics ? { performanceMetrics: mockData.performanceMetrics } : realData.userData;
  const loading = mockData?.loading || realData.loading || false;
  
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    if (userData?.performanceMetrics) {
      setMetrics(userData.performanceMetrics);
    }
  }, [userData]);

  if (loading || !metrics) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i}>
            <CardContent className="p-6">
              <Skeleton className="h-24 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const performanceCards = [
    {
      title: 'Active Contracts',
      value: metrics.totalContracts,
      icon: FileText,
      color: '#4a7c59',
      bgColor: '#f1f8e9'
    },
    {
      title: 'Performance Score',
      value: `${Math.round(metrics.averageScore)}%`,
      icon: TrendingUp,
      color: '#8bc34a',
      bgColor: '#f9fff9'
    },
    {
      title: 'Completed Tasks',
      value: metrics.completedTasks,
      icon: CheckCircle,
      color: '#757575',
      bgColor: '#f5f5f5'
    },
    {
      title: 'Pending Items',
      value: metrics.pendingTasks,
      icon: Clock,
      color: '#9e9e9e',
      bgColor: '#fafafa'
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {performanceCards.map((card, index) => (
        <Card key={index} className="border-0 shadow-lg" style={{ backgroundColor: card.bgColor }}>
          <CardContent className="p-6 text-center">
            <div 
              className="rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-4"
              style={{ backgroundColor: card.color }}
            >
              <card.icon className="w-6 h-6 text-white" />
            </div>
            <div className="text-3xl font-bold mb-2" style={{ color: card.color }}>
              {card.value}
            </div>
            <p className="font-medium" style={{ color: card.color }}>
              {card.title}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

// WordPress Content Integration
export function WordPressContentFeed() {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchWordPressContent();
  }, []);

  const fetchWordPressContent = async () => {
    try {
      const [announcements, pages] = await Promise.all([
        wordPressService.getAnnouncements(),
        wordPressService.getPages({ per_page: 3 })
      ]);

      setPosts([...announcements.slice(0, 2), ...pages]);
    } catch (error) {
      console.error('Error fetching WordPress content:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Latest Updates</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-4 w-3/4" />
              <Skeleton className="h-3 w-full" />
              <Skeleton className="h-3 w-1/2" />
            </div>
          ))}
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <AlertCircle className="w-5 h-5" />
          <span>Latest Updates</span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {posts.length > 0 ? (
            posts.map((post, index) => (
              <div key={index} className="border-l-4 border-green-400 pl-4 py-2">
                <h4 className="font-medium text-gray-800" dangerouslySetInnerHTML={{ __html: post.title?.rendered || post.title }} />
                <p className="text-sm text-gray-600 mt-1" dangerouslySetInnerHTML={{ 
                  __html: post.excerpt?.rendered?.replace(/<[^>]*>/g, '').substring(0, 150) + '...' || 
                          post.content?.rendered?.replace(/<[^>]*>/g, '').substring(0, 150) + '...'
                }} />
                <p className="text-xs text-gray-500 mt-2">
                  {new Date(post.date).toLocaleDateString()} • 
                  <a href={post.link} target="_blank" rel="noopener noreferrer" className="text-green-600 hover:underline ml-1">
                    Read more
                  </a>
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-600 text-center py-4">No updates available</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
}