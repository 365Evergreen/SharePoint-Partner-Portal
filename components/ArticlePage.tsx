import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Skeleton } from './ui/skeleton';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { wordPressService } from '../services/sharepoint-api';
import { 
  Calendar, 
  User, 
  Tag, 
  ArrowLeft,
  Share2,
  Bookmark,
  Printer,
  Eye,
  Clock,
  MessageCircle,
  ThumbsUp,
  ExternalLink,
  FileText,
  TrendingUp,
  Archive
} from 'lucide-react';

interface BlogPost {
  id: number;
  title: { rendered: string };
  content: { rendered: string };
  excerpt: { rendered: string };
  date: string;
  modified: string;
  slug: string;
  categories: number[];
  tags: number[];
  author: number;
  featured_media: number;
  _embedded?: {
    author?: Array<{ 
      name: string; 
      description: string;
      avatar_urls: any;
      link: string;
    }>;
    'wp:featuredmedia'?: Array<{ 
      source_url: string; 
      alt_text: string;
      media_details?: { 
        width: number; 
        height: number; 
      };
    }>;
    'wp:term'?: Array<Array<{ 
      id: number; 
      name: string; 
      slug: string; 
      description: string;
    }>>;
  };
}

interface ArticlePageProps {
  postId?: number;
  postSlug?: string;
  post?: BlogPost;
  onBack?: () => void;
  showSidebar?: boolean;
  showRelatedPosts?: boolean;
  showComments?: boolean;
}

export function ArticlePage({ 
  postId, 
  postSlug, 
  post: initialPost, 
  onBack,
  showSidebar = true,
  showRelatedPosts = true,
  showComments = false
}: ArticlePageProps) {
  const [post, setPost] = useState<BlogPost | null>(initialPost || null);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [categories, setCategories] = useState<any[]>([]);
  const [tags, setTags] = useState<any[]>([]);
  const [loading, setLoading] = useState(!initialPost);
  const [readingTime, setReadingTime] = useState(0);

  useEffect(() => {
    if (!initialPost && (postId || postSlug)) {
      loadPost();
    } else if (initialPost) {
      calculateReadingTime(initialPost.content.rendered);
    }
  }, [postId, postSlug, initialPost]);

  useEffect(() => {
    if (post && showRelatedPosts) {
      loadRelatedContent();
    }
  }, [post, showRelatedPosts]);

  const loadPost = async () => {
    if (!postId && !postSlug) return;
    
    setLoading(true);
    try {
      const fetchedPost = await wordPressService.getPost(postId || postSlug!);
      if (fetchedPost) {
        setPost(fetchedPost);
        calculateReadingTime(fetchedPost.content.rendered);
      }
    } catch (error) {
      console.error('Error loading post:', error);
      // Use mock data for development
      const mockPost: BlogPost = {
        id: 1,
        title: { rendered: 'Important Contract Updates for Q4 2025' },
        content: { 
          rendered: `
            <h2>Overview</h2>
            <p>We are pleased to announce several important updates to our contract processes that will take effect in Q4 2025. These changes are designed to streamline operations and improve the partner experience.</p>
            
            <h3>Key Changes</h3>
            <p>The following updates will be implemented:</p>
            <ul>
              <li><strong>Simplified Application Process:</strong> We've reduced the number of required forms from 12 to 6, making it easier for partners to submit applications.</li>
              <li><strong>Faster Review Times:</strong> New automated screening processes will reduce initial review time from 2 weeks to 5 business days.</li>
              <li><strong>Enhanced Digital Signatures:</strong> All contracts can now be signed digitally through our secure portal.</li>
              <li><strong>Improved Communication:</strong> Automated status updates will keep partners informed throughout the process.</li>
            </ul>
            
            <h3>Implementation Timeline</h3>
            <p>These changes will be rolled out in phases:</p>
            <ol>
              <li><strong>Phase 1 (October 2025):</strong> Launch of new digital signature system</li>
              <li><strong>Phase 2 (November 2025):</strong> Implementation of simplified forms</li>
              <li><strong>Phase 3 (December 2025):</strong> Full automation of review processes</li>
            </ol>
            
            <h3>What You Need to Do</h3>
            <p>Partners should take the following actions to prepare:</p>
            <ul>
              <li>Update your contact information in the portal</li>
              <li>Ensure all team members have portal access</li>
              <li>Review the new form requirements</li>
              <li>Schedule training sessions if needed</li>
            </ul>
            
            <h3>Support and Training</h3>
            <p>We're committed to making this transition as smooth as possible. We'll be offering:</p>
            <ul>
              <li>Live webinar training sessions</li>
              <li>Updated documentation and guides</li>
              <li>Dedicated support during the transition period</li>
              <li>One-on-one assistance for complex cases</li>
            </ul>
            
            <p>If you have any questions about these changes, please don't hesitate to reach out to our support team. We're here to help make this transition successful for everyone.</p>
          `
        },
        excerpt: { rendered: '<p>Important updates to contract processes for all partners, effective Q4 2025.</p>' },
        date: '2025-08-10T09:00:00',
        modified: '2025-08-10T09:30:00',
        slug: 'contract-updates-q4-2025',
        categories: [2],
        tags: [1, 3],
        author: 1,
        featured_media: 0,
        _embedded: {
          author: [{
            name: 'Contract Team',
            description: 'The contract management team oversees all partnership agreements and processes.',
            avatar_urls: {},
            link: '#'
          }]
        }
      };
      setPost(mockPost);
      calculateReadingTime(mockPost.content.rendered);
    } finally {
      setLoading(false);
    }
  };

  const loadRelatedContent = async () => {
    try {
      const [categoriesData, tagsData] = await Promise.all([
        wordPressService.getCategories(),
        wordPressService.getTags()
      ]);
      
      setCategories(categoriesData);
      setTags(tagsData);

      // Load related posts
      if (post) {
        const { posts } = await wordPressService.getPostsWithFilters({
          categories: post.categories[0]?.toString(),
          per_page: 4,
          exclude: [post.id]
        });
        setRelatedPosts(posts);
      }
    } catch (error) {
      console.error('Error loading related content:', error);
      // Use mock data
      setCategories([
        { id: 1, name: 'Announcements', slug: 'announcements' },
        { id: 2, name: 'Contract Updates', slug: 'contract-updates' },
        { id: 3, name: 'Partner News', slug: 'partner-news' }
      ]);
      setTags([
        { id: 1, name: 'Important', slug: 'important' },
        { id: 2, name: 'Partnership', slug: 'partnership' },
        { id: 3, name: 'Compliance', slug: 'compliance' }
      ]);
      setRelatedPosts([
        {
          id: 2,
          title: { rendered: 'New Partnership Opportunities Available' },
          excerpt: { rendered: '<p>Explore new opportunities for partnership expansion.</p>' },
          date: '2025-08-09T14:30:00',
          slug: 'new-partnership-opportunities',
          categories: [3],
          tags: [2],
          author: 1,
          featured_media: 0
        } as BlogPost
      ]);
    }
  };

  const calculateReadingTime = (content: string) => {
    const wordsPerMinute = 200;
    const textContent = content.replace(/<[^>]*>/g, '');
    const wordCount = textContent.split(/\s+/).length;
    const time = Math.ceil(wordCount / wordsPerMinute);
    setReadingTime(time);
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

  const handleShare = () => {
    if (navigator.share && post) {
      navigator.share({
        title: stripHtml(post.title.rendered),
        text: stripHtml(post.excerpt.rendered),
        url: window.location.href
      });
    } else {
      // Fallback to clipboard
      navigator.clipboard.writeText(window.location.href);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-64 w-full" />
            <div className="space-y-4">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </div>
          {showSidebar && (
            <div className="space-y-6">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-48 w-full" />
            </div>
          )}
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center">
        <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Post Not Found</h2>
        <p className="text-gray-600 mb-6">The post you're looking for doesn't exist or has been removed.</p>
        {onBack && (
          <Button onClick={onBack} variant="outline">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          {/* Back Button */}
          {onBack && (
            <Button variant="ghost" onClick={onBack} className="mb-6">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Archive
            </Button>
          )}

          {/* Article Header */}
          <article className="space-y-6">
            <header className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-sm text-gray-600">
                {post.categories.length > 0 && (
                  <Badge variant="secondary">
                    {getCategoryName(post.categories[0])}
                  </Badge>
                )}
                <div className="flex items-center space-x-4">
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-1" />
                    <span>{formatDate(post.date)}</span>
                  </div>
                  <div className="flex items-center">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>{readingTime} min read</span>
                  </div>
                </div>
              </div>

              <h1 className="text-4xl font-bold text-gray-900 leading-tight">
                {stripHtml(post.title.rendered)}
              </h1>

              <div className="flex items-center justify-between py-4 border-b">
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src={post._embedded?.author?.[0]?.avatar_urls?.['96']} />
                    <AvatarFallback>
                      <User className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-gray-900">
                      {post._embedded?.author?.[0]?.name || 'Partner Portal Team'}
                    </p>
                    <p className="text-sm text-gray-600">
                      Published {formatDate(post.date)}
                    </p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" onClick={handleShare}>
                    <Share2 className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Bookmark className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" onClick={handlePrint}>
                    <Printer className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </header>

            {/* Featured Image */}
            {post._embedded?.['wp:featuredmedia']?.[0] && (
              <div className="aspect-video relative overflow-hidden rounded-lg">
                <ImageWithFallback
                  src={post._embedded['wp:featuredmedia'][0].source_url}
                  alt={post._embedded['wp:featuredmedia'][0].alt_text || stripHtml(post.title.rendered)}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {/* Article Content */}
            <div 
              className="prose prose-lg max-w-none prose-headings:text-gray-900 prose-headings:font-semibold prose-p:text-gray-700 prose-a:text-blue-600 prose-a:no-underline hover:prose-a:underline prose-strong:text-gray-900 prose-ul:text-gray-700 prose-ol:text-gray-700 prose-li:text-gray-700"
              dangerouslySetInnerHTML={{ __html: post.content.rendered }}
            />

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="pt-6 border-t">
                <h4 className="text-sm font-medium text-gray-900 mb-3">Tags:</h4>
                <div className="flex flex-wrap gap-2">
                  {post.tags.map(tagId => (
                    <Badge key={tagId} variant="outline" className="text-sm">
                      <Tag className="w-3 h-3 mr-1" />
                      {getTagName(tagId)}
                    </Badge>
                  ))}
                </div>
              </div>
            )}

            {/* Author Bio */}
            {post._embedded?.author?.[0]?.description && (
              <div className="bg-gray-50 rounded-lg p-6 mt-8">
                <h4 className="text-lg font-semibold mb-3">About the Author</h4>
                <div className="flex items-start space-x-4">
                  <Avatar className="w-12 h-12">
                    <AvatarImage src={post._embedded.author[0].avatar_urls?.['96']} />
                    <AvatarFallback>
                      <User className="w-6 h-6" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium text-gray-900 mb-1">
                      {post._embedded.author[0].name}
                    </p>
                    <p className="text-gray-700 text-sm">
                      {post._embedded.author[0].description}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </article>
        </div>

        {/* Sidebar */}
        {showSidebar && (
          <div className="space-y-6">
            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full justify-start" onClick={handleShare}>
                  <Share2 className="w-4 h-4 mr-2" />
                  Share Article
                </Button>
                <Button variant="outline" className="w-full justify-start" onClick={handlePrint}>
                  <Printer className="w-4 h-4 mr-2" />
                  Print Article
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Bookmark className="w-4 h-4 mr-2" />
                  Save for Later
                </Button>
              </CardContent>
            </Card>

            {/* Article Stats */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Article Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-600">
                    <Eye className="w-4 h-4 mr-2" />
                    Reading Time
                  </span>
                  <span className="font-medium">{readingTime} minutes</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="flex items-center text-gray-600">
                    <Calendar className="w-4 h-4 mr-2" />
                    Published
                  </span>
                  <span className="font-medium">{formatDate(post.date)}</span>
                </div>
                {post.date !== post.modified && (
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center text-gray-600">
                      <Clock className="w-4 h-4 mr-2" />
                      Updated
                    </span>
                    <span className="font-medium">{formatDate(post.modified)}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Related Posts */}
            {showRelatedPosts && relatedPosts.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg flex items-center">
                    <TrendingUp className="w-5 h-5 mr-2" />
                    Related Articles
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {relatedPosts.slice(0, 3).map(relatedPost => (
                    <div key={relatedPost.id} className="border-b pb-4 last:border-b-0">
                      <h4 className="font-medium text-sm leading-tight mb-2 hover:text-blue-600 cursor-pointer">
                        {stripHtml(relatedPost.title.rendered)}
                      </h4>
                      <p className="text-xs text-gray-600 mb-2 line-clamp-2">
                        {stripHtml(relatedPost.excerpt.rendered)}
                      </p>
                      <div className="flex items-center text-xs text-gray-500">
                        <Calendar className="w-3 h-3 mr-1" />
                        <span>{formatDate(relatedPost.date)}</span>
                      </div>
                    </div>
                  ))}
                  <Button variant="ghost" className="w-full text-sm">
                    <Archive className="w-4 h-4 mr-2" />
                    View All Articles
                  </Button>
                </CardContent>
              </Card>
            )}

            {/* Categories Widget */}
            {categories.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Categories</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    {categories.slice(0, 6).map(category => (
                      <div key={category.id} className="flex items-center justify-between text-sm">
                        <span className="text-gray-700 hover:text-blue-600 cursor-pointer">
                          {category.name}
                        </span>
                        <Badge variant="secondary" className="text-xs">
                          {Math.floor(Math.random() * 10) + 1}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  );
}