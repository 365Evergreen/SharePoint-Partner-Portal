import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { SharePointDocumentLibrary } from './SharePointDocumentLibrary';
import { 
  FolderOpen, 
  FileText, 
  Code, 
  Eye, 
  Settings,
  ExternalLink,
  Info
} from 'lucide-react';

interface SharePointDocumentLibraryDemoProps {
  userRole: 'partner' | 'internal' | 'editor';
}

export function SharePointDocumentLibraryDemo({ userRole }: SharePointDocumentLibraryDemoProps) {
  const [activeDemo, setActiveDemo] = useState('contracts');

  const demoLibraries = [
    {
      id: 'contracts',
      name: 'Contract Documents',
      description: 'Contract templates, agreements, and legal documents',
      siteUrl: 'https://365evergreen.sharepoint.com/sites/contracts',
      libraryName: 'Contract Documents',
      icon: <FileText className="w-5 h-5" />,
      color: 'blue'
    },
    {
      id: 'shared',
      name: 'Shared Resources',
      description: 'Shared documents, presentations, and resources',
      siteUrl: 'https://365evergreen.sharepoint.com/sites/shared',
      libraryName: 'Shared Documents',
      icon: <FolderOpen className="w-5 h-5" />,
      color: 'green'
    },
    {
      id: 'reports',
      name: 'Performance Reports',
      description: 'Quarterly reports, analytics, and performance data',
      siteUrl: 'https://365evergreen.sharepoint.com/sites/reports',
      libraryName: 'Reports',
      icon: <FileText className="w-5 h-5" />,
      color: 'purple'
    }
  ];

  const features = [
    {
      title: 'Native SharePoint Integration',
      description: 'Direct connection to SharePoint Online via Microsoft Graph API',
      icon: <ExternalLink className="w-5 h-5 text-blue-600" />
    },
    {
      title: 'Multiple View Options',
      description: 'All Documents, Recent, My Documents, Shared with Everyone, and custom views',
      icon: <Eye className="w-5 h-5 text-green-600" />
    },
    {
      title: 'Advanced Filtering & Sorting',
      description: 'Sort by name, date, size, author. Filter by status, category, and file type',
      icon: <Settings className="w-5 h-5 text-purple-600" />
    },
    {
      title: 'Document Management',
      description: 'Create new Office documents, upload files, download, and manage permissions',
      icon: <FileText className="w-5 h-5 text-orange-600" />
    },
    {
      title: 'Role-Based Access',
      description: 'Different functionality and visibility based on user roles (Partner, Internal, Editor)',
      icon: <Settings className="w-5 h-5 text-red-600" />
    },
    {
      title: 'Office Online Integration',
      description: 'Edit documents directly in the browser with Office Online',
      icon: <Code className="w-5 h-5 text-indigo-600" />
    }
  ];

  const currentLibrary = demoLibraries.find(lib => lib.id === activeDemo);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <div className="flex items-center justify-center mb-4">
          <div className="p-3 rounded-full bg-blue-100">
            <FolderOpen className="w-8 h-8 text-blue-600" />
          </div>
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">SharePoint Document Library</h1>
        <p className="text-lg text-gray-600 mb-6">
          Enterprise document management with native SharePoint integration
        </p>
        <div className="flex items-center justify-center space-x-2 mb-6">
          <Badge className="bg-blue-100 text-blue-800">Microsoft Graph API</Badge>
          <Badge className="bg-green-100 text-green-800">Azure AD B2B</Badge>
          <Badge className="bg-purple-100 text-purple-800">Office Online</Badge>
        </div>
      </div>

      {/* Features Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Info className="w-5 h-5 mr-2 text-blue-600" />
            Key Features
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-3 p-4 rounded-lg border border-gray-100">
                <div className="flex-shrink-0 mt-1">
                  {feature.icon}
                </div>
                <div>
                  <h4 className="font-medium text-gray-800 mb-1">{feature.title}</h4>
                  <p className="text-sm text-gray-600">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Demo Tabs */}
      <Card>
        <CardHeader>
          <CardTitle>Interactive Demo</CardTitle>
          <p className="text-sm text-gray-600">
            Explore different SharePoint document libraries. This demo uses mock data but shows the full functionality.
          </p>
        </CardHeader>
        <CardContent>
          <Tabs value={activeDemo} onValueChange={setActiveDemo}>
            <TabsList className="grid w-full grid-cols-3">
              {demoLibraries.map(library => (
                <TabsTrigger key={library.id} value={library.id} className="flex items-center space-x-2">
                  {library.icon}
                  <span className="hidden sm:inline">{library.name}</span>
                </TabsTrigger>
              ))}
            </TabsList>

            {demoLibraries.map(library => (
              <TabsContent key={library.id} value={library.id} className="mt-6">
                <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className={`p-2 rounded-lg bg-${library.color}-100`}>
                      {library.icon}
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800">{library.name}</h3>
                      <p className="text-sm text-gray-600">{library.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 text-xs text-gray-500">
                    <span>Site: {library.siteUrl}</span>
                    <span>Library: {library.libraryName}</span>
                    <span>User Role: {userRole}</span>
                  </div>
                </div>

                <SharePointDocumentLibrary
                  siteUrl={library.siteUrl}
                  libraryName={library.libraryName}
                  userRole={userRole}
                  onDocumentClick={(document) => {
                    // Mock document click handler
                    console.log('Document clicked:', document);
                    alert(`Opening ${document.name} in ${document.type === 'document' ? 'Word' : document.type === 'spreadsheet' ? 'Excel' : 'PowerPoint'} Online (demo)`);
                  }}
                />
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Integration Info */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">SharePoint Integration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Authentication</h4>
              <p className="text-sm text-gray-600 mb-2">
                Uses Azure AD B2B for secure authentication and role-based access control.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Data Access</h4>
              <p className="text-sm text-gray-600 mb-2">
                Connects via Microsoft Graph API to access SharePoint document libraries across multiple team sites.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Office Integration</h4>
              <p className="text-sm text-gray-600">
                Documents open directly in Office Online for editing, with changes saved back to SharePoint.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Configuration</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h4 className="font-medium mb-2">Site Collections</h4>
              <p className="text-sm text-gray-600 mb-2">
                Configure access to multiple SharePoint sites based on user permissions and group membership.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Custom Views</h4>
              <p className="text-sm text-gray-600 mb-2">
                Create custom views with specific columns, filters, and sorting options for different user groups.
              </p>
            </div>
            <div>
              <h4 className="font-medium mb-2">Metadata Management</h4>
              <p className="text-sm text-gray-600">
                Support for SharePoint metadata columns, content types, and custom properties.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Usage Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>How to Use</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-medium mb-3">For Page Builders</h4>
              <ol className="text-sm text-gray-600 space-y-2">
                <li>1. Add the SharePoint Document Library component to any page</li>
                <li>2. Configure the SharePoint site URL and library name</li>
                <li>3. Set the appropriate user role for access control</li>
                <li>4. Customize the view and filter options as needed</li>
              </ol>
            </div>
            <div>
              <h4 className="font-medium mb-3">For End Users</h4>
              <ol className="text-sm text-gray-600 space-y-2">
                <li>1. Browse documents using the list or tile view</li>
                <li>2. Use the search bar and filters to find specific documents</li>
                <li>3. Create new documents using the "New" button</li>
                <li>4. Upload files by clicking "Upload" or drag-and-drop</li>
                <li>5. Click on documents to view or edit them</li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}