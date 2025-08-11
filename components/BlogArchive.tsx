import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Skeleton } from './ui/skeleton';
import { Separator } from './ui/separator';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { wordPressService } from '../services/sharepoint-api';
import { 
  Search, 
  Calendar, 
  User, 
  Tag, 
  ChevronLeft, 
  ChevronRight,
  Grid,
  List,
  Filter,
  SortAsc,
  SortDesc,
  Archive,
  Eye
} from 'lucide-react';

interface BlogPost {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  slug: string;
  categories: number[];
  tags: number[];
  author: number;
  featured_media: number;
  _embedded?: {
    author?: Array<{ name: string; avatar_urls: any }>;
    'wp:featuredmedia'?: Array<{ source_url: string; alt_text: string }>;
    'wp:term'?: Array<Array<{ id: number; name: string; slug: string }>>;
  };
}

interface BlogArchiveProps {
  onPostClick?: (post: BlogPost) => void;
  layout?: 'grid' | 'list';
  showFilters?: boolean;
  postsPerPage?: number;
  categoryFilter?: string;
  tagFilter?: string;
}

export function BlogArchive({ 
  onPostClick, 
  layout = 'grid', 
  showFilters = true,
  postsPerPage = 9,
  categoryFilter,
  tagFilter
}: BlogArchiveProps) {
  const [posts, setPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalPosts, setTotalPosts] = useState(0);
  const [viewLayout, setViewLayout] = useState<'grid' | 'list'>(layout);
  
  // Filters
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(categoryFilter || '');
  const [selectedTag, setSelectedTag] = useState(tagFilter || '');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [sortBy, setSortBy] = useState<'date' | 'title'>('date');

  useEffect(() => {
    loadInitialData();
  }, []);

  useEffect(() => {
    loadPosts();
  }, [currentPage, searchTerm, selectedCategory, selectedTag, sortOrder, sortBy]);

  const loadInitialData = async () => {
    try {
      const [categoriesData, tagsData] = await Promise.all([
        wordPressService.getCategories(),
        wordPressService.getTags()
      ]);
      
      setCategories(categoriesData);
      setTags(tagsData);
    } catch (error) {
      console.error('Error loading initial data:', error);
      // Use mock data for development
      setCategories([
        { id: 1, name: 'Announcements', slug: 'announcements' },
        { id: 2, name: 'Contract Updates', slug: 'contract-updates' },
        { id: 3, name: 'Partner News', slug: 'partner-news' },
        { id: 4, name: 'Policy Changes', slug: 'policy-changes' }
      ]);
      setTags([
        { id: 1, name: 'Important', slug: 'important' },
        { id: 2, name: 'Partnership', slug: 'partnership' },
        { id: 3, name: 'Compliance', slug: 'compliance' }
      ]);
    }
  };

  const loadPosts = async () => {
    setLoading(true);
    try {
      const filters: any = {
        page: currentPage,
        per_page: postsPerPage,
        orderby: sortBy,
        order: sortOrder,
        _embed: true
      };

      if (searchTerm) filters.search = searchTerm;
      if (selectedCategory) filters.categories = selectedCategory;
      if (selectedTag) filters.tags = selectedTag;

      const { posts: fetchedPosts, totalPages: pages, total } = await wordPressService.getPostsWithFilters(filters);
      
      setPosts(fetchedPosts);
      setTotalPages(pages);
      setTotalPosts(total);
    } catch (error) {
      console.error('Error loading posts:', error);
      // Use mock data for development
      const mockPosts: BlogPost[] = [
        {
          id: 1,
          title: { rendered: 'Important Contract Updates for Q4 2025' },
          content: { rendered: '<p>We are pleased to announce several important updates to our contract processes...</p>' },
          excerpt: { rendered: '<p>Important updates to contract processes for all partners, effective immediately.</p>' },
          date: '2025-08-10T09:00:00',
          slug: 'contract-updates-q4-2025',
          categories: [2],
          tags: [1, 3],
          author: 1,
          featured_media: 0
        },
        {
          id: 2,
          title: { rendered: 'New Partnership Opportunities Available' },
          content: { rendered: '<p>We are excited to share new partnership opportunities that have become available...</p>' },
          excerpt: { rendered: '<p>Explore new opportunities for partnership expansion and collaboration.</p>' },
          date: '2025-08-09T14:30:00',
          slug: 'new-partnership-opportunities',
          categories: [3],
          tags: [2],
          author: 1,
          featured_media: 0
        },
        {
          id: 3,
          title: { rendered: 'Policy Update: Compliance Requirements' },
          content: { rendered: '<p>Please note the following changes to our compliance requirements...</p>' },
          excerpt: { rendered: '<p>Updated compliance requirements and documentation procedures.</p>' },
          date: '2025-08-08T11:15:00',
          slug: 'policy-update-compliance',
          categories: [4],
          tags: [1, 3],
          author: 1,
          featured_media: 0
        }
      ];
      
      const filteredPosts = mockPosts.filter(post => {
        if (searchTerm && !post.title.rendered.toLowerCase().includes(searchTerm.toLowerCase())) {
          return false;
        }
        if (selectedCategory && !post.categories.includes(parseInt(selectedCategory))) {
          return false;
        }
        if (selectedTag && !post.tags.includes(parseInt(selectedTag))) {
          return false;
        }
        return true;
      });
      
      setPosts(filteredPosts);
      setTotalPages(Math.ceil(filteredPosts.length / postsPerPage));
      setTotalPosts(filteredPosts.length);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setCurrentPage(1);
    loadPosts();
  };

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedCategory('');
    setSelectedTag('');
    setCurrentPage(1);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const stripHtml = (html: string) => {
    const tmp = document.createElement('div');
    tmp.innerHTML = html;
    return tmp.textContent || tmp.innerText || '';
  };

  const getCategoryName = (categoryId: number) => {
    const category = categories.find(cat => cat.id === categoryId);
    return category?.name || 'Uncategorized';
  };

  const getTagName = (tagId: number) => {
    const tag = tags.find(t => t.id === tagId);
    return tag?.name || '';
  };

  if (loading && posts.length === 0) {
    return (
      <div className="space-y-6">
        {showFilters && (
          <div className="space-y-4 p-4 bg-gray-50 rounded-lg">
            <Skeleton className="h-10 w-full" />
            <div className="flex space-x-4">
              <Skeleton className="h-10 w-48" />
              <Skeleton className="h-10 w-48" />
              <Skeleton className="h-10 w-32" />
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="overflow-hidden">
              <Skeleton className="h-48 w-full" />
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-full mb-2" />
                <Skeleton className="h-4 w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-blue-100">
            <Archive className="w-6 h-6 text-blue-600" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Blog Archive</h1>
            <p className="text-gray-600">
              {totalPosts} {totalPosts === 1 ? 'post' : 'posts'} found
            </p>
          </div>
        </div>

        {/* View Toggle */}
        <div className="flex items-center space-x-2">
          <div className="flex border rounded-lg overflow-hidden">
            <Button
              variant={viewLayout === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewLayout('grid')}
              className="rounded-none"
            >
              <Grid className="w-4 h-4" />
            </Button>
            <Button
              variant={viewLayout === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewLayout('list')}
              className="rounded-none"
            >
              <List className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      {showFilters && (
        <div className="space-y-4 p-4 bg-gray-50 rounded-lg border">
          <div className="flex items-center justify-between">
            <h3 className="font-medium flex items-center">
              <Filter className="w-4 h-4 mr-2" />
              Filters & Search
            </h3>
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear All
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Search posts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Categories</SelectItem>
                {categories.map(category => (
                  <SelectItem key={category.id} value={category.id.toString()}>
                    {category.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Tag Filter */}
            <Select value={selectedTag} onValueChange={setSelectedTag}>
              <SelectTrigger>
                <SelectValue placeholder="All Tags" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="">All Tags</SelectItem>
                {tags.map(tag => (
                  <SelectItem key={tag.id} value={tag.id.toString()}>
                    {tag.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            {/* Sort Options */}
            <div className="flex space-x-2">
              <Select value={sortBy} onValueChange={(value: 'date' | 'title') => setSortBy(value)}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="date">Date</SelectItem>
                  <SelectItem value="title">Title</SelectItem>
                </SelectContent>
              </Select>
              
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                className="px-2"
              >
                {sortOrder === 'asc' ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Posts */}
      {posts.length === 0 ? (
        <div className="text-center py-12">
          <Archive className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-medium text-gray-800 mb-2">No posts found</h3>
          <p className="text-gray-600">Try adjusting your filters or search terms.</p>
        </div>
      ) : (
        <>
          {viewLayout === 'grid' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map(post => (
                <Card key={post.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                  {post._embedded?.['wp:featuredmedia']?.[0] && (
                    <div className="aspect-video relative overflow-hidden">
                      <ImageWithFallback
                        src={post._embedded['wp:featuredmedia'][0].source_url}
                        alt={post._embedded['wp:featuredmedia'][0].alt_text || stripHtml(post.title.rendered)}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  
                  <CardHeader className="pb-2">
                    <div className="flex items-center space-x-2 text-xs text-gray-500 mb-2">
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(post.date)}</span>
                      {post.categories.length > 0 && (
                        <>
                          <Separator orientation="vertical" className="h-3" />
                          <Badge variant="outline" className="text-xs">
                            {getCategoryName(post.categories[0])}
                          </Badge>
                        </>
                      )}
                    </div>
                    
                    <CardTitle 
                      className="text-lg leading-tight hover:text-blue-600 transition-colors cursor-pointer"
                      onClick={() => onPostClick?.(post)}
                    >
                      {stripHtml(post.title.rendered)}
                    </CardTitle>
                  </CardHeader>
                  
                  <CardContent>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4">
                      {stripHtml(post.excerpt.rendered)}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex flex-wrap gap-1">
                        {post.tags.slice(0, 2).map(tagId => (
                          <Badge key={tagId} variant="secondary" className="text-xs">
                            <Tag className="w-2 h-2 mr-1" />
                            {getTagName(tagId)}
                          </Badge>
                        ))}
                      </div>
                      
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => onPostClick?.(post)}
                        className="text-blue-600 hover:text-blue-800"
                      >
                        <Eye className="w-3 h-3 mr-1" />
                        Read More
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="space-y-4">
              {posts.map(post => (
                <Card key={post.id} className="hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex">
                    {post._embedded?.['wp:featuredmedia']?.[0] && (
                      <div className="w-48 h-32 flex-shrink-0 relative overflow-hidden">
                        <ImageWithFallback
                          src={post._embedded['wp:featuredmedia'][0].source_url}
                          alt={post._embedded['wp:featuredmedia'][0].alt_text || stripHtml(post.title.rendered)}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                    
                    <div className="flex-1 p-6">
                      <div className="flex items-center space-x-2 text-xs text-gray-500 mb-2">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(post.date)}</span>
                        {post.categories.length > 0 && (
                          <>
                            <Separator orientation="vertical" className="h-3" />
                            <Badge variant="outline" className="text-xs">
                              {getCategoryName(post.categories[0])}
                            </Badge>
                          </>
                        )}
                      </div>
                      
                      <h3 
                        className="text-xl font-semibold mb-3 hover:text-blue-600 transition-colors cursor-pointer"
                        onClick={() => onPostClick?.(post)}
                      >
                        {stripHtml(post.title.rendered)}
                      </h3>
                      
                      <p className="text-gray-600 mb-4 line-clamp-2">
                        {stripHtml(post.excerpt.rendered)}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 3).map(tagId => (
                            <Badge key={tagId} variant="secondary" className="text-xs">
                              <Tag className="w-2 h-2 mr-1" />
                              {getTagName(tagId)}
                            </Badge>
                          ))}
                        </div>
                        
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => onPostClick?.(post)}
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          Read More
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center space-x-2 py-8">
              <Button
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              
              <div className="flex items-center space-x-1">
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  const pageNum = i + 1;
                  return (
                    <Button
                      key={pageNum}
                      variant={currentPage === pageNum ? 'default' : 'ghost'}
                      size="sm"
                      onClick={() => setCurrentPage(pageNum)}
                    >
                      {pageNum}
                    </Button>
                  );
                })}
                {totalPages > 5 && <span className="px-2">...</span>}
              </div>
              
              <Button
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage(currentPage + 1)}
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}