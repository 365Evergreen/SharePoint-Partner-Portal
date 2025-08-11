import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Layout,
  FileText,
  Users,
  BarChart3,
  MessageSquare,
  Image,
  Grid3X3,
  Newspaper,
  Book,
  Briefcase,
  BookOpen
} from 'lucide-react';

interface PageTemplate {
  id: string;
  name: string;
  description: string;
  category: 'business' | 'content' | 'data' | 'communication';
  icon: React.ReactNode;
  preview: string;
  features: string[];
  recommended: boolean;
  components: string[];
}

interface PageTemplateGalleryProps {
  onSelectTemplate: (template: PageTemplate) => void;
}

export function PageTemplateGallery({ onSelectTemplate }: PageTemplateGalleryProps) {
  const templates: PageTemplate[] = [
    {
      id: 'landing',
      name: 'Landing Page',
      description: 'Full-featured landing page with hero section, features, and call-to-actions',
      category: 'business',
      icon: <Layout className="w-6 h-6" />,
      preview: 'Hero section, feature grid, statistics, testimonials, contact form',
      features: ['Hero Section', 'Feature Grid', 'Statistics Cards', 'Contact Form', 'Responsive Design'],
      recommended: true,
      components: ['hero-section', 'feature-grid', 'stats-cards', 'contact-form']
    },
    {
      id: 'article',
      name: 'Article Page',
      description: 'Clean article layout with rich content and reading features',
      category: 'content',
      icon: <FileText className="w-6 h-6" />,
      preview: 'Article header, rich text content, related articles, author bio',
      features: ['Article Header', 'Rich Text Editor', 'Table of Contents', 'Related Content', 'SEO Optimized'],
      recommended: true,
      components: ['text-block', 'breadcrumb', 'related-content']
    },
    {
      id: 'dashboard',
      name: 'Dashboard',
      description: 'Data-rich dashboard with charts, metrics, and interactive elements',
      category: 'data',
      icon: <BarChart3 className="w-6 h-6" />,
      preview: 'KPI cards, charts, data tables, filters, real-time updates',
      features: ['Interactive Charts', 'Real-time Data', 'Filtering', 'Export Options', 'Mobile Responsive'],
      recommended: false,
      components: ['stats-cards', 'performance-chart', 'data-table', 'search-filter']
    },
    {
      id: 'resource-library',
      name: 'Resource Library',
      description: 'Organized collection of documents, guides, and resources',
      category: 'content',
      icon: <Book className="w-6 h-6" />,
      preview: 'Resource categories, search functionality, document previews, download tracking',
      features: ['Categorized Resources', 'Advanced Search', 'Document Preview', 'Download Analytics', 'Access Control'],
      recommended: false,
      components: ['search-filter', 'document-grid', 'category-filter', 'download-tracker']
    },
    {
      id: 'team-directory',
      name: 'Team Directory',
      description: 'Professional team showcase with contact information and expertise',
      category: 'business',
      icon: <Users className="w-6 h-6" />,
      preview: 'Team member cards, department filters, contact details, expertise tags',
      features: ['Team Profiles', 'Department Filtering', 'Contact Integration', 'Expertise Tags', 'Organizational Chart'],
      recommended: false,
      components: ['team-grid', 'filter-bar', 'contact-cards', 'organizational-chart']
    },
    {
      id: 'blog-archive',
      name: 'Blog Archive',
      description: 'WordPress blog archive with filtering, search, and pagination',
      category: 'content',
      icon: <Newspaper className="w-6 h-6" />,
      preview: 'Post listings, category/tag filters, search, pagination, grid/list views',
      features: ['WordPress Integration', 'Advanced Filtering', 'Search Functionality', 'Responsive Layouts', 'Pagination'],
      recommended: true,
      components: ['blog-archive']
    },
    {
      id: 'blog-article',
      name: 'Blog Article',
      description: 'Complete blog post layout with sidebar and related content',
      category: 'content',
      icon: <BookOpen className="w-6 h-6" />,
      preview: 'Full article content, author bio, sidebar widgets, related posts, social sharing',
      features: ['Article Layout', 'Author Information', 'Sidebar Widgets', 'Related Posts', 'Social Sharing'],
      recommended: true,
      components: ['article-page']
    },
    {
      id: 'news-blog',
      name: 'News & Blog',
      description: 'News and blog post listing with categories and featured content',
      category: 'content',
      icon: <Newspaper className="w-6 h-6" />,
      preview: 'Featured articles, category navigation, author information, social sharing',
      features: ['Featured Posts', 'Category Navigation', 'Author Profiles', 'Social Sharing', 'RSS Feed'],
      recommended: false,
      components: ['featured-posts', 'article-grid', 'category-navigation', 'social-share']
    },
    {
      id: 'contact',
      name: 'Contact Page',
      description: 'Comprehensive contact page with forms, maps, and office information',
      category: 'communication',
      icon: <MessageSquare className="w-6 h-6" />,
      preview: 'Contact form, office locations, team contacts, business hours, directions',
      features: ['Contact Forms', 'Office Locations', 'Interactive Maps', 'Team Contacts', 'Business Hours'],
      recommended: false,
      components: ['contact-form', 'office-locations', 'team-contacts', 'business-hours']
    },
    {
      id: 'gallery',
      name: 'Media Gallery',
      description: 'Professional media gallery with filtering and lightbox viewing',
      category: 'content',
      icon: <Image className="w-6 h-6" />,
      preview: 'Image galleries, video content, filtering options, lightbox viewer',
      features: ['Image Galleries', 'Video Support', 'Filtering Options', 'Lightbox Viewer', 'Bulk Upload'],
      recommended: false,
      components: ['image-gallery', 'video-embed', 'filter-bar', 'lightbox-viewer']
    },
    {
      id: 'service-catalog',
      name: 'Service Catalog',
      description: 'Showcase services and offerings with detailed descriptions and pricing',
      category: 'business',
      icon: <Briefcase className="w-6 h-6" />,
      preview: 'Service cards, pricing tables, comparison charts, request forms',
      features: ['Service Cards', 'Pricing Tables', 'Comparison Charts', 'Request Forms', 'Feature Matrix'],
      recommended: false,
      components: ['service-cards', 'pricing-table', 'comparison-chart', 'request-form']
    }
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'business': return 'bg-green-100 text-green-800 border-green-200';
      case 'content': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'data': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'communication': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  const recommendedTemplates = templates.filter(t => t.recommended);
  const allTemplates = templates.filter(t => !t.recommended);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Choose a Template</h2>
        <p className="text-gray-600">Start with a pre-designed template and customize it to your needs</p>
      </div>

      {/* Recommended Templates */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
          <span className="w-2 h-2 bg-green-500 rounded-full mr-2"></span>
          Recommended Templates
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recommendedTemplates.map(template => (
            <TemplateCard key={template.id} template={template} onSelect={() => onSelectTemplate(template)} />
          ))}
        </div>
      </div>

      {/* All Templates */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-4">All Templates</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allTemplates.map(template => (
            <TemplateCard key={template.id} template={template} onSelect={() => onSelectTemplate(template)} />
          ))}
        </div>
      </div>
    </div>
  );
}

function TemplateCard({ template, onSelect }: { template: PageTemplate; onSelect: () => void }) {
  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'business': return 'bg-green-100 text-green-800 border-green-200';
      case 'content': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'data': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'communication': return 'bg-orange-100 text-orange-800 border-orange-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow border-green-200 group relative">
      {template.recommended && (
        <div className="absolute -top-2 -right-2 z-10">
          <Badge className="bg-green-500 text-white">Recommended</Badge>
        </div>
      )}
      
      <CardHeader className="pb-4">
        <div className="flex items-start justify-between">
          <div className="flex items-center space-x-3">
            <div className="p-3 rounded-lg" style={{ backgroundColor: '#f1f8e9', color: '#4a7c59' }}>
              {template.icon}
            </div>
            <div>
              <CardTitle className="text-lg" style={{ color: '#4a7c59' }}>
                {template.name}
              </CardTitle>
              <Badge className={`text-xs mt-1 ${getCategoryColor(template.category)}`}>
                {template.category}
              </Badge>
            </div>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        <p className="text-sm text-gray-600">{template.description}</p>
        
        <div className="text-xs text-gray-500">
          <strong>Preview:</strong> {template.preview}
        </div>

        <div>
          <h4 className="text-sm font-medium text-gray-800 mb-2">Key Features:</h4>
          <div className="flex flex-wrap gap-1">
            {template.features.slice(0, 3).map((feature, index) => (
              <Badge key={index} variant="secondary" className="text-xs">
                {feature}
              </Badge>
            ))}
            {template.features.length > 3 && (
              <Badge variant="secondary" className="text-xs">
                +{template.features.length - 3} more
              </Badge>
            )}
          </div>
        </div>

        <Button
          onClick={onSelect}
          className="w-full text-white group-hover:shadow-md transition-shadow"
          style={{ backgroundColor: '#4a7c59' }}
        >
          Use This Template
        </Button>
      </CardContent>
    </Card>
  );
}