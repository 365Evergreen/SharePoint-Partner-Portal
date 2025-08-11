import React, { useState } from 'react';
import { Alert, AlertDescription } from './ui/alert';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { X, AlertTriangle, Info, CheckCircle, Clock } from 'lucide-react';

interface AnnouncementsAlertsProps {
  userRole: 'partner' | 'internal';
}

export function AnnouncementsAlerts({ userRole }: AnnouncementsAlertsProps) {
  // Mock alerts data - in real implementation, this would come from SharePoint lists
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      title: 'System Maintenance Scheduled',
      message: 'The Partner Portal will be unavailable on Sunday 12th August from 2:00 AM to 4:00 AM AEST.',
      type: 'info' as const,
      urgency: 'medium' as const,
      audience: ['partner', 'internal'],
      dismissible: true,
      expiryDate: '2025-08-15'
    },
    {
      id: 2,
      title: 'Monthly Report Submission Due',
      message: 'Monthly performance reports are due by 5:00 PM tomorrow. Please ensure all documentation is complete.',
      type: 'warning' as const,
      urgency: 'high' as const,
      audience: ['partner'],
      dismissible: true,
      expiryDate: '2025-08-12'
    },
    {
      id: 3,
      title: 'New Contract Templates Available',
      message: 'Updated contract templates are now available in the Documents section. Please use the latest versions.',
      type: 'success' as const,
      urgency: 'low' as const,
      audience: ['partner', 'internal'],
      dismissible: true,
      expiryDate: '2025-08-20'
    }
  ]);

  const getAlertIcon = (type: string) => {
    switch (type) {
      case 'warning': return <AlertTriangle className="h-4 w-4" />;
      case 'success': return <CheckCircle className="h-4 w-4" />;
      case 'error': return <AlertTriangle className="h-4 w-4" />;
      default: return <Info className="h-4 w-4" />;
    }
  };

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'default';
    }
  };

  const dismissAlert = (id: number) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  // Filter alerts based on user role and expiry
  const visibleAlerts = alerts.filter(alert => {
    const isExpired = new Date(alert.expiryDate) < new Date();
    const hasAccess = alert.audience.includes(userRole);
    return !isExpired && hasAccess;
  });

  if (visibleAlerts.length === 0) {
    return null;
  }

  return (
    <div className="p-4" style={{ backgroundColor: '#f1f8e9' }}>
      <div className="max-w-7xl mx-auto space-y-3">
        {visibleAlerts.map((alert) => (
          <Alert 
            key={alert.id} 
            variant={alert.type === 'warning' ? 'destructive' : 'default'}
            className="border-green-200"
          >
            <div className="flex items-start justify-between w-full">
              <div className="flex items-start space-x-2">
                {getAlertIcon(alert.type)}
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <span className="font-medium" style={{ color: '#4a7c59' }}>{alert.title}</span>
                    <Badge 
                      variant={getUrgencyColor(alert.urgency)} 
                      className="text-xs"
                      style={{ 
                        backgroundColor: alert.urgency === 'high' ? '#4a7c59' : alert.urgency === 'medium' ? '#8bc34a' : '#9e9e9e',
                        color: 'white'
                      }}
                    >
                      {alert.urgency.toUpperCase()}
                    </Badge>
                  </div>
                  <AlertDescription className="text-sm text-gray-700">
                    {alert.message}
                  </AlertDescription>
                </div>
              </div>
              
              {alert.dismissible && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => dismissAlert(alert.id)}
                  className="h-6 w-6 p-0 hover:bg-green-100"
                  style={{ color: '#4a7c59' }}
                >
                  <X className="h-3 w-3" />
                </Button>
              )}
            </div>
          </Alert>
        ))}
      </div>
    </div>
  );
}