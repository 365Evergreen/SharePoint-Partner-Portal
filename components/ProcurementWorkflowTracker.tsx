import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Progress } from './ui/progress';
import { 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  ArrowRight, 
  User, 
  Calendar,
  DollarSign,
  FileText
} from 'lucide-react';

interface ProcurementWorkflowTrackerProps {
  userRole: 'partner' | 'internal';
}

interface WorkflowItem {
  id: string;
  title: string;
  contractId: string;
  value: string;
  partner: string;
  currentStage: number;
  stages: {
    name: string;
    status: 'completed' | 'active' | 'pending';
    assignee: string;
    dueDate: string;
    completedDate?: string;
  }[];
  priority: 'low' | 'medium' | 'high' | 'urgent';
  createdDate: string;
}

export function ProcurementWorkflowTracker({ userRole }: ProcurementWorkflowTrackerProps) {
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPartner, setFilterPartner] = useState<string>('all');

  // Mock workflow data
  const workflowItems: WorkflowItem[] = [
    {
      id: 'WF-001',
      title: 'Contract Amendment Request',
      contractId: 'CONT-2025-001',
      value: '$450,000',
      partner: 'TechCorp Solutions',
      currentStage: 2,
      stages: [
        {
          name: 'Initial Review',
          status: 'completed',
          assignee: 'Sarah Johnson',
          dueDate: '2025-08-08',
          completedDate: '2025-08-07'
        },
        {
          name: 'Legal Assessment',
          status: 'active',
          assignee: 'Mike Chen',
          dueDate: '2025-08-12'
        },
        {
          name: 'Financial Approval',
          status: 'pending',
          assignee: 'Lisa Wong',
          dueDate: '2025-08-15'
        },
        {
          name: 'Final Approval',
          status: 'pending',
          assignee: 'David Kumar',
          dueDate: '2025-08-18'
        }
      ],
      priority: 'high',
      createdDate: '2025-08-05'
    },
    {
      id: 'WF-002',
      title: 'Monthly Payment Request',
      contractId: 'CONT-2025-002',
      value: '$125,000',
      partner: 'DataFlow Systems',
      currentStage: 3,
      stages: [
        {
          name: 'Document Verification',
          status: 'completed',
          assignee: 'Emma Davis',
          dueDate: '2025-08-06',
          completedDate: '2025-08-05'
        },
        {
          name: 'Performance Review',
          status: 'completed',
          assignee: 'John Smith',
          dueDate: '2025-08-08',
          completedDate: '2025-08-07'
        },
        {
          name: 'Finance Processing',
          status: 'active',
          assignee: 'Maria Garcia',
          dueDate: '2025-08-11'
        },
        {
          name: 'Payment Release',
          status: 'pending',
          assignee: 'Treasury Dept',
          dueDate: '2025-08-13'
        }
      ],
      priority: 'medium',
      createdDate: '2025-08-04'
    },
    {
      id: 'WF-003',
      title: 'Service Extension Request',
      contractId: 'CONT-2025-003',
      value: '$890,000',
      partner: 'CloudTech Innovations',
      currentStage: 1,
      stages: [
        {
          name: 'Business Case Review',
          status: 'active',
          assignee: 'Robert Taylor',
          dueDate: '2025-08-14'
        },
        {
          name: 'Budget Assessment',
          status: 'pending',
          assignee: 'Finance Team',
          dueDate: '2025-08-17'
        },
        {
          name: 'Executive Approval',
          status: 'pending',
          assignee: 'Executive Committee',
          dueDate: '2025-08-20'
        }
      ],
      priority: 'urgent',
      createdDate: '2025-08-09'
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'active': return <Clock className="w-4 h-4 text-blue-600" />;
      case 'pending': return <AlertCircle className="w-4 h-4 text-gray-400" />;
      default: return <Clock className="w-4 h-4 text-gray-400" />;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'destructive';
      case 'high': return 'default';
      case 'medium': return 'secondary';
      case 'low': return 'outline';
      default: return 'secondary';
    }
  };

  const getProgress = (item: WorkflowItem) => {
    const completedStages = item.stages.filter(stage => stage.status === 'completed').length;
    return (completedStages / item.stages.length) * 100;
  };

  const filteredItems = workflowItems.filter(item => {
    const statusMatch = filterStatus === 'all' || 
      (filterStatus === 'active' && item.stages.some(s => s.status === 'active')) ||
      (filterStatus === 'completed' && item.stages.every(s => s.status === 'completed')) ||
      (filterStatus === 'pending' && item.stages.some(s => s.status === 'pending'));
    
    const partnerMatch = filterPartner === 'all' || item.partner === filterPartner;
    
    return statusMatch && partnerMatch;
  });

  const partners = Array.from(new Set(workflowItems.map(item => item.partner)));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">Procurement Workflow Tracker</h3>
          <p className="text-gray-600">Monitor procurement requests and approval processes.</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Workflows</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
            </SelectContent>
          </Select>
          
          {userRole === 'internal' && (
            <Select value={filterPartner} onValueChange={setFilterPartner}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by partner" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Partners</SelectItem>
                {partners.map(partner => (
                  <SelectItem key={partner} value={partner}>{partner}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          )}
        </div>
      </div>

      {/* Workflow Items */}
      <div className="space-y-6">
        {filteredItems.map((item) => (
          <Card key={item.id}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <Badge variant={getPriorityColor(item.priority)}>
                      {item.priority.toUpperCase()}
                    </Badge>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-1">
                      <FileText className="w-4 h-4" />
                      <span>{item.contractId}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <DollarSign className="w-4 h-4" />
                      <span>{item.value}</span>
                    </div>
                    {userRole === 'internal' && (
                      <div className="flex items-center space-x-1">
                        <User className="w-4 h-4" />
                        <span>{item.partner}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-4 h-4" />
                      <span>Created {item.createdDate}</span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm text-gray-600 mb-1">Progress</div>
                  <div className="flex items-center space-x-2">
                    <Progress value={getProgress(item)} className="w-24" />
                    <span className="text-sm font-medium">{Math.round(getProgress(item))}%</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              {/* Workflow Stages */}
              <div className="relative">
                <div className="flex items-center justify-between">
                  {item.stages.map((stage, index) => (
                    <div key={index} className="flex flex-col items-center flex-1">
                      {/* Stage Circle */}
                      <div className={`
                        flex items-center justify-center w-8 h-8 rounded-full border-2 mb-2
                        ${stage.status === 'completed' 
                          ? 'bg-green-100 border-green-600' 
                          : stage.status === 'active'
                          ? 'bg-blue-100 border-blue-600'
                          : 'bg-gray-100 border-gray-300'
                        }
                      `}>
                        {getStatusIcon(stage.status)}
                      </div>
                      
                      {/* Stage Details */}
                      <div className="text-center">
                        <p className={`text-sm font-medium ${
                          stage.status === 'active' ? 'text-blue-700' : 'text-gray-900'
                        }`}>
                          {stage.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">{stage.assignee}</p>
                        <p className="text-xs text-gray-400">
                          Due: {stage.dueDate}
                        </p>
                        {stage.completedDate && (
                          <p className="text-xs text-green-600">
                            Completed: {stage.completedDate}
                          </p>
                        )}
                      </div>
                      
                      {/* Connector Line */}
                      {index < item.stages.length - 1 && (
                        <div className={`
                          absolute top-4 h-0.5 bg-gray-300 z-0
                          ${stage.status === 'completed' ? 'bg-green-600' : ''}
                        `} style={{
                          left: `${((index + 1) / item.stages.length) * 100 - (50 / item.stages.length)}%`,
                          width: `${100 / item.stages.length - 6}%`
                        }} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Action Buttons */}
              <div className="flex justify-end space-x-2 mt-4 pt-4 border-t">
                <Button variant="outline" size="sm">
                  View Details
                </Button>
                {userRole === 'internal' && (
                  <Button size="sm">
                    Update Status
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      
      {filteredItems.length === 0 && (
        <Card>
          <CardContent className="text-center py-8">
            <AlertCircle className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No workflows found</h3>
            <p className="text-gray-600">
              No workflows match your current filters. Try adjusting your search criteria.
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  );
}