import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Badge } from './ui/badge';
import { 
  Plus, 
  Trash2, 
  Edit3, 
  GripVertical,
  Home,
  FileText,
  Users,
  BarChart3,
  MessageSquare,
  Folder,
  Layout,
  Settings,
  Calendar,
  Archive,
  Bell,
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
  Search,
  Shield,
  Star,
  Target,
  Wrench,
  Truck,
  User,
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

interface NavigationEditorProps {
  navigationItems?: NavigationItem[];
  onSave: (items: NavigationItem[]) => void;
}

const iconOptions = [
  { value: 'Home', label: 'Home', icon: Home },
  { value: 'FileText', label: 'Documents', icon: FileText },
  { value: 'Users', label: 'Users', icon: Users },
  { value: 'BarChart3', label: 'Analytics', icon: BarChart3 },
  { value: 'MessageSquare', label: 'Messages', icon: MessageSquare },
  { value: 'Folder', label: 'Folder', icon: Folder },
  { value: 'Layout', label: 'Layout', icon: Layout },
  { value: 'Settings', label: 'Settings', icon: Settings },
  { value: 'Calendar', label: 'Calendar', icon: Calendar },
  { value: 'Archive', label: 'Archive', icon: Archive },
  { value: 'Bell', label: 'Notifications', icon: Bell },
  { value: 'Bookmark', label: 'Bookmarks', icon: Bookmark },
  { value: 'Briefcase', label: 'Briefcase', icon: Briefcase },
  { value: 'Building', label: 'Building', icon: Building },
  { value: 'Calculator', label: 'Calculator', icon: Calculator },
  { value: 'Camera', label: 'Camera', icon: Camera },
  { value: 'Clock', label: 'Clock', icon: Clock },
  { value: 'Cloud', label: 'Cloud', icon: Cloud },
  { value: 'Database', label: 'Database', icon: Database },
  { value: 'Download', label: 'Download', icon: Download },
  { value: 'Globe', label: 'Globe', icon: Globe },
  { value: 'Heart', label: 'Heart', icon: Heart },
  { value: 'Image', label: 'Image', icon: Image },
  { value: 'Lock', label: 'Security', icon: Lock },
  { value: 'Mail', label: 'Mail', icon: Mail },
  { value: 'Map', label: 'Map', icon: Map },
  { value: 'Monitor', label: 'Monitor', icon: Monitor },
  { value: 'Phone', label: 'Phone', icon: Phone },
  { value: 'PieChart', label: 'Pie Chart', icon: PieChart },
  { value: 'Search', label: 'Search', icon: Search },
  { value: 'Shield', label: 'Shield', icon: Shield },
  { value: 'Star', label: 'Star', icon: Star },
  { value: 'Target', label: 'Target', icon: Target },
  { value: 'Wrench', label: 'Tools', icon: Wrench },
  { value: 'Truck', label: 'Delivery', icon: Truck },
  { value: 'User', label: 'Profile', icon: User },
  { value: 'Video', label: 'Video', icon: Video },
  { value: 'Wifi', label: 'Network', icon: Wifi },
  { value: 'Zap', label: 'Lightning', icon: Zap }
];

export function NavigationEditor({ navigationItems = [], onSave }: NavigationEditorProps) {
  const [items, setItems] = useState<NavigationItem[]>(
    navigationItems.length > 0 ? navigationItems : [
      { id: 'home', label: 'Home', icon: 'Home', href: '/', visible: true, roles: ['partner', 'internal', 'editor'], order: 0 },
      { id: 'documents', label: 'Documents', icon: 'FileText', href: '/documents', visible: true, roles: ['partner', 'internal', 'editor'], order: 1 },
      { id: 'contracts', label: 'Contracts', icon: 'Folder', href: '/contracts', visible: true, roles: ['partner', 'internal', 'editor'], order: 2 },
      { id: 'performance', label: 'Performance', icon: 'BarChart3', href: '/performance', visible: true, roles: ['internal', 'editor'], order: 3 },
      { id: 'partners', label: 'Partners', icon: 'Users', href: '/partners', visible: true, roles: ['internal', 'editor'], order: 4 },
      { id: 'support', label: 'Support', icon: 'MessageSquare', href: '/support', visible: true, roles: ['partner', 'internal', 'editor'], order: 5 }
    ]
  );
  
  const [editingItem, setEditingItem] = useState<string | null>(null);

  const addNewItem = () => {
    const newItem: NavigationItem = {
      id: `nav-${Date.now()}`,
      label: 'New Item',
      icon: 'FileText',
      href: '/new-item',
      visible: true,
      roles: ['partner', 'internal', 'editor'],
      order: items.length
    };
    setItems([...items, newItem]);
    setEditingItem(newItem.id);
  };

  const updateItem = (id: string, updates: Partial<NavigationItem>) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, ...updates } : item
    ));
  };

  const deleteItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
    setEditingItem(null);
  };

  const moveItem = (id: string, direction: 'up' | 'down') => {
    const index = items.findIndex(item => item.id === id);
    if (direction === 'up' && index > 0) {
      const newItems = [...items];
      [newItems[index], newItems[index - 1]] = [newItems[index - 1], newItems[index]];
      newItems.forEach((item, idx) => item.order = idx);
      setItems(newItems);
    } else if (direction === 'down' && index < items.length - 1) {
      const newItems = [...items];
      [newItems[index], newItems[index + 1]] = [newItems[index + 1], newItems[index]];
      newItems.forEach((item, idx) => item.order = idx);
      setItems(newItems);
    }
  };

  const handleSave = () => {
    onSave(items);
  };

  const getIcon = (iconName: string) => {
    const iconOption = iconOptions.find(opt => opt.value === iconName);
    return iconOption ? iconOption.icon : FileText;
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span style={{ color: '#4a7c59' }}>Navigation Editor</span>
          <div className="flex space-x-2">
            <Button 
              onClick={addNewItem} 
              size="sm"
              style={{ backgroundColor: '#4a7c59', color: 'white' }}
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Item
            </Button>
            <Button 
              onClick={handleSave} 
              size="sm" 
              variant="outline"
              style={{ borderColor: '#4a7c59', color: '#4a7c59' }}
            >
              Save Navigation
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="text-sm text-gray-600 mb-4">
          Configure the main navigation menu. Items can be shown/hidden based on user roles.
        </div>
        
        {items.map((item, index) => (
          <div
            key={item.id}
            className={`border rounded-lg p-4 ${editingItem === item.id ? 'border-green-300 bg-green-50' : 'border-gray-200'}`}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3 flex-1">
                <div className="flex flex-col space-y-1">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => moveItem(item.id, 'up')}
                    disabled={index === 0}
                    className="h-6 w-6 p-0"
                  >
                    ↑
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => moveItem(item.id, 'down')}
                    disabled={index === items.length - 1}
                    className="h-6 w-6 p-0"
                  >
                    ↓
                  </Button>
                </div>
                
                <div className="flex items-center space-x-2">
                  <div className="p-2 rounded-lg" style={{ backgroundColor: '#f1f8e9', color: '#4a7c59' }}>
                    {React.createElement(getIcon(item.icon), { className: 'w-4 h-4' })}
                  </div>
                  <div>
                    <div className="font-medium">{item.label}</div>
                    <div className="text-sm text-gray-500">{item.href}</div>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-1">
                  {item.roles.map(role => (
                    <Badge key={role} variant="secondary" className="text-xs">
                      {role}
                    </Badge>
                  ))}
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <Badge variant={item.visible ? 'default' : 'secondary'}>
                  {item.visible ? 'Visible' : 'Hidden'}
                </Badge>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setEditingItem(editingItem === item.id ? null : item.id)}
                >
                  <Edit3 className="w-3 h-3" />
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => deleteItem(item.id)}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 className="w-3 h-3" />
                </Button>
              </div>
            </div>
            
            {editingItem === item.id && (
              <div className="mt-4 pt-4 border-t border-green-200 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor={`label-${item.id}`}>Label</Label>
                    <Input
                      id={`label-${item.id}`}
                      value={item.label}
                      onChange={(e) => updateItem(item.id, { label: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor={`href-${item.id}`}>URL/Path</Label>
                    <Input
                      id={`href-${item.id}`}
                      value={item.href}
                      onChange={(e) => updateItem(item.id, { href: e.target.value })}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor={`icon-${item.id}`}>Icon</Label>
                    <Select
                      value={item.icon}
                      onValueChange={(value) => updateItem(item.id, { icon: value })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent className="h-60">
                        {iconOptions.map(option => (
                          <SelectItem key={option.value} value={option.value}>
                            <div className="flex items-center space-x-2">
                              {React.createElement(option.icon, { className: 'w-4 h-4' })}
                              <span>{option.label}</span>
                            </div>
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label>Visibility</Label>
                    <div className="flex items-center space-x-4 mt-2">
                      <label className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={item.visible}
                          onChange={(e) => updateItem(item.id, { visible: e.target.checked })}
                          className="rounded"
                        />
                        <span className="text-sm">Show in navigation</span>
                      </label>
                    </div>
                  </div>
                </div>
                
                <div>
                  <Label>User Roles</Label>
                  <div className="flex items-center space-x-4 mt-2">
                    {(['partner', 'internal', 'editor'] as const).map(role => (
                      <label key={role} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          checked={item.roles.includes(role)}
                          onChange={(e) => {
                            const newRoles = e.target.checked
                              ? [...item.roles, role]
                              : item.roles.filter(r => r !== role);
                            updateItem(item.id, { roles: newRoles });
                          }}
                          className="rounded"
                        />
                        <span className="text-sm capitalize">{role}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
        
        {items.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            <Layout className="w-12 h-12 mx-auto mb-4 text-gray-400" />
            <p>No navigation items yet. Click "Add Item" to get started.</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}