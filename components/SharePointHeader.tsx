import React, { useState } from 'react';
import { Button } from './ui/button';
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import { 
  Search, 
  Bell, 
  Settings, 
  User, 
  Menu,
  Home,
  FileText,
  Users,
  BarChart3,
  MessageSquare,
  Folder,
  Layout,
  UserCog,
  Shield,
  Palette,
  HelpCircle,
  LogOut,
  Calendar,
  Archive,
  Bookmark,
  Briefcase,
  Building,
  Calculator,
  Camera,
  Clock,
  Cloud,
  Database,
  Download,
  Globe,
  Heart,
  Image,
  Lock,
  Mail,
  Map,
  Monitor,
  Phone,
  PieChart,
  Star,
  Target,
  Wrench,
  Truck,
  Video,
  Wifi,
  Zap
} from 'lucide-react';

interface NavigationItem {
  id: string;
  label: string;
  icon: string;
  href: string;
  visible: boolean;
  roles: ('partner' | 'internal' | 'editor')[];
  order: number;
}

interface SharePointHeaderProps {
  activeView: string;
  onViewChange: (view: string) => void;
  userRole: 'partner' | 'internal' | 'editor';
  onRoleChange: (role: 'partner' | 'internal' | 'editor') => void;
  customNavigation?: NavigationItem[];
}

export function SharePointHeader({ activeView, onViewChange, userRole, onRoleChange, customNavigation }: SharePointHeaderProps) {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Icon mapping function
  const getIconComponent = (iconName: string) => {
    const iconMap: { [key: string]: any } = {
      Home, FileText, Users, BarChart3, MessageSquare, Folder, Layout,
      Settings, User, Bell, UserCog, Shield, Palette, HelpCircle, LogOut,
      Calendar, Archive, Bookmark, Briefcase, Building, Calculator, Camera,
      Clock, Cloud, Database, Download, Globe, Heart, Image, Lock, Mail,
      Map, Monitor, Phone, PieChart, Search, Star, Target, Wrench, Truck,
      Video, Wifi, Zap
    };
    return iconMap[iconName] || FileText;
  };

  // Use custom navigation if available, otherwise fall back to default
  const defaultNavigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    ...(userRole === 'editor' ? [
      { id: 'pages', label: 'Pages', icon: Layout }
    ] : []),
    { id: 'documents', label: 'Documents', icon: FileText },
    { id: 'sharepoint-library', label: 'SharePoint Library', icon: Folder },
    { id: 'contracts', label: 'Contracts', icon: Briefcase },
    { id: 'performance', label: 'Performance', icon: BarChart3 },
    ...(userRole === 'internal' || userRole === 'editor' ? [
      { id: 'partners', label: 'Partners', icon: Users }
    ] : []),
    { id: 'support', label: 'Messages', icon: MessageSquare },
    { id: 'calendar', label: 'Calendar', icon: Calendar },
  ];

  const navigationItems = customNavigation 
    ? customNavigation
        .filter(item => item.visible && item.roles.includes(userRole))
        .sort((a, b) => a.order - b.order)
        .map(item => ({
          id: item.id,
          label: item.label,
          icon: getIconComponent(item.icon)
        }))
    : defaultNavigationItems;

  return (
    <header className="bg-background border-b border-border sticky top-0 z-50">
      {/* Top Bar */}
      <div className="bg-primary text-primary-foreground px-4 py-1 text-sm">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <span>Department of Contract Management</span>
          </div>
          <div className="flex items-center space-x-4">
            <select 
              value={userRole} 
              onChange={(e) => onRoleChange(e.target.value as 'partner' | 'internal' | 'editor')}
              className="text-sm border border-primary/30 rounded px-2 py-1 bg-primary/20 text-primary-foreground"
            >
              <option value="partner">Partner User</option>
              <option value="internal">Internal User</option>
              <option value="editor">Content Editor</option>
            </select>
            <Bell className="w-4 h-4 cursor-pointer hover:opacity-80 text-primary-foreground" />
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Settings className="w-4 h-4 cursor-pointer hover:opacity-80 text-primary-foreground" />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56">
                <DropdownMenuLabel>Settings</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer">
                  <UserCog className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>Account Settings</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Shield className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>Privacy & Security</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <Palette className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>Appearance</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="cursor-pointer">
                  <HelpCircle className="mr-2 h-4 w-4 text-muted-foreground" />
                  <span>Help & Support</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="cursor-pointer text-destructive">
                  <LogOut className="mr-2 h-4 w-4 text-destructive" />
                  <span>Sign Out</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="px-4 py-3">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between">
            {/* Logo and Title */}
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center shadow-lg">
                  <div className="w-8 h-8 bg-background rounded-lg flex items-center justify-center">
                    <div className="w-5 h-5 rounded-md bg-primary flex items-center justify-center">
                      <div className="w-2 h-2 bg-background rounded-sm"></div>
                    </div>
                  </div>
                </div>
                <div>
                  <h1 className="text-xl text-foreground">Partner Portal</h1>
                  <p className="text-sm text-muted-foreground">Contract Management & Collaboration</p>
                </div>
              </div>
            </div>

            {/* Search and User */}
            <div className="flex items-center space-x-4">
              <div className="hidden md:flex items-center space-x-2 bg-muted rounded-lg px-3 py-2">
                <Search className="w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search documents, contracts..."
                  className="bg-transparent border-0 outline-none text-sm w-64 text-foreground placeholder:text-muted-foreground"
                />
              </div>
              
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-muted rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-muted-foreground" />
                </div>
                <span className="hidden md:block text-sm text-foreground">John Doe</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Bar */}
      <div className="bg-muted border-t border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-1">
              {navigationItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeView === item.id;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => onViewChange(item.id)}
                    className={`flex items-center space-x-2 px-4 py-3 text-sm transition-colors border-b-2 ${
                      isActive
                        ? 'bg-background border-primary text-primary'
                        : 'border-transparent hover:bg-accent text-muted-foreground hover:text-accent-foreground'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="text-muted-foreground hover:text-accent-foreground"
              >
                <Menu className="w-5 h-5" />
              </Button>
            </div>

            {/* Breadcrumb */}
            <div className="hidden md:flex items-center space-x-2 text-sm text-muted-foreground">
              <span>Partner Portal</span>
              <span>/</span>
              <span className="text-foreground">
                {navigationItems.find(item => item.id === activeView)?.label || 'Home'}
              </span>
            </div>
          </div>

          {/* Mobile Navigation */}
          {showMobileMenu && (
            <div className="md:hidden border-t border-border bg-background">
              <nav className="py-2">
                {navigationItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = activeView === item.id;
                  
                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        onViewChange(item.id);
                        setShowMobileMenu(false);
                      }}
                      className={`w-full flex items-center space-x-3 px-4 py-3 text-sm transition-colors ${
                        isActive
                          ? 'text-primary bg-primary/10 border-r-4 border-primary'
                          : 'text-muted-foreground hover:text-foreground hover:bg-accent'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}