import React, { useState } from 'react';
import { SharePointHeader } from './components/SharePointHeader';
import { CommunicationSiteLanding } from './components/CommunicationSiteLanding';
import { PartnerDashboard } from './components/PartnerDashboard';
import { DocumentSubmissionPortal } from './components/DocumentSubmissionPortal';
import { ProcurementWorkflowTracker } from './components/ProcurementWorkflowTracker';
import { PartnerPerformanceMetrics } from './components/PartnerPerformanceMetrics';
import { SecureQAChatInterface } from './components/SecureQAChatInterface';
import { B2BPartnerChatInterface } from './components/B2BPartnerChatInterfaceMobile';
import { PartnerTeamCalendar } from './components/PartnerTeamCalendar';
import { SearchFilter } from './components/SearchFilter';
import { AnnouncementsAlerts } from './components/AnnouncementsAlerts';
import { DynamicContentAggregator } from './components/DynamicContentAggregator';
import { PageManager } from './components/PageManager';
import { PageEditor } from './components/PageEditor';
import { SharePointDocumentLibraryDemo } from './components/SharePointDocumentLibraryDemo';
import { AuthenticationWrapper } from './components/AuthenticationWrapper';
import { AuthProvider } from './hooks/useSharePointAuth';
import { MockDataProvider, MockAuthWrapper } from './components/MockDataProvider';
import { environmentConfig, validateEnvironmentConfig, isDevelopment } from './config/environment';

interface Page {
  id: string;
  title: string;
  slug: string;
  description: string;
  status: 'draft' | 'published' | 'archived';
  visibility: 'public' | 'internal' | 'partners';
  author: string;
  createdAt: string;
  updatedAt: string;
  template: string;
  components: any[];
}

export default function App() {
  const [activeView, setActiveView] = useState('home');
  const [userRole, setUserRole] = useState<'partner' | 'internal' | 'editor'>('editor');
  const [editingPage, setEditingPage] = useState<Page | null>(null);
  const [viewingPage, setViewingPage] = useState<Page | null>(null);
  
  // Check if we should use mock data (development mode or invalid config)
  const useMockData = isDevelopment() || !validateEnvironmentConfig();

  // Load custom navigation from localStorage
  const getCustomNavigation = () => {
    try {
      const saved = localStorage.getItem('customNavigation');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  };

  const [customNavigation] = useState(getCustomNavigation());

  const handleEditPage = (page: Page) => {
    setEditingPage(page);
  };

  const handleViewPage = (page: Page) => {
    setViewingPage(page);
  };

  const handleSavePage = (page: Page) => {
    // In a real implementation, this would save to SharePoint
    console.log('Saving page:', page);
    setEditingPage(null);
    // You could also update a pages state here if you were managing it in App
  };

  const handleBackFromEditor = () => {
    setEditingPage(null);
    setViewingPage(null);
  };

  // If we're editing a page, show the page editor
  if (editingPage) {
    return (
      <PageEditor
        page={editingPage}
        onSave={handleSavePage}
        onBack={handleBackFromEditor}
      />
    );
  }

  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return (
          <div>
            {/* Hero Section at the very top */}
            <CommunicationSiteLanding userRole={userRole} onNavigate={setActiveView} />
          </div>
        );
      case 'pages':
        return (
          <div className="space-y-8 pt-8">
            <PageManager 
              userRole={userRole} 
              onEditPage={handleEditPage}
              onViewPage={handleViewPage}
            />
          </div>
        );
      case 'documents':
        return (
          <div className="space-y-8 pt-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Documents</h1>
              <p className="text-gray-600">Manage your contract documents and submissions.</p>
            </div>
            <DocumentSubmissionPortal userRole={userRole} />
            <SearchFilter userRole={userRole} />
          </div>
        );
      case 'contracts':
        return (
          <div className="space-y-8 pt-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Contracts</h1>
              <p className="text-gray-600">Track procurement workflows and contract status.</p>
            </div>
            <ProcurementWorkflowTracker userRole={userRole} />
          </div>
        );
      case 'performance':
        return (
          <div className="space-y-8 pt-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Performance</h1>
              <p className="text-gray-600">Monitor KPIs and performance metrics.</p>
            </div>
            <PartnerPerformanceMetrics userRole={userRole} />
          </div>
        );
      case 'partners':
        return (
          <div className="space-y-8 pt-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">
                {userRole === 'internal' || userRole === 'editor' ? 'Partner Management' : 'Partnership Dashboard'}
              </h1>
              <p className="text-gray-600">
                {userRole === 'internal' || userRole === 'editor'
                  ? 'Manage partner relationships and performance.'
                  : 'View your partnership details and status.'
                }
              </p>
            </div>
            <PartnerDashboard userRole={userRole} />
            <DynamicContentAggregator userRole={userRole} />
          </div>
        );
      case 'support':
        return (
          <div className="space-y-8 pt-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Messages & Communication</h1>
              <p className="text-gray-600">Secure messaging, document sharing, and support channels between partners and employees.</p>
            </div>
            <B2BPartnerChatInterface 
              userRole={userRole === 'partner' ? 'partner' : 'employee'} 
              userId={userRole === 'partner' ? 'current-partner-id' : 'current-employee-id'}
              userName={userRole === 'partner' ? 'Current Partner User' : 'Current Employee User'}
              partnerOrganization={userRole === 'partner' ? 'Current Partner Organization' : undefined}
              department={userRole === 'internal' || userRole === 'editor' ? 'Current Department' : undefined}
            />
          </div>
        );
      case 'calendar':
        return (
          <div className="space-y-8 pt-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 mb-2">Team Calendar</h1>
              <p className="text-gray-600">Shared calendar view showing team events, meetings, and important dates.</p>
            </div>
            <PartnerTeamCalendar 
              userRole={userRole === 'partner' ? 'partner' : 'employee'}
              teamSiteId="partner-portal-team-site"
              userId={userRole === 'partner' ? 'current-partner-id' : 'current-employee-id'}
              userName={userRole === 'partner' ? 'Current Partner User' : 'Current Employee User'}
            />
          </div>
        );
      case 'sharepoint-library':
        return (
          <div className="space-y-8 pt-8">
            <SharePointDocumentLibraryDemo userRole={userRole} />
          </div>
        );
      default:
        return (
          <div>
            <CommunicationSiteLanding userRole={userRole} onNavigate={setActiveView} />
          </div>
        );
    }
  };

  // Render appropriate authentication wrapper based on environment
  const renderApp = () => (
    <div className="min-h-screen bg-gray-100">
      {/* SharePoint Header */}
      <SharePointHeader
        activeView={activeView}
        onViewChange={setActiveView}
        userRole={userRole}
        onRoleChange={setUserRole}
        customNavigation={customNavigation}
      />

      {/* Announcements/Alerts Banner - only show when not on home */}
      {activeView !== 'home' && <AnnouncementsAlerts userRole={userRole} />}

      {/* Main Content - hero section goes to very top for home page */}
      {activeView === 'home' ? (
        <div className="w-full">
          {renderContent()}
        </div>
      ) : (
        <main className="max-w-7xl mx-auto px-4 py-8">
          {renderContent()}
        </main>
      )}
    </div>
  );

  if (useMockData) {
    return (
      <MockDataProvider>
        <MockAuthWrapper>
          {renderApp()}
        </MockAuthWrapper>
      </MockDataProvider>
    );
  }

  return (
    <AuthProvider>
      <AuthenticationWrapper>
        {renderApp()}
      </AuthenticationWrapper>
    </AuthProvider>
  );
}