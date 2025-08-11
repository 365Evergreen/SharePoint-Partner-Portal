import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
import { ComponentGallery } from './ComponentGallery';
import { NavigationEditor } from './NavigationEditor';
import { SharePointDocumentLibrary } from './SharePointDocumentLibrary';
import { BlogArchive } from './BlogArchive';
import { ArticlePage } from './ArticlePage';
import { 
  Save, 
  Eye, 
  Settings, 
  Layout, 
  Smartphone, 
  Monitor, 
  Tablet,
  Plus,
  Trash2,
  Edit3,
  Move,
  ChevronUp,
  ChevronDown,
  Palette,
  ArrowLeft
} from 'lucide-react';

interface PageComponent {
  id: string;
  type: string;
  name: string;
  props: any;
  position: number;
}

interface Page {
  id: string;
  title: string;
  slug: string;
  description: string;
  status: 'draft' | 'published' | 'archived';
  visibility: 'public' | 'internal' | 'partners';
  template: string;
  components: PageComponent[];
}

interface PageEditorProps {
  page: Page | null;
  onSave: (page: Page) => void;
  onBack: () => void;
}

export function PageEditor({ page, onSave, onBack }: PageEditorProps) {
  const [currentPage, setCurrentPage] = useState<Page>(page || {
    id: Date.now().toString(),
    title: 'New Page',
    slug: 'new-page',
    description: '',
    status: 'draft',
    visibility: 'public',
    template: 'article',
    components: []
  });

  const [selectedComponent, setSelectedComponent] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [isPreviewMode, setIsPreviewMode] = useState(false);

  const addComponent = (componentTemplate: any) => {
    const newComponent: PageComponent = {
      id: Date.now().toString(),
      type: componentTemplate.id,
      name: componentTemplate.name,
      props: { ...componentTemplate.props },
      position: currentPage.components.length
    };

    setCurrentPage({
      ...currentPage,
      components: [...currentPage.components, newComponent]
    });
  };

  const updateComponent = (componentId: string, newProps: any) => {
    setCurrentPage({
      ...currentPage,
      components: currentPage.components.map(comp =>
        comp.id === componentId ? { ...comp, props: newProps } : comp
      )
    });
  };

  const deleteComponent = (componentId: string) => {
    setCurrentPage({
      ...currentPage,
      components: currentPage.components.filter(comp => comp.id !== componentId)
    });
    setSelectedComponent(null);
  };

  const moveComponent = (componentId: string, direction: 'up' | 'down') => {
    const components = [...currentPage.components];
    const index = components.findIndex(comp => comp.id === componentId);
    
    if (direction === 'up' && index > 0) {
      [components[index], components[index - 1]] = [components[index - 1], components[index]];
    } else if (direction === 'down' && index < components.length - 1) {
      [components[index], components[index + 1]] = [components[index + 1], components[index]];
    }
    
    // Update positions
    components.forEach((comp, idx) => {
      comp.position = idx;
    });

    setCurrentPage({ ...currentPage, components });
  };

  const getViewportClasses = () => {
    switch (viewMode) {
      case 'mobile': return 'max-w-sm mx-auto';
      case 'tablet': return 'max-w-2xl mx-auto';
      default: return 'w-full';
    }
  };

  const renderComponent = (component: PageComponent) => {
    const isSelected = selectedComponent === component.id;
    
    return (
      <div
        key={component.id}
        className={`relative group border-2 transition-colors ${
          isSelected ? 'border-green-500 bg-green-50' : 'border-transparent hover:border-green-300'
        }`}
        onClick={() => setSelectedComponent(component.id)}
      >
        {!isPreviewMode && (
          <div className={`absolute top-2 right-2 z-10 flex space-x-1 opacity-0 group-hover:opacity-100 transition-opacity ${
            isSelected ? 'opacity-100' : ''
          }`}>
            <Button
              size="sm"
              variant="outline"
              className="h-8 w-8 p-0 bg-white border-green-300"
              onClick={(e) => {
                e.stopPropagation();
                moveComponent(component.id, 'up');
              }}
            >
              <ChevronUp className="w-3 h-3" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-8 w-8 p-0 bg-white border-green-300"
              onClick={(e) => {
                e.stopPropagation();
                moveComponent(component.id, 'down');
              }}
            >
              <ChevronDown className="w-3 h-3" />
            </Button>
            <Button
              size="sm"
              variant="outline"
              className="h-8 w-8 p-0 bg-white border-red-300 text-red-600"
              onClick={(e) => {
                e.stopPropagation();
                deleteComponent(component.id);
              }}
            >
              <Trash2 className="w-3 h-3" />
            </Button>
          </div>
        )}

        <ComponentRenderer component={component} onUpdate={updateComponent} />
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Editor Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Button variant="ghost" onClick={onBack}>
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
            </Button>
            <div>
              <h1 className="text-lg font-semibold text-gray-800">{currentPage.title}</h1>
              <div className="flex items-center space-x-2">
                <Badge variant={currentPage.status === 'published' ? 'default' : 'secondary'}>
                  {currentPage.status}
                </Badge>
                <span className="text-sm text-gray-500">/{currentPage.slug}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Viewport Controls */}
            <div className="flex border rounded-lg overflow-hidden">
              <Button
                size="sm"
                variant={viewMode === 'desktop' ? 'default' : 'ghost'}
                onClick={() => setViewMode('desktop')}
                className="rounded-none"
              >
                <Monitor className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'tablet' ? 'default' : 'ghost'}
                onClick={() => setViewMode('tablet')}
                className="rounded-none"
              >
                <Tablet className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant={viewMode === 'mobile' ? 'default' : 'ghost'}
                onClick={() => setViewMode('mobile')}
                className="rounded-none"
              >
                <Smartphone className="w-4 h-4" />
              </Button>
            </div>

            <Button
              variant={isPreviewMode ? 'default' : 'outline'}
              onClick={() => setIsPreviewMode(!isPreviewMode)}
            >
              <Eye className="w-4 h-4 mr-2" />
              {isPreviewMode ? 'Edit' : 'Preview'}
            </Button>

            <Button
              onClick={() => onSave(currentPage)}
              style={{ backgroundColor: '#4a7c59', color: 'white' }}
            >
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Left Sidebar - Component Gallery */}
        {!isPreviewMode && (
          <div className="w-80 bg-white border-r border-gray-200 h-screen overflow-y-auto">
            <div className="p-4">
              <Tabs defaultValue="components">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="components">Components</TabsTrigger>
                  <TabsTrigger value="settings">Settings</TabsTrigger>
                </TabsList>
                
                <TabsContent value="components" className="mt-4">
                  <ComponentGallery onAddComponent={addComponent} />
                </TabsContent>
                
                <TabsContent value="settings" className="mt-4 space-y-4">
                  <div>
                    <Label htmlFor="page-title">Page Title</Label>
                    <Input
                      id="page-title"
                      value={currentPage.title}
                      onChange={(e) => setCurrentPage({ ...currentPage, title: e.target.value })}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="page-slug">URL Slug</Label>
                    <Input
                      id="page-slug"
                      value={currentPage.slug}
                      onChange={(e) => setCurrentPage({ ...currentPage, slug: e.target.value })}
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="page-description">Description</Label>
                    <Textarea
                      id="page-description"
                      value={currentPage.description}
                      onChange={(e) => setCurrentPage({ ...currentPage, description: e.target.value })}
                    />
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        )}

        {/* Main Editor Area */}
        <div className="flex-1 overflow-auto">
          <div className={`p-4 ${getViewportClasses()}`}>
            <div className="bg-white min-h-screen rounded-lg shadow-sm border">
              {currentPage.components.length === 0 ? (
                <div className="flex items-center justify-center h-64">
                  <div className="text-center">
                    <Layout className="w-16 h-16 mx-auto mb-4 text-gray-400" />
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">Start Building Your Page</h3>
                    <p className="text-gray-600 mb-4">Add components from the sidebar to get started.</p>
                    {!isPreviewMode && (
                      <Sheet>
                        <SheetTrigger asChild>
                          <Button style={{ backgroundColor: '#4a7c59', color: 'white' }}>
                            <Plus className="w-4 h-4 mr-2" />
                            Add First Component
                          </Button>
                        </SheetTrigger>
                        <SheetContent side="left" className="!w-[800px] !max-w-[90vw] min-w-[800px]">
                          <SheetHeader>
                            <SheetTitle>Component Gallery</SheetTitle>
                            <SheetDescription>
                              Choose from our collection of components to build your page
                            </SheetDescription>
                          </SheetHeader>
                          <div className="mt-4">
                            <ComponentGallery onAddComponent={addComponent} />
                          </div>
                        </SheetContent>
                      </Sheet>
                    )}
                  </div>
                </div>
              ) : (
                <div className="space-y-1">
                  {currentPage.components
                    .sort((a, b) => a.position - b.position)
                    .map(renderComponent)}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Sidebar - Component Properties */}
        {!isPreviewMode && selectedComponent && (
          <div className="w-80 bg-white border-l border-gray-200 h-screen overflow-y-auto">
            <ComponentPropertiesPanel
              component={currentPage.components.find(c => c.id === selectedComponent)!}
              onUpdate={(props) => updateComponent(selectedComponent, props)}
            />
          </div>
        )}
      </div>
    </div>
  );
}

// Component Renderer for displaying components in the editor
function ComponentRenderer({ component, onUpdate }: { component: PageComponent; onUpdate: (componentId: string, newProps: any) => void }) {
  const { type, props } = component;

  switch (type) {
    case 'hero-section':
      return (
        <div className="relative bg-gradient-to-r from-green-700 to-green-600 text-white p-12 text-center">
          <h1 className="text-4xl font-bold mb-4">{props.title || 'Welcome'}</h1>
          <p className="text-xl mb-6">{props.subtitle || 'Get started today'}</p>
          <Button className="bg-white text-green-700 hover:bg-gray-100">
            {props.ctaText || 'Learn More'}
          </Button>
        </div>
      );

    case 'text-block':
      return (
        <div className="p-6" dangerouslySetInnerHTML={{ __html: props.content || '<p>Add your content here...</p>' }} />
      );

    case 'stats-cards':
      return (
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {(props.stats || [{ label: 'Sample Stat', value: '123', change: '+5%' }]).map((stat: any, index: number) => (
              <Card key={index} className="text-center">
                <CardContent className="p-4">
                  <div className="text-2xl font-bold text-green-600">{stat.value}</div>
                  <p className="text-gray-600">{stat.label}</p>
                  {stat.change && (
                    <p className="text-sm text-green-500">{stat.change}</p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      );

    case 'contact-form':
      return (
        <div className="p-6 max-w-md mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>Contact Us</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Your Name" />
              <Input placeholder="Your Email" type="email" />
              <Textarea placeholder="Your Message" rows={4} />
              <Button className="w-full" style={{ backgroundColor: '#4a7c59', color: 'white' }}>
                {props.submitText || 'Send Message'}
              </Button>
            </CardContent>
          </Card>
        </div>
      );

    case 'navigation-editor':
      return (
        <div className="p-6">
          <NavigationEditor
            navigationItems={props.navigationItems}
            onSave={(items) => {
              // Save navigation items to global state or localStorage
              localStorage.setItem('customNavigation', JSON.stringify(items));
              // Update the component props
              onUpdate(component.id, { navigationItems: items });
            }}
          />
        </div>
      );

    case 'sharepoint-document-library':
      return (
        <div className="p-6">
          <SharePointDocumentLibrary
            siteUrl={props.siteUrl || 'https://365evergreen.sharepoint.com/sites/partnerportal'}
            libraryName={props.libraryName || 'Documents'}
            userRole={props.userRole || 'internal'}
            onDocumentClick={(document) => {
              // Handle document click - could open in Office Online or download
              if (document.webUrl) {
                window.open(document.webUrl, '_blank');
              }
            }}
          />
        </div>
      );

    case 'blog-archive':
      return (
        <div className="p-6">
          <BlogArchive
            layout={props.layout || 'grid'}
            showFilters={props.showFilters !== false}
            postsPerPage={props.postsPerPage || 9}
            categoryFilter={props.categoryFilter}
            tagFilter={props.tagFilter}
            onPostClick={(post) => {
              // Handle post click - could navigate to article page
              console.log('Post clicked:', post);
            }}
          />
        </div>
      );

    case 'article-page':
      return (
        <div className="p-6">
          <ArticlePage
            postId={props.postId}
            postSlug={props.postSlug}
            showSidebar={props.showSidebar !== false}
            showRelatedPosts={props.showRelatedPosts !== false}
            showComments={props.showComments === true}
            onBack={() => {
              console.log('Back to archive');
            }}
          />
        </div>
      );

    default:
      return (
        <div className="p-6 border-2 border-dashed border-gray-300 text-center">
          <p className="text-gray-500">Component: {component.name}</p>
          <p className="text-sm text-gray-400">Type: {type}</p>
        </div>
      );
  }
}

// Component Properties Panel for editing component props
function ComponentPropertiesPanel({ component, onUpdate }: { component: PageComponent; onUpdate: (props: any) => void }) {
  const [props, setProps] = useState(component.props);

  const updateProp = (key: string, value: any) => {
    const newProps = { ...props, [key]: value };
    setProps(newProps);
    onUpdate(newProps);
  };

  return (
    <div className="p-4">
      <h3 className="text-lg font-semibold mb-4" style={{ color: '#4a7c59' }}>
        {component.name} Properties
      </h3>

      <div className="space-y-4">
        {component.type === 'hero-section' && (
          <>
            <div>
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                value={props.title || ''}
                onChange={(e) => updateProp('title', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="subtitle">Subtitle</Label>
              <Input
                id="subtitle"
                value={props.subtitle || ''}
                onChange={(e) => updateProp('subtitle', e.target.value)}
              />
            </div>
            <div>
              <Label htmlFor="ctaText">Button Text</Label>
              <Input
                id="ctaText"
                value={props.ctaText || ''}
                onChange={(e) => updateProp('ctaText', e.target.value)}
              />
            </div>
          </>
        )}

        {component.type === 'text-block' && (
          <div>
            <Label htmlFor="content">Content</Label>
            <Textarea
              id="content"
              value={props.content || ''}
              onChange={(e) => updateProp('content', e.target.value)}
              rows={8}
            />
          </div>
        )}

        {component.type === 'contact-form' && (
          <div>
            <Label htmlFor="submitText">Submit Button Text</Label>
            <Input
              id="submitText"
              value={props.submitText || ''}
              onChange={(e) => updateProp('submitText', e.target.value)}
            />
          </div>
        )}

        {component.type === 'navigation-editor' && (
          <div className="space-y-4">
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-medium text-green-800 mb-2">Navigation Editor</h4>
              <p className="text-sm text-green-700">
                This component allows you to configure the global navigation menu. 
                Changes made here will affect the header navigation throughout the site.
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-800 mb-2">How it works</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Add, edit, or remove navigation items</li>
                <li>• Set visibility based on user roles</li>
                <li>• Choose from available icons</li>
                <li>• Reorder items with up/down arrows</li>
                <li>• Changes are saved automatically</li>
              </ul>
            </div>
          </div>
        )}

        {component.type === 'sharepoint-document-library' && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="siteUrl">SharePoint Site URL</Label>
              <Input
                id="siteUrl"
                value={props.siteUrl || ''}
                onChange={(e) => updateProp('siteUrl', e.target.value)}
                placeholder="https://365evergreen.sharepoint.com/sites/partnerportal"
              />
            </div>
            <div>
              <Label htmlFor="libraryName">Document Library Name</Label>
              <Input
                id="libraryName"
                value={props.libraryName || ''}
                onChange={(e) => updateProp('libraryName', e.target.value)}
                placeholder="Documents"
              />
            </div>
            <div>
              <Label htmlFor="userRole">User Role</Label>
              <select
                id="userRole"
                value={props.userRole || 'internal'}
                onChange={(e) => updateProp('userRole', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="partner">Partner</option>
                <option value="internal">Internal</option>
                <option value="editor">Editor</option>
              </select>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
              <h4 className="font-medium text-blue-800 mb-2">SharePoint Integration</h4>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• View and manage SharePoint documents</li>
                <li>• Sort and filter documents by various criteria</li>
                <li>• Create and upload new documents</li>
                <li>• Multiple view options (All Documents, Recent, etc.)</li>
                <li>• Role-based access control</li>
              </ul>
            </div>
          </div>
        )}

        {component.type === 'blog-archive' && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="layout">Layout Style</Label>
              <select
                id="layout"
                value={props.layout || 'grid'}
                onChange={(e) => updateProp('layout', e.target.value)}
                className="w-full p-2 border border-gray-300 rounded-md"
              >
                <option value="grid">Grid Layout</option>
                <option value="list">List Layout</option>
              </select>
            </div>
            <div>
              <Label htmlFor="postsPerPage">Posts Per Page</Label>
              <Input
                id="postsPerPage"
                type="number"
                value={props.postsPerPage || 9}
                onChange={(e) => updateProp('postsPerPage', parseInt(e.target.value) || 9)}
                min="1"
                max="50"
              />
            </div>
            <div>
              <Label htmlFor="categoryFilter">Category Filter (Optional)</Label>
              <Input
                id="categoryFilter"
                value={props.categoryFilter || ''}
                onChange={(e) => updateProp('categoryFilter', e.target.value)}
                placeholder="Filter by category ID"
              />
            </div>
            <div>
              <Label htmlFor="tagFilter">Tag Filter (Optional)</Label>
              <Input
                id="tagFilter"
                value={props.tagFilter || ''}
                onChange={(e) => updateProp('tagFilter', e.target.value)}
                placeholder="Filter by tag ID"
              />
            </div>
            <div className="flex items-center space-x-2">
              <input
                type="checkbox"
                id="showFilters"
                checked={props.showFilters !== false}
                onChange={(e) => updateProp('showFilters', e.target.checked)}
              />
              <Label htmlFor="showFilters">Show Filters & Search</Label>
            </div>
            <div className="p-4 bg-green-50 rounded-lg border border-green-200">
              <h4 className="font-medium text-green-800 mb-2">WordPress Blog Integration</h4>
              <ul className="text-sm text-green-700 space-y-1">
                <li>• Connects to https://partnerportal.pauljmurphy.com/</li>
                <li>• Fetches posts via WordPress REST API</li>
                <li>• Search, category and tag filtering</li>
                <li>• Grid and list view options</li>
                <li>• Responsive pagination</li>
              </ul>
            </div>
          </div>
        )}

        {component.type === 'article-page' && (
          <div className="space-y-4">
            <div>
              <Label htmlFor="postId">Post ID (Optional)</Label>
              <Input
                id="postId"
                type="number"
                value={props.postId || ''}
                onChange={(e) => updateProp('postId', e.target.value ? parseInt(e.target.value) : undefined)}
                placeholder="WordPress post ID"
              />
            </div>
            <div>
              <Label htmlFor="postSlug">Post Slug (Optional)</Label>
              <Input
                id="postSlug"
                value={props.postSlug || ''}
                onChange={(e) => updateProp('postSlug', e.target.value)}
                placeholder="post-slug"
              />
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="showSidebar"
                  checked={props.showSidebar !== false}
                  onChange={(e) => updateProp('showSidebar', e.target.checked)}
                />
                <Label htmlFor="showSidebar">Show Sidebar</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="showRelatedPosts"
                  checked={props.showRelatedPosts !== false}
                  onChange={(e) => updateProp('showRelatedPosts', e.target.checked)}
                />
                <Label htmlFor="showRelatedPosts">Show Related Posts</Label>
              </div>
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id="showComments"
                  checked={props.showComments === true}
                  onChange={(e) => updateProp('showComments', e.target.checked)}
                />
                <Label htmlFor="showComments">Show Comments Section</Label>
              </div>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg border border-purple-200">
              <h4 className="font-medium text-purple-800 mb-2">Article Page Features</h4>
              <ul className="text-sm text-purple-700 space-y-1">
                <li>• Full article content with rich formatting</li>
                <li>• Author information and bio</li>
                <li>• Reading time estimation</li>
                <li>• Social sharing and print options</li>
                <li>• Related posts and category widgets</li>
                <li>• Responsive sidebar layout</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}