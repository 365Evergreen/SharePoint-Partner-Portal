import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  FileText, 
  TrendingUp, 
  Users, 
  Clock, 
  ArrowRight,
  CheckCircle,
  AlertCircle,
  Calendar,
  MessageSquare,
  Download,
  Star,
  Zap,
  DollarSign
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface CommunicationSiteLandingProps {
  userRole: 'partner' | 'internal' | 'editor';
  onNavigate: (section: string) => void;
}

export function CommunicationSiteLanding({ userRole, onNavigate }: CommunicationSiteLandingProps) {
  // Mock data for landing page
  const quickStats = {
    totalContracts: userRole === 'internal' ? 24 : 3,
    activePartners: userRole === 'internal' ? 16 : null,
    monthlyValue: userRole === 'internal' ? '$3.2M' : '$245K',
    performanceScore: 87
  };

  const recentActivities = [
    {
      id: 1,
      type: 'document',
      title: 'Monthly Performance Report Submitted',
      time: '2 hours ago',
      status: 'success',
      partner: 'TechCorp Solutions'
    },
    {
      id: 2,
      type: 'contract',
      title: 'Contract Amendment Approved',
      time: '1 day ago',
      status: 'success',
      partner: 'DataFlow Systems'
    },
    {
      id: 3,
      type: 'payment',
      title: 'Invoice Processing Complete',
      time: '2 days ago',
      status: 'success',
      partner: 'CloudTech Innovations'
    }
  ];

  const featuredContent = [
    {
      title: 'New Contract Management Guidelines',
      description: 'Updated procedures for contract amendments and renewals',
      type: 'Guideline',
      date: '2025-08-09',
      readTime: '8 min',
      priority: 'high'
    },
    {
      title: 'Q2 Performance Review Summary',
      description: 'Partner performance insights and recommendations',
      type: 'Report',
      date: '2025-08-08',
      readTime: '12 min',
      priority: 'medium'
    },
    {
      title: 'System Maintenance Notification',
      description: 'Scheduled updates and maintenance windows',
      type: 'Update',
      date: '2025-08-07',
      readTime: '3 min',
      priority: 'high'
    }
  ];

  return (
    <div className="w-full">
      {/* Enhanced Hero Section - Using primary theme colors */}
      <section className="relative text-primary-foreground overflow-hidden bg-primary">
        {/* Background Image Overlay */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1571826945830-5423b80a986c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc1NDgxNDM1MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Professional business team collaboration"
            className="w-full h-full object-cover opacity-15"
          />
          <div className="absolute inset-0 bg-primary/70"></div>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 lg:p-16 min-h-[500px]">
            {/* Left Content */}
            <div className="flex flex-col justify-center space-y-8">
              {/* Logo and Brand */}
              <div className="flex items-center space-x-4 mb-4">
                <div className="w-16 h-16 bg-background rounded-xl flex items-center justify-center shadow-lg">
                  <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center">
                    <div className="w-6 h-6 bg-background rounded-sm flex items-center justify-center">
                      <div className="w-3 h-3 rounded-sm bg-primary"></div>
                    </div>
                  </div>
                </div>
                <div>
                  <h2 className="text-xl text-primary-foreground">Partner Portal</h2>
                  <p className="text-primary-foreground/80 text-sm">Department of Contract Management</p>
                </div>
              </div>

              {/* Main Heading */}
              <div>
                <h1 className="text-4xl lg:text-5xl leading-tight mb-6 text-primary-foreground">
                  Welcome to Your
                  <span className="block text-primary-foreground/90">Partnership Hub</span>
                </h1>
                <p className="text-xl text-primary-foreground/90 leading-relaxed mb-8">
                  {userRole === 'partner' 
                    ? 'Streamline your contract management, track performance metrics, and collaborate seamlessly with our dedicated team.'
                    : 'Efficiently manage partner relationships, monitor performance across all contracts, and drive operational excellence.'
                  }
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg" 
                  className="shadow-lg px-8 py-4 text-lg bg-accent text-accent-foreground hover:bg-accent/90"
                  onClick={() => onNavigate('documents')}
                >
                  <Zap className="mr-3 w-5 h-5" />
                  Get Started
                  <ArrowRight className="ml-3 w-5 h-5" />
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="border-2 border-primary-foreground text-primary-foreground px-8 py-4 text-lg bg-transparent hover:bg-primary-foreground hover:text-primary"
                  onClick={() => onNavigate('support')}
                >
                  <MessageSquare className="mr-3 w-5 h-5" />
                  Get Support
                </Button>
              </div>

              {/* Trust Indicators */}
              <div className="grid grid-cols-3 gap-6 pt-8 border-t border-primary-foreground/30">
                <div className="text-center">
                  <div className="text-3xl text-primary-foreground mb-1">
                    {userRole === 'internal' ? '16' : '1'}
                  </div>
                  <p className="text-primary-foreground/80 text-sm">
                    {userRole === 'internal' ? 'Active Partners' : 'Partnership'}
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-3xl text-primary-foreground mb-1">99.9%</div>
                  <p className="text-primary-foreground/80 text-sm">Uptime</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl text-primary-foreground mb-1">24/7</div>
                  <p className="text-primary-foreground/80 text-sm">Support</p>
                </div>
              </div>
            </div>

            {/* Right Content - Feature Highlights */}
            <div className="flex flex-col justify-center space-y-6 lg:pl-8">
              <div className="bg-background/10 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/20">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-foreground/20 rounded-lg p-3">
                    <FileText className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg text-primary-foreground mb-2">Smart Document Management</h3>
                    <p className="text-primary-foreground/90 text-sm">
                      Upload, track, and manage all your contract documents with automated validation and secure storage.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-background/10 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/20">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-foreground/20 rounded-lg p-3">
                    <TrendingUp className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg text-primary-foreground mb-2">Real-time Performance Insights</h3>
                    <p className="text-primary-foreground/90 text-sm">
                      Monitor KPIs, track contract milestones, and access detailed analytics to drive better outcomes.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-background/10 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/20">
                <div className="flex items-start space-x-4">
                  <div className="bg-primary-foreground/20 rounded-lg p-3">
                    <Users className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="text-lg text-primary-foreground mb-2">Seamless Collaboration</h3>
                    <p className="text-primary-foreground/90 text-sm">
                      Connect directly with your account team through secure messaging and workflow management tools.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Scroll Indicator */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2">
            <div className="animate-bounce">
              <div className="w-6 h-10 border-2 border-primary-foreground/50 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-primary-foreground/70 rounded-full mt-2 animate-pulse"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editor Mode Notice */}
      {userRole === 'editor' && (
        <div className="bg-accent/10 border-l-4 border-accent p-4 mx-4 mt-4">
          <div className="max-w-7xl mx-auto">
            <div className="flex">
              <div className="flex-shrink-0">
                <CheckCircle className="h-5 w-5 text-accent" />
              </div>
              <div className="ml-3">
                <p className="text-sm text-accent-foreground">
                  <strong>Content Editor Mode Active:</strong> You can now manage and edit site pages. 
                  <Button 
                    variant="link" 
                    className="text-accent underline p-0 ml-1 h-auto"
                    onClick={() => onNavigate('pages')}
                  >
                    Go to Page Manager
                  </Button>
                  to create or edit pages with our visual editor.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content with container for proper spacing */}
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
        {/* Quick Stats */}
        <section>
          <div className="mb-8 text-center">
            <h2 className="text-2xl text-foreground mb-2">Partnership Overview</h2>
            <p className="text-muted-foreground">Real-time insights into your partnership performance</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="border-0 shadow-lg bg-primary/5">
              <CardContent className="p-6 text-center">
                <div className="rounded-full w-12 h-12 bg-primary flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-6 h-6 text-primary-foreground" />
                </div>
                <div className="text-3xl text-primary mb-2">
                  {quickStats.totalContracts}
                </div>
                <p className="text-primary">
                  {userRole === 'internal' ? 'Active Contracts' : 'Your Contracts'}
                </p>
              </CardContent>
            </Card>

            {userRole === 'internal' && (
              <Card className="border-0 shadow-lg bg-secondary/5">
                <CardContent className="p-6 text-center">
                  <div className="rounded-full w-12 h-12 bg-secondary flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-secondary-foreground" />
                  </div>
                  <div className="text-3xl text-secondary-foreground mb-2">
                    {quickStats.activePartners}
                  </div>
                  <p className="text-secondary-foreground">Active Partners</p>
                </CardContent>
              </Card>
            )}

            <Card className="border-0 shadow-lg bg-muted/50">
              <CardContent className="p-6 text-center">
                <div className="rounded-full w-12 h-12 bg-muted-foreground flex items-center justify-center mx-auto mb-4">
                  <DollarSign className="w-6 h-6 text-background" />
                </div>
                <div className="text-3xl text-muted-foreground mb-2">
                  {quickStats.monthlyValue}
                </div>
                <p className="text-muted-foreground">
                  {userRole === 'internal' ? 'Monthly Volume' : 'Contract Value'}
                </p>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-lg bg-accent/10">
              <CardContent className="p-6 text-center">
                <div className="rounded-full w-12 h-12 bg-accent flex items-center justify-center mx-auto mb-4">
                  <TrendingUp className="w-6 h-6 text-accent-foreground" />
                </div>
                <div className="text-3xl text-accent-foreground mb-2">
                  {quickStats.performanceScore}%
                </div>
                <p className="text-accent-foreground">Performance Score</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Quick Actions */}
        <section>
          <h2 className="text-2xl text-foreground mb-6">Quick Actions</h2>
          <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${userRole === 'editor' ? 'lg:grid-cols-5' : 'lg:grid-cols-4'}`}>
            {userRole === 'editor' && (
              <Card 
                className="cursor-pointer hover:shadow-lg transition-all border-2 border-accent bg-accent/10"
                onClick={() => onNavigate('pages')}
              >
                <CardContent className="p-6 text-center">
                  <div className="flex justify-center mb-4">
                    <div className="p-3 rounded-full bg-accent">
                      <FileText className="w-6 h-6 text-accent-foreground" />
                    </div>
                  </div>
                  <h3 className="mb-2 text-accent-foreground">Edit Pages</h3>
                  <p className="text-sm text-muted-foreground">Create and manage site pages with visual editor</p>
                </CardContent>
              </Card>
            )}
            <Card 
              className="cursor-pointer hover:shadow-lg transition-all border-2 border-primary/20 bg-primary/5"
              onClick={() => onNavigate('documents')}
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-primary">
                    <FileText className="w-6 h-6 text-primary-foreground" />
                  </div>
                </div>
                <h3 className="mb-2 text-primary">Submit Documents</h3>
                <p className="text-sm text-muted-foreground">Upload monthly reports and compliance documents</p>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-lg transition-all border-2 border-secondary/20 bg-secondary/5"
              onClick={() => onNavigate('contracts')}
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-secondary">
                    <Clock className="w-6 h-6 text-secondary-foreground" />
                  </div>
                </div>
                <h3 className="mb-2 text-secondary-foreground">Track Contracts</h3>
                <p className="text-sm text-muted-foreground">Monitor procurement workflows and approvals</p>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-lg transition-all border-2 border-muted-foreground/20 bg-muted/20"
              onClick={() => onNavigate('performance')}
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-muted-foreground">
                    <TrendingUp className="w-6 h-6 text-background" />
                  </div>
                </div>
                <h3 className="mb-2 text-muted-foreground">View Performance</h3>
                <p className="text-sm text-muted-foreground">Check KPIs and performance metrics</p>
              </CardContent>
            </Card>

            <Card 
              className="cursor-pointer hover:shadow-lg transition-all border-2 border-accent/20 bg-accent/5"
              onClick={() => onNavigate('support')}
            >
              <CardContent className="p-6 text-center">
                <div className="flex justify-center mb-4">
                  <div className="p-3 rounded-full bg-accent">
                    <MessageSquare className="w-6 h-6 text-accent-foreground" />
                  </div>
                </div>
                <h3 className="mb-2 text-accent-foreground">Get Support</h3>
                <p className="text-sm text-muted-foreground">Contact our team for assistance</p>
              </CardContent>
            </Card>
          </div>
        </section>

        {/* Recent Activity & Featured Content */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Activity */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-primary">
                <Clock className="w-5 h-5 text-primary" />
                <span>Recent Activity</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3 p-3 rounded-lg bg-primary/5">
                    <CheckCircle className="w-5 h-5 mt-0.5 text-green-500" />
                    <div className="flex-1">
                      <p className="text-foreground">{activity.title}</p>
                      {userRole === 'internal' && (
                        <p className="text-sm text-muted-foreground">{activity.partner}</p>
                      )}
                      <p className="text-xs text-muted-foreground">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <Button 
                  variant="outline" 
                  className="w-full border-primary/20 hover:bg-primary/5 text-primary"
                >
                  View All Activity
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Featured Content */}
          <Card className="shadow-lg">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2 text-primary">
                <Star className="w-5 h-5 text-primary" />
                <span>Featured Content</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {featuredContent.map((content, index) => (
                  <div key={index} className="p-3 border rounded-lg hover:bg-accent/5 cursor-pointer border-border">
                    <div className="flex items-start justify-between mb-2">
                      <h4 className="text-sm text-foreground">{content.title}</h4>
                      <Badge 
                        variant={content.priority === 'high' ? 'destructive' : 'secondary'}
                        className="text-xs"
                      >
                        {content.priority}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">{content.description}</p>
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <div className="flex items-center space-x-3">
                        <span>{content.type}</span>
                        <span>{content.date}</span>
                        <span>{content.readTime}</span>
                      </div>
                      <ArrowRight className="w-3 h-3 text-muted-foreground" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-border">
                <Button 
                  variant="outline" 
                  className="w-full border-primary/20 hover:bg-primary/5 text-primary"
                  onClick={() => onNavigate('content')}
                >
                  View All Content
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Getting Started Section */}
        <section className="relative rounded-2xl p-8 lg:p-12 overflow-hidden bg-primary/5">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1641760378661-6f290a50a62d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjb3Jwb3JhdGUlMjBvZmZpY2UlMjBidWlsZGluZ3xlbnwxfHx8fDE3NTQ4MTQzNTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Modern corporate office"
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="relative">
            <div className="text-center mb-12">
              <h2 className="text-3xl text-primary mb-4">
                {userRole === 'partner' ? 'Partner Resources' : 'Platform Capabilities'}
              </h2>
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                {userRole === 'partner' 
                  ? 'Comprehensive tools and resources to help you succeed in your partnership with us.'
                  : 'Advanced features designed to streamline partner management and drive operational excellence.'
                }
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-background rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border">
                <div className="rounded-xl w-16 h-16 bg-primary flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <FileText className="w-8 h-8 text-primary-foreground" />
                </div>
                <h3 className="text-xl text-primary mb-4 text-center">Document Management</h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Streamlined document submission, automated validation, and secure storage with full audit trails and version control.
                </p>
              </div>
              
              <div className="bg-background rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border">
                <div className="rounded-xl w-16 h-16 bg-secondary flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <TrendingUp className="w-8 h-8 text-secondary-foreground" />
                </div>
                <h3 className="text-xl text-secondary-foreground mb-4 text-center">Performance Analytics</h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  Real-time KPI monitoring, detailed performance insights, and predictive analytics to drive continuous improvement.
                </p>
              </div>
              
              <div className="bg-background rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow border border-border">
                <div className="rounded-xl w-16 h-16 bg-accent flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <MessageSquare className="w-8 h-8 text-accent-foreground" />
                </div>
                <h3 className="text-xl text-accent-foreground mb-4 text-center">Secure Collaboration</h3>
                <p className="text-muted-foreground text-center leading-relaxed">
                  End-to-end encrypted messaging, file sharing, and workflow management with your dedicated account team.
                </p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="text-center mt-12">
              <div className="inline-flex items-center space-x-4 bg-background rounded-full p-2 shadow-lg border border-border">
                <Button 
                  className="text-primary-foreground bg-primary hover:bg-primary/90 px-8 py-3 rounded-full"
                  onClick={() => onNavigate('documents')}
                >
                  Start Now
                </Button>
                <Button 
                  variant="ghost" 
                  className="px-8 py-3 rounded-full text-primary hover:text-primary/80"
                  onClick={() => onNavigate('support')}
                >
                  Learn More
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}