import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  FileText, 
  Video, 
  Link, 
  Calendar, 
  User, 
  Building,
  Clock,
  ArrowUpRight,
  Filter,
  Rss
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface DynamicContentAggregatorProps {
  userRole: 'partner' | 'internal';
}

interface ContentItem {
  id: string;
  title: string;
  type: 'document' | 'news' | 'update' | 'video' | 'link';
  description: string;
  author: string;
  publishDate: string;
  category: string;
  tags: string[];
  targetAudience: string[];
  partner?: string;
  priority: 'low' | 'medium' | 'high';
  thumbnail?: string;
  url?: string;
  readTime?: string;
}

export function DynamicContentAggregator({ userRole }: DynamicContentAggregatorProps) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedAudience, setSelectedAudience] = useState('all');
  const [sortBy, setSortBy] = useState('date');

  // Mock content data
  const contentItems: ContentItem[] = [
    {
      id: '1',
      title: 'New Contract Management Guidelines Released',
      type: 'document',
      description: 'Updated guidelines for contract amendments and renewals, including new approval processes and documentation requirements.',
      author: 'Legal Department',
      publishDate: '2025-08-09',
      category: 'Guidelines',
      tags: ['contract', 'guidelines', 'legal'],
      targetAudience: ['partner', 'internal'],
      priority: 'high',
      readTime: '8 min'
    },
    {
      id: '2',
      title: 'Q2 Performance Review Results',
      type: 'news',
      description: 'Summary of partner performance metrics for Q2 2025, highlighting achievements and areas for improvement.',
      author: 'Performance Team',
      publishDate: '2025-08-08',
      category: 'Performance',
      tags: ['performance', 'quarterly', 'metrics'],
      targetAudience: ['partner'],
      priority: 'medium',
      readTime: '5 min'
    },
    {
      id: '3',
      title: 'System Maintenance Update - August 2025',
      type: 'update',
      description: 'Scheduled maintenance windows and system improvements planned for August. Please review for any impact on your operations.',
      author: 'IT Operations',
      publishDate: '2025-08-07',
      category: 'System Updates',
      tags: ['maintenance', 'system', 'downtime'],
      targetAudience: ['partner', 'internal'],
      priority: 'high',
      readTime: '3 min'
    },
    {
      id: '4',
      title: 'Best Practices: Document Submission',
      type: 'video',
      description: 'Video tutorial covering best practices for document submission, including metadata requirements and file formats.',
      author: 'Training Team',
      publishDate: '2025-08-06',
      category: 'Training',
      tags: ['tutorial', 'documents', 'training'],
      targetAudience: ['partner'],
      priority: 'low',
      readTime: '12 min'
    },
    {
      id: '5',
      title: 'Partner Portal Enhancement Survey',
      type: 'link',
      description: 'Help us improve the Partner Portal by participating in our user experience survey. Your feedback is valuable.',
      author: 'UX Team',
      publishDate: '2025-08-05',
      category: 'Feedback',
      tags: ['survey', 'feedback', 'ux'],
      targetAudience: ['partner'],
      priority: 'medium',
      url: '#',
      readTime: '10 min'
    },
    {
      id: '6',
      title: 'Compliance Requirements Update - 2025',
      type: 'document',
      description: 'Important updates to compliance requirements effective immediately. Review new standards and certification processes.',
      author: 'Compliance Officer',
      publishDate: '2025-08-04',
      category: 'Compliance',
      tags: ['compliance', 'requirements', 'certification'],
      targetAudience: ['partner', 'internal'],
      priority: 'high',
      readTime: '15 min'
    }
  ];

  const getContentIcon = (type: string) => {
    switch (type) {
      case 'document': return <FileText className="w-5 h-5 text-blue-500" />;
      case 'video': return <Video className="w-5 h-5 text-red-500" />;
      case 'link': return <Link className="w-5 h-5 text-green-500" />;
      case 'news': return <Rss className="w-5 h-5 text-orange-500" />;
      case 'update': return <Clock className="w-5 h-5 text-purple-500" />;
      default: return <FileText className="w-5 h-5 text-gray-500" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  const filteredContent = contentItems.filter(item => {
    // Audience filter - partners only see content targeted to them
    const audienceMatch = userRole === 'internal' || item.targetAudience.includes('partner');
    
    // Category filter
    const categoryMatch = selectedCategory === 'all' || item.category === selectedCategory;
    
    // Additional audience filter for internal users
    const internalAudienceMatch = userRole === 'partner' || selectedAudience === 'all' || item.targetAudience.includes(selectedAudience);
    
    return audienceMatch && categoryMatch && internalAudienceMatch;
  }).sort((a, b) => {
    if (sortBy === 'date') {
      return new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime();
    } else if (sortBy === 'priority') {
      const priorityOrder = { high: 3, medium: 2, low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    } else if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    }
    return 0;
  });

  const categories = Array.from(new Set(contentItems.map(item => item.category)));
  const contentTypes = Array.from(new Set(contentItems.map(item => item.type)));

  const groupedContent = contentTypes.reduce((acc, type) => {
    acc[type] = filteredContent.filter(item => item.type === type);
    return acc;
  }, {} as Record<string, ContentItem[]>);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Content Aggregator</h3>
          <p className="text-gray-600">
            {userRole === 'partner' 
              ? 'Access relevant documents, updates, and resources curated for your partnership.'
              : 'Manage and distribute content across partner sites and audiences.'
            }
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              {categories.map(category => (
                <SelectItem key={category} value={category}>{category}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          
          {userRole === 'internal' && (
            <Select value={selectedAudience} onValueChange={setSelectedAudience}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Audience" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Audience</SelectItem>
                <SelectItem value="partner">Partners</SelectItem>
                <SelectItem value="internal">Internal</SelectItem>
              </SelectContent>
            </Select>
          )}
          
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-32">
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="date">Date</SelectItem>
              <SelectItem value="priority">Priority</SelectItem>
              <SelectItem value="title">Title</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Content Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Content ({filteredContent.length})</TabsTrigger>
          <TabsTrigger value="document">Documents ({groupedContent.document?.length || 0})</TabsTrigger>
          <TabsTrigger value="news">News ({groupedContent.news?.length || 0})</TabsTrigger>
          <TabsTrigger value="update">Updates ({groupedContent.update?.length || 0})</TabsTrigger>
          <TabsTrigger value="video">Videos ({groupedContent.video?.length || 0})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredContent.map((item) => (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start space-x-4">
                  <div className="flex-shrink-0 mt-1">
                    {getContentIcon(item.type)}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-1">
                          <h4 className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer">
                            {item.title}
                          </h4>
                          <Badge variant={getPriorityColor(item.priority)} className="text-xs">
                            {item.priority}
                          </Badge>
                          {item.url && (
                            <ArrowUpRight className="w-4 h-4 text-gray-400" />
                          )}
                        </div>
                        <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-xs text-gray-500 mb-3">
                      <div className="flex items-center space-x-1">
                        <User className="w-3 h-3" />
                        <span>{item.author}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(item.publishDate)}</span>
                      </div>
                      {item.readTime && (
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{item.readTime}</span>
                        </div>
                      )}
                      {userRole === 'internal' && (
                        <span>Audience: {item.targetAudience.join(', ')}</span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className="text-xs">{item.category}</Badge>
                        {item.tags.slice(0, 2).map((tag) => (
                          <Badge key={tag} variant="secondary" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                        {item.tags.length > 2 && (
                          <span className="text-xs text-gray-500">+{item.tags.length - 2} more</span>
                        )}
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button variant="outline" size="sm">
                          {item.type === 'link' ? 'Visit' : item.type === 'video' ? 'Watch' : 'Read'}
                        </Button>
                        {userRole === 'internal' && (
                          <Button variant="ghost" size="sm">
                            Edit
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        {/* Individual content type tabs */}
        {contentTypes.map(type => (
          <TabsContent key={type} value={type} className="space-y-4">
            {groupedContent[type]?.map((item) => (
              <Card key={item.id} className="hover:shadow-md transition-shadow">
                <CardContent className="p-4">
                  <div className="flex items-start space-x-4">
                    <div className="flex-shrink-0 mt-1">
                      {getContentIcon(item.type)}
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-1">
                            <h4 className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer">
                              {item.title}
                            </h4>
                            <Badge variant={getPriorityColor(item.priority)} className="text-xs">
                              {item.priority}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{item.description}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-4 text-xs text-gray-500">
                          <span>{item.author}</span>
                          <span>{formatDate(item.publishDate)}</span>
                          {item.readTime && <span>{item.readTime}</span>}
                        </div>
                        
                        <Button variant="outline" size="sm">
                          {item.type === 'link' ? 'Visit' : item.type === 'video' ? 'Watch' : 'Read'}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
            
            {groupedContent[type]?.length === 0 && (
              <Card>
                <CardContent className="text-center py-8">
                  {getContentIcon(type)}
                  <h3 className="text-lg font-medium text-gray-900 mb-2 mt-4">
                    No {type} content available
                  </h3>
                  <p className="text-gray-600">
                    Check back later for new {type} content.
                  </p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
}