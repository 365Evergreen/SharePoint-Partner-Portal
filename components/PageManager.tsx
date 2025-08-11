import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { PageTemplateGallery } from './PageTemplateGallery';
import { ComponentGallery } from './ComponentGallery';
import { 
  Plus, 
  Edit3, 
  Trash2, 
  Globe, 
  Lock, 
  Calendar, 
  User,
  FileText,
  Eye,
  Settings,
  Layout
} from 'lucide-react';

interface Page {
  id: string;
  title: string;
  slug: string;
  description: string;
  status: 'draft' | 'published' | 'archived';
  visibility: 'public' | 'internal' | 'partners';
  author: string;
  createdAt: string;
  updatedAt: string;
  template: string;
  components: any[];
}

interface PageManagerProps {
  userRole: 'partner' | 'internal' | 'editor';
  onEditPage: (page: Page) => void;
  onViewPage: (page: Page) => void;
}

export function PageManager({ userRole, onEditPage, onViewPage }: PageManagerProps) {
  const [pages, setPages] = useState<Page[]>([
    {
      id: '1',
      title: 'Partner Portal Home',
      slug: 'home',
      description: 'Main landing page for the Partner Portal',
      status: 'published',
      visibility: 'public',
      author: 'System Admin',
      createdAt: '2025-08-01',
      updatedAt: '2025-08-10',
      template: 'landing',
      components: []
    },
    {
      id: '2', 
      title: 'Getting Started Guide',
      slug: 'getting-started',
      description: 'Comprehensive guide for new partners',
      status: 'published',
      visibility: 'partners',
      author: 'Content Team',
      createdAt: '2025-08-05',
      updatedAt: '2025-08-09',
      template: 'article',
      components: []
    },
    {
      id: '3',
      title: 'Contract Templates Library',
      slug: 'contract-templates',
      description: 'Collection of contract templates and resources',
      status: 'draft',
      visibility: 'partners',
      author: 'Legal Team',
      createdAt: '2025-08-08',
      updatedAt: '2025-08-10',
      template: 'resource-library',
      components: []
    }
  ]);

  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [showTemplateGallery, setShowTemplateGallery] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<any>(null);
  const [newPage, setNewPage] = useState({
    title: '',
    slug: '',
    description: '',
    visibility: 'public',
    template: 'article'
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'published': return 'bg-green-100 text-green-800 border-green-200';
      case 'draft': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'archived': return 'bg-gray-100 text-gray-800 border-gray-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const getVisibilityIcon = (visibility: string) => {
    switch (visibility) {
      case 'public': return <Globe className="w-4 h-4" />;
      case 'internal': return <User className="w-4 h-4" />;
      case 'partners': return <Lock className="w-4 h-4" />;
      default: return <Globe className="w-4 h-4" />;
    }
  };

  const handleTemplateSelect = (template: any) => {
    setSelectedTemplate(template);
    setNewPage({
      ...newPage,
      template: template.id,
      title: template.name,
      description: template.description
    });
    setShowTemplateGallery(false);
  };

  const createPage = () => {
    const page: Page = {
      id: Date.now().toString(),
      title: newPage.title,
      slug: newPage.slug || newPage.title.toLowerCase().replace(/\s+/g, '-'),
      description: newPage.description,
      status: 'draft',
      visibility: newPage.visibility as 'public' | 'internal' | 'partners',
      author: 'Current User',
      createdAt: new Date().toISOString().split('T')[0],
      updatedAt: new Date().toISOString().split('T')[0],
      template: newPage.template,
      components: selectedTemplate ? selectedTemplate.components.map((comp: string, index: number) => ({
        id: `${comp}-${index}`,
        type: comp,
        name: comp.replace('-', ' ').replace(/\b\w/g, (l: string) => l.toUpperCase()),
        props: {},
        position: index
      })) : []
    };

    setPages([...pages, page]);
    setNewPage({ title: '', slug: '', description: '', visibility: 'public', template: 'article' });
    setSelectedTemplate(null);
    setIsCreateDialogOpen(false);
    
    // Automatically open the editor for the new page
    onEditPage(page);
  };

  const deletePage = (id: string) => {
    setPages(pages.filter(page => page.id !== id));
  };

  if (userRole !== 'editor') {
    return (
      <div className="text-center py-12">
        <Lock className="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <h2 className="text-xl font-semibold text-gray-800 mb-2">Access Restricted</h2>
        <p className="text-gray-600">You need editor permissions to manage pages.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">Page Manager</h1>
          <p className="text-gray-600">Create and manage site pages</p>
        </div>

        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="text-white" style={{ backgroundColor: '#4a7c59' }}>
              <Plus className="w-4 h-4 mr-2" />
              Create Page
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle style={{ color: '#4a7c59' }}>Create New Page</DialogTitle>
              <DialogDescription>
                Create a new page for your Partner Portal with customizable templates and components
              </DialogDescription>
            </DialogHeader>
            
            {!showTemplateGallery ? (
              <div className="space-y-6">
                {/* Template Selection */}
                <div className="p-4 border rounded-lg bg-green-50 border-green-200">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-medium text-gray-800">Choose a Template</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowTemplateGallery(true)}
                      className="border-green-300 text-green-700 hover:bg-green-100"
                    >
                      Browse Templates
                    </Button>
                  </div>
                  {selectedTemplate ? (
                    <div className="flex items-center space-x-3 p-3 bg-white rounded border">
                      <div className="p-2 rounded" style={{ backgroundColor: '#f1f8e9', color: '#4a7c59' }}>
                        {selectedTemplate.icon}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-800">{selectedTemplate.name}</p>
                        <p className="text-sm text-gray-600">{selectedTemplate.description}</p>
                      </div>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setSelectedTemplate(null)}
                        className="text-gray-500 hover:text-gray-700"
                      >
                        Change
                      </Button>
                    </div>
                  ) : (
                    <p className="text-sm text-gray-600">Select a template to get started with pre-built components</p>
                  )}
                </div>

                {/* Page Details */}
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="title">Page Title</Label>
                    <Input
                      id="title"
                      value={newPage.title}
                      onChange={(e) => setNewPage({ ...newPage, title: e.target.value })}
                      placeholder="Enter page title"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="slug">URL Slug</Label>
                    <Input
                      id="slug"
                      value={newPage.slug}
                      onChange={(e) => setNewPage({ ...newPage, slug: e.target.value })}
                      placeholder="page-url-slug"
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">Description</Label>
                    <Textarea
                      id="description"
                      value={newPage.description}
                      onChange={(e) => setNewPage({ ...newPage, description: e.target.value })}
                      placeholder="Brief description of the page"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="visibility">Visibility</Label>
                      <Select value={newPage.visibility} onValueChange={(value) => setNewPage({ ...newPage, visibility: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="public">Public</SelectItem>
                          <SelectItem value="internal">Internal Only</SelectItem>
                          <SelectItem value="partners">Partners Only</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="template">Template Type</Label>
                      <Select value={newPage.template} onValueChange={(value) => setNewPage({ ...newPage, template: value })}>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="article">Article</SelectItem>
                          <SelectItem value="landing">Landing Page</SelectItem>
                          <SelectItem value="resource-library">Resource Library</SelectItem>
                          <SelectItem value="dashboard">Dashboard</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end space-x-2 pt-4">
                  <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button 
                    onClick={createPage}
                    disabled={!newPage.title}
                    style={{ backgroundColor: '#4a7c59', color: 'white' }}
                  >
                    Create & Edit Page
                  </Button>
                </div>
              </div>
            ) : (
              <div>
                <div className="mb-4">
                  <Button
                    variant="outline"
                    onClick={() => setShowTemplateGallery(false)}
                    className="mb-4"
                  >
                    ← Back to Page Details
                  </Button>
                </div>
                <PageTemplateGallery onSelectTemplate={handleTemplateSelect} />
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Pages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {pages.map((page) => (
          <Card key={page.id} className="hover:shadow-lg transition-shadow border-green-200">
            <CardHeader className="pb-4">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <CardTitle className="text-lg mb-2" style={{ color: '#4a7c59' }}>
                    {page.title}
                  </CardTitle>
                  <p className="text-sm text-gray-600 mb-3">{page.description}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Badge className={`text-xs ${getStatusColor(page.status)}`}>
                  {page.status}
                </Badge>
                <div className="flex items-center space-x-1 text-gray-500">
                  {getVisibilityIcon(page.visibility)}
                  <span className="text-xs">{page.visibility}</span>
                </div>
              </div>
            </CardHeader>

            <CardContent className="pt-0">
              <div className="space-y-3">
                <div className="text-xs text-gray-500 space-y-1">
                  <div className="flex items-center space-x-2">
                    <User className="w-3 h-3" />
                    <span>By {page.author}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Calendar className="w-3 h-3" />
                    <span>Updated {page.updatedAt}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <FileText className="w-3 h-3" />
                    <span>{page.template} template</span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => onViewPage(page)}
                    className="flex-1 border-green-200 hover:bg-green-50"
                  >
                    <Eye className="w-3 h-3 mr-1" />
                    View
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => onEditPage(page)}
                    className="flex-1 text-white"
                    style={{ backgroundColor: '#4a7c59' }}
                  >
                    <Edit3 className="w-3 h-3 mr-1" />
                    Edit
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deletePage(page.id)}
                    className="border-red-200 text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {pages.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h2 className="text-xl font-semibold text-gray-800 mb-2">No Pages Created</h2>
          <p className="text-gray-600 mb-4">Create your first page to get started.</p>
          <Button onClick={() => setIsCreateDialogOpen(true)} style={{ backgroundColor: '#4a7c59', color: 'white' }}>
            <Plus className="w-4 h-4 mr-2" />
            Create First Page
          </Button>
        </div>
      )}

      {/* Component Gallery Section */}
      <div className="border-t pt-8 mt-8">
        <div className="mb-6">
          <div className="flex items-center space-x-3 mb-2">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#f1f8e9', color: '#4a7c59' }}>
              <Layout className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-gray-800">Component Gallery</h2>
              <p className="text-gray-600">Browse and preview available components for your pages</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <ComponentGallery 
            onAddComponent={(component) => {
              // Create a new page with this component
              const page: Page = {
                id: Date.now().toString(),
                title: `New ${component.name} Page`,
                slug: `new-${component.name.toLowerCase().replace(/\s+/g, '-')}-page`,
                description: `A page featuring the ${component.name} component`,
                status: 'draft',
                visibility: 'public',
                author: 'Current User',
                createdAt: new Date().toISOString().split('T')[0],
                updatedAt: new Date().toISOString().split('T')[0],
                template: 'article',
                components: [{
                  id: `${component.id}-${Date.now()}`,
                  type: component.id,
                  name: component.name,
                  props: { ...component.props },
                  position: 0
                }]
              };

              setPages([...pages, page]);
              onEditPage(page);
            }} 
          />
        </div>
      </div>
    </div>
  );
}