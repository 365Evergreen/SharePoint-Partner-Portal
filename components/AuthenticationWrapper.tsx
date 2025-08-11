// Authentication wrapper component for Azure AD B2B
import React from 'react';
import { useSharePointAuth } from '../hooks/useSharePointAuth';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Loader2, Shield, Globe, Users, Lock } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AuthenticationWrapperProps {
  children: React.ReactNode;
}

export function AuthenticationWrapper({ children }: AuthenticationWrapperProps) {
  const { user, isAuthenticated, isLoading, signIn, signOut, error } = useSharePointAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ backgroundColor: '#f1f8e9' }}>
        <Card className="w-full max-w-md">
          <CardContent className="flex flex-col items-center justify-center p-8">
            <Loader2 className="w-8 h-8 animate-spin mb-4" style={{ color: '#4a7c59' }} />
            <h3 className="text-lg font-semibold mb-2">Connecting to Partner Portal</h3>
            <p className="text-sm text-gray-600 text-center">
              Initializing secure connection to SharePoint services...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen" style={{ background: 'linear-gradient(135deg, #4a7c59 0%, #3e6b4a 50%, #2d5a3a 100%)' }}>
        {/* Background overlay */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1560472354-b33ff0c44a43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWN1cmUlMjBidXNpbmVzcyUyMG9mZmljZXxlbnwxfHx8fDE3NTQ4MTQzNTR8MA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Secure business office"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="relative flex items-center justify-center min-h-screen p-4">
          <Card className="w-full max-w-lg bg-white/95 backdrop-blur-sm border-0 shadow-2xl">
            <CardHeader className="text-center pb-6">
              {/* Logo and branding */}
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-xl flex items-center justify-center shadow-lg" style={{ background: 'linear-gradient(135deg, #4a7c59 0%, #3e6b4a 100%)' }}>
                  <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center">
                    <div className="w-8 h-8 rounded-md flex items-center justify-center" style={{ backgroundColor: '#4a7c59' }}>
                      <div className="w-4 h-4 bg-white rounded-sm"></div>
                    </div>
                  </div>
                </div>
              </div>

              <CardTitle className="text-2xl font-bold mb-2" style={{ color: '#4a7c59' }}>
                Partner Portal Access
              </CardTitle>
              <p className="text-gray-600">
                Secure authentication required to access your partnership resources
              </p>
            </CardHeader>

            <CardContent className="space-y-6">
              {error && (
                <div className="p-4 rounded-lg bg-red-50 border border-red-200">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              )}

              {/* Security features */}
              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#f1f8e9' }}>
                  <Shield className="w-6 h-6 mx-auto mb-2" style={{ color: '#4a7c59' }} />
                  <p className="text-sm font-medium" style={{ color: '#4a7c59' }}>Azure AD B2B</p>
                  <p className="text-xs text-gray-600">Enterprise Security</p>
                </div>
                <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#f1f8e9' }}>
                  <Lock className="w-6 h-6 mx-auto mb-2" style={{ color: '#4a7c59' }} />
                  <p className="text-sm font-medium" style={{ color: '#4a7c59' }}>Role-Based Access</p>
                  <p className="text-xs text-gray-600">Personalized Content</p>
                </div>
              </div>

              {/* Sign in button */}
              <Button
                onClick={signIn}
                size="lg"
                className="w-full py-3 text-white font-semibold"
                style={{ backgroundColor: '#4a7c59' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#3e6b4a'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#4a7c59'}
              >
                <Globe className="w-5 h-5 mr-2" />
                Sign in with Microsoft
              </Button>

              {/* Information about access */}
              <div className="border-t pt-4">
                <h4 className="font-medium mb-3 text-gray-800">What you'll get access to:</h4>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li className="flex items-center">
                    <div className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: '#4a7c59' }}></div>
                    Your contract documents and submissions
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: '#4a7c59' }}></div>
                    Performance metrics and analytics
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: '#4a7c59' }}></div>
                    Secure messaging with your account team
                  </li>
                  <li className="flex items-center">
                    <div className="w-2 h-2 rounded-full mr-3" style={{ backgroundColor: '#4a7c59' }}></div>
                    Real-time workflow tracking
                  </li>
                </ul>
              </div>

              {/* Privacy notice */}
              <div className="text-xs text-gray-500 text-center">
                <p>
                  By signing in, you agree to our terms of service and privacy policy. 
                  Your data is protected by enterprise-grade security.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // User is authenticated - show the main application
  return (
    <div>
      {/* User info bar */}
      <div className="bg-green-50 border-b border-green-200 px-4 py-2">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: '#4a7c59' }}>
              <Users className="w-4 h-4 text-white" />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-800">
                Welcome, {user?.displayName || user?.name || 'Partner User'}
              </p>
              <p className="text-xs text-gray-600">{user?.username}</p>
            </div>
          </div>
          <div className="flex items-center space-x-3">
            <Badge variant="secondary" className="text-xs" style={{ backgroundColor: '#e8f5e8', color: '#4a7c59' }}>
              <Shield className="w-3 h-3 mr-1" />
              Authenticated
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={signOut}
              className="text-xs"
            >
              Sign Out
            </Button>
          </div>
        </div>
      </div>

      {/* Main application content */}
      {children}
    </div>
  );
}