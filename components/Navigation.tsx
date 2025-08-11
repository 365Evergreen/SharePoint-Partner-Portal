import React from 'react';
import { 
  Home, 
  FileText, 
  Workflow, 
  BarChart, 
  MessageSquare, 
  Folder,
  User,
  Building
} from 'lucide-react';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  userRole: 'partner' | 'internal';
}

export function Navigation({ activeTab, onTabChange, userRole }: NavigationProps) {
  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, roles: ['partner', 'internal'] },
    { id: 'documents', label: 'Documents', icon: FileText, roles: ['partner', 'internal'] },
    { id: 'contracts', label: 'Contracts', icon: Workflow, roles: ['partner', 'internal'] },
    { id: 'performance', label: 'Performance', icon: BarChart, roles: ['partner', 'internal'] },
    { id: 'content', label: 'Content', icon: Folder, roles: ['partner', 'internal'] },
    { id: 'support', label: 'Support', icon: MessageSquare, roles: ['partner', 'internal'] },
  ];

  const visibleItems = navigationItems.filter(item => item.roles.includes(userRole));

  return (
    <nav className="w-64 bg-white border-r border-gray-200 h-screen sticky top-16">
      <div className="p-4">
        <div className="mb-6">
          <div className="flex items-center space-x-2 p-2 bg-gray-50 rounded-lg">
            {userRole === 'partner' ? <Building className="w-4 h-4 text-gray-600" /> : <User className="w-4 h-4 text-gray-600" />}
            <span className="text-sm font-medium text-gray-700">
              {userRole === 'partner' ? 'Partner Portal' : 'Internal Dashboard'}
            </span>
          </div>
        </div>
        
        <ul className="space-y-1">
          {visibleItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            
            return (
              <li key={item.id}>
                <button
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    isActive
                      ? 'bg-blue-50 text-blue-700 border-l-4 border-blue-600'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  <Icon className={`w-5 h-5 ${isActive ? 'text-blue-600' : 'text-gray-500'}`} />
                  <span className={`font-medium ${isActive ? 'text-blue-700' : ''}`}>
                    {item.label}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}