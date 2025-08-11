// Mock data provider for development environment
// This component provides sample data when SharePoint integration is not available

import React, { createContext, useContext, useState, useEffect } from 'react';

interface MockDataContextType {
  user: any;
  documents: any[];
  performanceMetrics: any;
  isAuthenticated: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  loading: boolean;
}

const MockDataContext = createContext<MockDataContextType | null>(null);

// Sample data for development
const mockUser = {
  displayName: 'Demo Partner User',
  name: 'Demo Partner User',
  username: 'demo.partner@example.com',
  homeAccountId: 'mock-user-id-123'
};

const mockDocuments = [
  {
    id: '1',
    name: 'Contract_Amendment_2024.pdf',
    size: 245760,
    lastModified: '2024-01-15T10:30:00Z',
    downloadUrl: 'https://example.com/download/1',
    webUrl: 'https://example.com/view/1',
    createdBy: 'John Smith'
  },
  {
    id: '2',
    name: 'Performance_Report_Q1.xlsx',
    size: 87340,
    lastModified: '2024-01-10T14:22:00Z',
    downloadUrl: 'https://example.com/download/2',
    webUrl: 'https://example.com/view/2',
    createdBy: 'Sarah Johnson'
  },
  {
    id: '3',
    name: 'Project_Proposal_Update.docx',
    size: 156420,
    lastModified: '2024-01-08T09:15:00Z',
    downloadUrl: 'https://example.com/download/3',
    webUrl: 'https://example.com/view/3',
    createdBy: 'Demo Partner User'
  }
];

const mockPerformanceMetrics = {
  totalContracts: 12,
  averageScore: 87.5,
  completedTasks: 28,
  pendingTasks: 5
};

export const MockDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(false);

  const signIn = async () => {
    setLoading(true);
    // Simulate authentication delay
    setTimeout(() => {
      setIsAuthenticated(true);
      setLoading(false);
    }, 1500);
  };

  const signOut = async () => {
    setIsAuthenticated(false);
  };

  const value: MockDataContextType = {
    user: isAuthenticated ? mockUser : null,
    documents: isAuthenticated ? mockDocuments : [],
    performanceMetrics: isAuthenticated ? mockPerformanceMetrics : null,
    isAuthenticated,
    signIn,
    signOut,
    loading
  };

  return (
    <MockDataContext.Provider value={value}>
      {children}
    </MockDataContext.Provider>
  );
};

export const useMockData = () => {
  const context = useContext(MockDataContext);
  if (!context) {
    throw new Error('useMockData must be used within MockDataProvider');
  }
  return context;
};

// Mock authentication wrapper for development
export const MockAuthWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isAuthenticated, loading, signIn, signOut } = useMockData();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f1f8e9' }}>
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-200 border-t-green-600 rounded-full animate-spin mx-auto mb-4"></div>
          <h3 className="text-lg font-semibold mb-2">Connecting to Demo Environment</h3>
          <p className="text-sm text-gray-600">Loading sample data...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f1f8e9' }}>
        <div className="bg-white rounded-lg shadow-lg p-8 max-w-md w-full mx-4">
          <div className="text-center">
            <div className="w-20 h-20 rounded-xl flex items-center justify-center mb-6 mx-auto" 
                 style={{ background: 'linear-gradient(135deg, #4a7c59 0%, #3e6b4a 100%)' }}>
              <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ backgroundColor: '#4a7c59' }}>
                  <div className="w-4 h-4 bg-white rounded-sm"></div>
                </div>
              </div>
            </div>
            
            <h2 className="text-2xl font-bold mb-2" style={{ color: '#4a7c59' }}>
              Demo Partner Portal
            </h2>
            <p className="text-gray-600 mb-6">
              Experience the Partner Portal with sample data
            </p>
            
            <button
              onClick={signIn}
              className="w-full py-3 px-4 rounded-lg text-white font-semibold transition-colors"
              style={{ backgroundColor: '#4a7c59' }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3e6b4a'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4a7c59'}
            >
              Access Demo Environment
            </button>
            
            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-700">
                <strong>Demo Mode:</strong> This is a demonstration version with sample data. 
                In production, this would integrate with your SharePoint environment.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Demo user info bar */}
      <div className="bg-yellow-50 border-b border-yellow-200 px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center bg-yellow-500">
              <span className="text-white text-sm font-semibold">D</span>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">
                Demo Mode: {user?.displayName}
              </p>
              <p className="text-xs text-gray-600">{user?.username}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <span className="text-xs bg-yellow-200 text-yellow-800 px-2 py-1 rounded">
              Sample Data
            </span>
            <button
              onClick={signOut}
              className="text-xs text-gray-600 hover:text-gray-800"
            >
              Exit Demo
            </button>
          </div>
        </div>
      </div>
      {children}
    </div>
  );
};