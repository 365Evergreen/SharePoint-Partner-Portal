import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  DollarSign,
  FileText,
  Users
} from 'lucide-react';

interface PartnerDashboardProps {
  userRole: 'partner' | 'internal';
}

export function PartnerDashboard({ userRole }: PartnerDashboardProps) {
  // Mock data - in real implementation, this would come from SharePoint lists
  const mockPartnerData = {
    contractValue: '$2,450,000',
    performanceScore: 87,
    pendingActions: 3,
    completedTasks: 24,
    documentsSubmitted: 15,
    responseTime: '2.3 days'
  };

  const mockInternalData = {
    totalPartners: 16,
    totalContractValue: '$42,750,000',
    averagePerformance: 83,
    pendingApprovals: 12,
    activeContracts: 24,
    monthlyPayments: '$3,200,000'
  };

  const recentActivities = [
    { id: 1, type: 'document', action: 'Monthly Report submitted', time: '2 hours ago', status: 'success' },
    { id: 2, type: 'contract', action: 'Contract amendment approved', time: '1 day ago', status: 'success' },
    { id: 3, type: 'payment', action: 'Invoice pending review', time: '2 days ago', status: 'pending' },
    { id: 4, type: 'performance', action: 'Performance review scheduled', time: '3 days ago', status: 'info' },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'pending': return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'error': return <AlertCircle className="w-4 h-4 text-red-600" />;
      default: return <Clock className="w-4 h-4 text-blue-600" />;
    }
  };

  if (userRole === 'partner') {
    return (
      <div className="space-y-6">
        <div>
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">Dashboard</h2>
          <p className="text-gray-600">Welcome back! Here's your contract overview and recent activity.</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Contract Value</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockPartnerData.contractValue}</div>
              <p className="text-xs text-muted-foreground">
                <TrendingUp className="inline w-3 h-3 mr-1" />
                +5.2% from last period
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Performance Score</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockPartnerData.performanceScore}%</div>
              <Progress value={mockPartnerData.performanceScore} className="mt-2" />
              <p className="text-xs text-muted-foreground mt-1">
                Above target (85%)
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Actions</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockPartnerData.pendingActions}</div>
              <p className="text-xs text-muted-foreground">
                2 documents, 1 approval
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Response Time</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{mockPartnerData.responseTime}</div>
              <p className="text-xs text-muted-foreground">
                <TrendingDown className="inline w-3 h-3 mr-1 text-green-600" />
                -0.5 days improvement
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    {getStatusIcon(activity.status)}
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900">{activity.action}</p>
                      <p className="text-xs text-gray-500">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <button className="w-full flex items-center space-x-2 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors">
                  <FileText className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-700">Submit Monthly Report</span>
                </button>
                <button className="w-full flex items-center space-x-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <DollarSign className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">Request Payment</span>
                </button>
                <button className="w-full flex items-center space-x-2 p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition-colors">
                  <Users className="w-4 h-4 text-gray-600" />
                  <span className="text-sm font-medium text-gray-700">Contact Support</span>
                </button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Internal user dashboard
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold text-gray-900 mb-2">Internal Dashboard</h2>
        <p className="text-gray-600">System overview and partner management.</p>
      </div>

      {/* System Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Partners</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockInternalData.totalPartners}</div>
            <p className="text-xs text-muted-foreground">Active delivery partners</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Contract Value</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockInternalData.totalContractValue}</div>
            <p className="text-xs text-muted-foreground">Across all partnerships</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Average Performance</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockInternalData.averagePerformance}%</div>
            <Progress value={mockInternalData.averagePerformance} className="mt-2" />
          </CardContent>
        </Card>
      </div>

      {/* Partner Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Partner Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 5 }, (_, i) => (
              <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                    <span className="text-xs font-medium text-blue-700">P{i + 1}</span>
                  </div>
                  <div>
                    <p className="font-medium">Partner {i + 1}</p>
                    <p className="text-sm text-gray-500">Contract #{1000 + i}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <Badge variant={i < 3 ? 'default' : 'secondary'}>
                    {i < 3 ? 'Active' : 'Review'}
                  </Badge>
                  <span className="text-sm font-medium">{85 + i}%</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}