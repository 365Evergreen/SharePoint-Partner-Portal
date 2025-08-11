// React Hook for SharePoint Authentication
import { useState, useEffect, createContext, useContext } from 'react';
import { sharePointService } from '../services/sharepoint-api';

interface AuthContextType {
  user: any | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  error: string | null;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<any | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    initializeAuth();
  }, []);

  const initializeAuth = async () => {
    try {
      setIsLoading(true);
      setError(null);
      
      await sharePointService.initialize();
      
      if (sharePointService.isAuthenticated()) {
        setUser(sharePointService.getCurrentUser());
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setIsLoading(false);
    }
  };

  const signIn = async () => {
    try {
      setError(null);
      setIsLoading(true);
      
      await sharePointService.signIn();
      setUser(sharePointService.getCurrentUser());
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign in failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setError(null);
      await sharePointService.signOut();
      setUser(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign out failed');
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: sharePointService.isAuthenticated(),
    isLoading,
    signIn,
    signOut,
    error
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useSharePointAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useSharePointAuth must be used within an AuthProvider');
  }
  return context;
};

// Hook for fetching user-specific data
export const useUserData = () => {
  const { user, isAuthenticated } = useSharePointAuth();
  const [userData, setUserData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isAuthenticated && user) {
      fetchUserData();
    }
  }, [isAuthenticated, user]);

  const fetchUserData = async () => {
    if (!isAuthenticated) return;

    try {
      setLoading(true);
      
      // Get user's accessible sites
      const accessibleSites = await sharePointService.getUserAccessibleSites();
      
      // Get user's documents from their primary site
      const documents = accessibleSites.length > 0 
        ? await sharePointService.getUserDocuments(accessibleSites[0])
        : [];

      // Get performance metrics if user is a partner
      const partnerName = user?.displayName || user?.name;
      const performanceMetrics = await sharePointService.getPerformanceMetrics(partnerName);

      setUserData({
        accessibleSites,
        documents,
        performanceMetrics,
        profile: {
          displayName: user.displayName || user.name,
          email: user.username,
          id: user.homeAccountId
        }
      });
    } catch (error) {
      console.error('Error fetching user data:', error);
    } finally {
      setLoading(false);
    }
  };

  return { userData, loading, refetch: fetchUserData };
};