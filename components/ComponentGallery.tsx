import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Layout,
  Type,
  Image,
  BarChart3,
  Users,
  MessageSquare,
  FileText,
  Calendar,
  Clock,
  TrendingUp,
  AlertCircle,
  CheckCircle,
  Star,
  Search,
  Filter,
  Grid3X3,
  List,
  Plus,
  Navigation,
  Menu,
  FolderOpen,
  BookOpen,
  Newspaper
} from 'lucide-react';

interface ComponentTemplate {
  id: string;
  name: string;
  description: string;
  category: 'content' | 'data' | 'navigation' | 'forms' | 'media' | 'interactive';
  icon: React.ReactNode;
  preview: string;
  props: any;
  popular: boolean;
}

interface ComponentGalleryProps {
  onAddComponent: (component: ComponentTemplate) => void;
}

export function ComponentGallery({ onAddComponent }: ComponentGalleryProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const componentTemplates: ComponentTemplate[] = [
    // Content Components
    {
      id: 'hero-section',
      name: 'Hero Section',
      description: 'Large banner with title, description, and call-to-action buttons',
      category: 'content',
      icon: <Layout className="w-5 h-5" />,
      preview: 'Full-width hero with background image and prominent messaging',
      props: { title: 'Welcome', subtitle: 'Get started today', backgroundImage: '', ctaText: 'Learn More' },
      popular: true
    },
    {
      id: 'text-block',
      name: 'Text Block',
      description: 'Rich text content with formatting options',
      category: 'content',
      icon: <Type className="w-5 h-5" />,
      preview: 'Formatted text content with headings and paragraphs',
      props: { content: '<h2>Heading</h2><p>Your content here...</p>' },
      popular: true
    },
    {
      id: 'feature-grid',
      name: 'Feature Grid',
      description: 'Grid layout showcasing features or services',
      category: 'content',
      icon: <Grid3X3 className="w-5 h-5" />,
      preview: 'Grid of feature cards with icons and descriptions',
      props: { features: [{ title: 'Feature 1', description: 'Description', icon: 'star' }] },
      popular: true
    },
    {
      id: 'announcement-bar',
      name: 'Announcement Bar',
      description: 'Important announcements and alerts',
      category: 'content',
      icon: <AlertCircle className="w-5 h-5" />,
      preview: 'Colored bar for important messages and updates',
      props: { message: 'Important announcement', type: 'info', dismissible: true },
      popular: false
    },
    {
      id: 'blog-archive',
      name: 'Blog Archive',
      description: 'WordPress blog post archive with filtering and pagination',
      category: 'content',
      icon: <Newspaper className="w-5 h-5" />,
      preview: 'Archive page with post listings, search, category/tag filters, and pagination',
      props: { layout: 'grid', showFilters: true, postsPerPage: 9 },
      popular: true
    },
    {
      id: 'article-page',
      name: 'Article Page',
      description: 'Full article page layout with sidebar',
      category: 'content',
      icon: <BookOpen className="w-5 h-5" />,
      preview: 'Complete article layout with content, author info, sidebar widgets, and related posts',
      props: { showSidebar: true, showRelatedPosts: true, showComments: false },
      popular: true
    },

    // Data Components
    {
      id: 'sharepoint-document-library',
      name: 'SharePoint Document Library',
      description: 'Full-featured document library with SharePoint integration',
      category: 'data',
      icon: <FolderOpen className="w-5 h-5" />,
      preview: 'Document library with sorting, filtering, views, and SharePoint sync',
      props: { siteUrl: 'https://365evergreen.sharepoint.com/sites/partnerportal', libraryName: 'Documents', userRole: 'internal' },
      popular: true
    },
    {
      id: 'stats-cards',
      name: 'Statistics Cards',
      description: 'Display key metrics and numbers',
      category: 'data',
      icon: <BarChart3 className="w-5 h-5" />,
      preview: 'Cards showing important statistics and KPIs',
      props: { stats: [{ label: 'Total Users', value: '1,234', change: '+12%' }] },
      popular: true
    },
    {
      id: 'performance-chart',
      name: 'Performance Chart',
      description: 'Interactive charts for data visualization',
      category: 'data',
      icon: <TrendingUp className="w-5 h-5" />,
      preview: 'Line or bar chart with performance data',
      props: { chartType: 'line', data: [], title: 'Performance Over Time' },
      popular: true
    },
    {
      id: 'data-table',
      name: 'Data Table',
      description: 'Sortable and filterable data table',
      category: 'data',
      icon: <List className="w-5 h-5" />,
      preview: 'Table with sorting, filtering, and pagination',
      props: { columns: [], data: [], searchable: true, sortable: true },
      popular: false
    },

    // Navigation Components
    {
      id: 'navigation-editor',
      name: 'Navigation Editor',
      description: 'Configure and customize the global navigation menu',
      category: 'navigation',
      icon: <Menu className="w-5 h-5" />,
      preview: 'Edit navigation items, icons, visibility, and user role permissions',
      props: { navigationItems: [] },
      popular: true
    },
    {
      id: 'breadcrumb',
      name: 'Breadcrumb',
      description: 'Navigation breadcrumb trail',
      category: 'navigation',
      icon: <Clock className="w-5 h-5" />,
      preview: 'Home > Category > Current Page navigation',
      props: { items: [{ label: 'Home', href: '/' }] },
      popular: false
    },
    {
      id: 'page-navigation',
      name: 'Page Navigation',
      description: 'Previous/Next page navigation',
      category: 'navigation',
      icon: <Calendar className="w-5 h-5" />,
      preview: 'Navigate between related pages',
      props: { previousPage: '', nextPage: '', showLabels: true },
      popular: false
    },

    // Forms Components
    {
      id: 'contact-form',
      name: 'Contact Form',
      description: 'Simple contact form with validation',
      category: 'forms',
      icon: <MessageSquare className="w-5 h-5" />,
      preview: 'Contact form with name, email, and message fields',
      props: { fields: ['name', 'email', 'message'], submitText: 'Send Message' },
      popular: true
    },
    {
      id: 'document-upload',
      name: 'Document Upload',
      description: 'File upload component with progress',
      category: 'forms',
      icon: <FileText className="w-5 h-5" />,
      preview: 'Drag and drop file upload area',
      props: { allowedTypes: ['.pdf', '.doc', '.docx'], maxSize: '10MB' },
      popular: true
    },
    {
      id: 'search-filter',
      name: 'Search & Filter',
      description: 'Search bar with filtering options',
      category: 'forms',
      icon: <Search className="w-5 h-5" />,
      preview: 'Search input with category filters',
      props: { placeholder: 'Search...', filters: [] },
      popular: false
    },

    // Media Components
    {
      id: 'image-gallery',
      name: 'Image Gallery',
      description: 'Responsive image gallery with lightbox',
      category: 'media',
      icon: <Image className="w-5 h-5" />,
      preview: 'Grid of images with popup viewer',
      props: { images: [], columns: 3, lightbox: true },
      popular: false
    },
    {
      id: 'video-embed',
      name: 'Video Embed',
      description: 'Embedded video player',
      category: 'media',
      icon: <Image className="w-5 h-5" />,
      preview: 'Responsive video player with controls',
      props: { url: '', autoplay: false, controls: true },
      popular: false
    },

    // Interactive Components
    {
      id: 'accordion',
      name: 'Accordion',
      description: 'Collapsible content sections',
      category: 'interactive',
      icon: <List className="w-5 h-5" />,
      preview: 'Expandable content sections for FAQs',
      props: { items: [{ title: 'Question 1', content: 'Answer 1' }] },
      popular: true
    },
    {
      id: 'tabs',
      name: 'Tabs',
      description: 'Tabbed content interface',
      category: 'interactive',
      icon: <Layout className="w-5 h-5" />,
      preview: 'Horizontal tabs with content panels',
      props: { tabs: [{ label: 'Tab 1', content: 'Content 1' }] },
      popular: true
    },
    {
      id: 'testimonials',
      name: 'Testimonials',
      description: 'Customer testimonials carousel',
      category: 'interactive',
      icon: <Star className="w-5 h-5" />,
      preview: 'Rotating testimonials with ratings',
      props: { testimonials: [{ name: 'John Doe', quote: 'Great service!', rating: 5 }] },
      popular: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All Components', count: componentTemplates.length },
    { id: 'content', name: 'Content', count: componentTemplates.filter(c => c.category === 'content').length },
    { id: 'data', name: 'Data & Charts', count: componentTemplates.filter(c => c.category === 'data').length },
    { id: 'forms', name: 'Forms', count: componentTemplates.filter(c => c.category === 'forms').length },
    { id: 'navigation', name: 'Navigation', count: componentTemplates.filter(c => c.category === 'navigation').length },
    { id: 'media', name: 'Media', count: componentTemplates.filter(c => c.category === 'media').length },
    { id: 'interactive', name: 'Interactive', count: componentTemplates.filter(c => c.category === 'interactive').length }
  ];

  const filteredComponents = componentTemplates.filter(component => {
    const matchesSearch = component.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         component.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || component.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const popularComponents = componentTemplates.filter(c => c.popular);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-gray-800">Component Gallery</h2>
          <p className="text-gray-600">Add pre-built components to your page</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
        <Input
          placeholder="Search components..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10"
        />
      </div>

      <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
        <TabsList className="grid w-full grid-cols-4 lg:grid-cols-7">
          {categories.map(category => (
            <TabsTrigger key={category.id} value={category.id} className="text-xs">
              {category.name}
              <Badge variant="secondary" className="ml-1 text-xs">
                {category.count}
              </Badge>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="all" className="space-y-6">
          {/* Popular Components */}
          {searchQuery === '' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                <Star className="w-5 h-5 mr-2" style={{ color: '#4a7c59' }} />
                Popular Components
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {popularComponents.map(component => (
                  <ComponentCard 
                    key={`popular-${component.id}`} 
                    component={component} 
                    onAdd={() => onAddComponent(component)} 
                  />
                ))}
              </div>
            </div>
          )}

          {/* All Components */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">
              {searchQuery ? `Search Results (${filteredComponents.length})` : 'All Components'}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredComponents.map(component => (
                <ComponentCard 
                  key={component.id} 
                  component={component} 
                  onAdd={() => onAddComponent(component)} 
                />
              ))}
            </div>
          </div>
        </TabsContent>

        {categories.slice(1).map(category => (
          <TabsContent key={category.id} value={category.id}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {componentTemplates
                .filter(c => c.category === category.id)
                .map(component => (
                  <ComponentCard 
                    key={component.id} 
                    component={component} 
                    onAdd={() => onAddComponent(component)} 
                  />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>

      {filteredComponents.length === 0 && (
        <div className="text-center py-12">
          <Search className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-semibold text-gray-800 mb-2">No Components Found</h3>
          <p className="text-gray-600">Try adjusting your search or browse different categories.</p>
        </div>
      )}
    </div>
  );
}

function ComponentCard({ component, onAdd }: { component: ComponentTemplate; onAdd: () => void }) {
  return (
    <Card className="hover:shadow-lg transition-shadow border-green-200 group">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-2 rounded-lg" style={{ backgroundColor: '#f1f8e9', color: '#4a7c59' }}>
              {component.icon}
            </div>
            <div>
              <CardTitle className="text-sm font-semibold" style={{ color: '#4a7c59' }}>
                {component.name}
                {component.popular && (
                  <Star className="w-3 h-3 inline ml-1 text-yellow-500 fill-current" />
                )}
              </CardTitle>
              <Badge variant="secondary" className="text-xs mt-1">
                {component.category}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="pt-0">
        <p className="text-xs text-gray-600 mb-3">{component.description}</p>
        <p className="text-xs text-gray-500 mb-4 italic">{component.preview}</p>
        
        <Button
          size="sm"
          onClick={onAdd}
          className="w-full text-white group-hover:shadow-md transition-shadow"
          style={{ backgroundColor: '#4a7c59' }}
        >
          <Plus className="w-3 h-3 mr-1" />
          Add Component
        </Button>
      </CardContent>
    </Card>
  );
}