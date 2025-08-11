import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  TrendingUp, 
  TrendingDown, 
  Target, 
  Clock, 
  Award, 
  AlertTriangle,
  Download,
  Calendar,
  BarChart3
} from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from 'recharts';

interface PartnerPerformanceMetricsProps {
  userRole: 'partner' | 'internal';
}

export function PartnerPerformanceMetrics({ userRole }: PartnerPerformanceMetricsProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('6months');
  const [selectedPartner, setSelectedPartner] = useState('all');

  // Mock performance data
  const performanceData = [
    { month: 'Mar', delivery: 92, quality: 88, compliance: 95 },
    { month: 'Apr', delivery: 87, quality: 91, compliance: 92 },
    { month: 'May', delivery: 94, quality: 89, compliance: 97 },
    { month: 'Jun', delivery: 89, quality: 93, compliance: 94 },
    { month: 'Jul', delivery: 96, quality: 87, compliance: 98 },
    { month: 'Aug', delivery: 91, quality: 94, compliance: 96 }
  ];

  const complianceData = [
    { name: 'On Time', value: 87, color: '#10b981' },
    { name: 'Delayed', value: 10, color: '#f59e0b' },
    { name: 'Overdue', value: 3, color: '#ef4444' }
  ];

  const keyMetrics = {
    overallScore: 89,
    deliveryTimeliness: 91,
    qualityRating: 87,
    complianceScore: 95,
    customerSatisfaction: 4.2,
    contractValue: '$2,450,000',
    completedTasks: 147,
    pendingTasks: 8
  };

  const partnerComparison = [
    { partner: 'TechCorp Solutions', score: 92, trend: 'up' },
    { partner: 'DataFlow Systems', score: 89, trend: 'up' },
    { partner: 'CloudTech Innovations', score: 85, trend: 'down' },
    { partner: 'SecureNet Partners', score: 91, trend: 'stable' },
    { partner: 'DigitalFlow Corp', score: 87, trend: 'up' }
  ];

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'up': return <TrendingUp className="w-4 h-4 text-green-600" />;
      case 'down': return <TrendingDown className="w-4 h-4 text-red-600" />;
      default: return <Target className="w-4 h-4 text-gray-600" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-yellow-600';
    return 'text-red-600';
  };

  const exportData = () => {
    // Mock export functionality
    console.log('Exporting performance data...');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Performance Metrics</h3>
          <p className="text-gray-600">
            {userRole === 'partner' 
              ? 'Track your performance against contract KPIs and targets.'
              : 'Monitor partner performance across all contracts and deliverables.'
            }
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="3months">Last 3 Months</SelectItem>
              <SelectItem value="6months">Last 6 Months</SelectItem>
              <SelectItem value="12months">Last 12 Months</SelectItem>
              <SelectItem value="ytd">Year to Date</SelectItem>
            </SelectContent>
          </Select>
          
          {userRole === 'internal' && (
            <Select value={selectedPartner} onValueChange={setSelectedPartner}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Select partner" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Partners</SelectItem>
                <SelectItem value="techcorp">TechCorp Solutions</SelectItem>
                <SelectItem value="dataflow">DataFlow Systems</SelectItem>
                <SelectItem value="cloudtech">CloudTech Innovations</SelectItem>
              </SelectContent>
            </Select>
          )}
          
          <Button variant="outline" onClick={exportData}>
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Performance Indicators */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Overall Score</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{keyMetrics.overallScore}%</div>
            <Progress value={keyMetrics.overallScore} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              <TrendingUp className="inline w-3 h-3 mr-1 text-green-600" />
              +2.1% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Delivery Timeliness</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{keyMetrics.deliveryTimeliness}%</div>
            <Progress value={keyMetrics.deliveryTimeliness} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              Target: 90%
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Quality Rating</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{keyMetrics.qualityRating}%</div>
            <Progress value={keyMetrics.qualityRating} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              <TrendingDown className="inline w-3 h-3 mr-1 text-red-600" />
              -1.5% from last period
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Compliance Score</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{keyMetrics.complianceScore}%</div>
            <Progress value={keyMetrics.complianceScore} className="mt-2" />
            <p className="text-xs text-muted-foreground mt-1">
              Excellent compliance
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Performance Trends */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Performance Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis domain={[70, 100]} />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="delivery" 
                  stroke="#3b82f6" 
                  name="Delivery %" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="quality" 
                  stroke="#10b981" 
                  name="Quality %" 
                  strokeWidth={2}
                />
                <Line 
                  type="monotone" 
                  dataKey="compliance" 
                  stroke="#f59e0b" 
                  name="Compliance %" 
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Task Completion Status</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={complianceData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {complianceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Partner Comparison (Internal Users Only) */}
      {userRole === 'internal' && (
        <Card>
          <CardHeader>
            <CardTitle>Partner Performance Comparison</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {partnerComparison.map((partner, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-xs font-medium text-blue-700">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">{partner.partner}</p>
                      <div className="flex items-center space-x-2 mt-1">
                        <Progress value={partner.score} className="w-20" />
                        <span className="text-sm text-gray-600">{partner.score}%</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    {getTrendIcon(partner.trend)}
                    <span className={`font-bold ${getScoreColor(partner.score)}`}>
                      {partner.score}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Performance Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600 mb-1">
                {keyMetrics.contractValue}
              </div>
              <p className="text-sm text-gray-600">Contract Value</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600 mb-1">
                {keyMetrics.completedTasks}
              </div>
              <p className="text-sm text-gray-600">Completed Tasks</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600 mb-1">
                {keyMetrics.pendingTasks}
              </div>
              <p className="text-sm text-gray-600">Pending Tasks</p>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600 mb-1">
                {keyMetrics.customerSatisfaction}/5
              </div>
              <p className="text-sm text-gray-600">Customer Satisfaction</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}