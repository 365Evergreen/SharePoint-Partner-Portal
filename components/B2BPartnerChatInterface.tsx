import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Progress } from './ui/progress';
import { Alert, AlertDescription } from './ui/alert';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Send, 
  Paperclip, 
  Search, 
  User, 
  MessageCircle, 
  Clock,
  CheckCircle,
  AlertCircle,
  FileText,
  Image,
  Download,
  X,
  Phone,
  Video,
  MoreVertical,
  Star,
  Archive,
  Users,
  Building,
  Shield,
  Upload,
  File,
  Calendar,
  Filter,
  SortDesc,
  MessageSquare,
  Attachment
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface B2BPartnerChatInterfaceProps {
  userRole: 'partner' | 'employee';
  userId: string;
  userName: string;
  partnerOrganization?: string;
  department?: string;
}

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'partner' | 'employee';
  senderOrganization?: string;
  senderDepartment?: string;
  content: string;
  timestamp: string;
  attachments?: FileAttachment[];
  status: 'sending' | 'sent' | 'delivered' | 'read';
  isEncrypted: boolean;
  priority: 'low' | 'normal' | 'high' | 'urgent';
  replyTo?: string;
}

interface FileAttachment {
  id: string;
  name: string;
  type: string;
  size: number;
  url?: string;
  sharePointId?: string;
  uploadProgress?: number;
  isSecure: boolean;
  scanStatus: 'pending' | 'clean' | 'infected' | 'failed';
}

interface Conversation {
  id: string;
  title: string;
  participants: Participant[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  status: 'open' | 'resolved' | 'escalated' | 'archived';
  priority: 'low' | 'normal' | 'high' | 'urgent';
  category: string;
  tags: string[];
  isSecure: boolean;
  createdAt: string;
  lastActivity: string;
  assignedEmployee?: string;
}

interface Participant {
  id: string;
  name: string;
  role: 'partner' | 'employee';
  organization: string;
  department?: string;
  avatar?: string;
  isOnline: boolean;
  lastSeen?: string;
}

export function B2BPartnerChatInterface({ 
  userRole, 
  userId, 
  userName, 
  partnerOrganization = 'Partner Organization',
  department = 'General'
}: B2BPartnerChatInterfaceProps) {
  const [activeConversation, setActiveConversation] = useState<string>('conv-1');
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterPriority, setFilterPriority] = useState<string>('all');
  const [uploadingFiles, setUploadingFiles] = useState<FileAttachment[]>([]);
  const [showFileDialog, setShowFileDialog] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Mock conversations data
  const conversations: Conversation[] = [
    {
      id: 'conv-1',
      title: 'Contract Amendment Process',
      participants: [
        {
          id: 'john-partner',
          name: 'John Doe',
          role: 'partner',
          organization: 'TechCorp Solutions',
          avatar: '/api/placeholder/32/32',
          isOnline: true
        },
        {
          id: 'sarah-employee',
          name: 'Sarah Johnson',
          role: 'employee',
          organization: 'Government Department',
          department: 'Contracts',
          avatar: '/api/placeholder/32/32',
          isOnline: true
        }
      ],
      lastMessage: 'I\'ve uploaded the revised contract documents for review',
      lastMessageTime: '2 minutes ago',
      unreadCount: userRole === 'partner' ? 0 : 1,
      status: 'open',
      priority: 'high',
      category: 'Contract Management',
      tags: ['contract', 'amendment', 'urgent'],
      isSecure: true,
      createdAt: '2025-08-08',
      lastActivity: '2025-08-10 14:30',
      assignedEmployee: 'sarah-employee'
    },
    {
      id: 'conv-2',
      title: 'Invoice Processing Support',
      participants: [
        {
          id: 'jane-partner',
          name: 'Jane Smith',
          role: 'partner',
          organization: 'DataFlow Inc',
          avatar: '/api/placeholder/32/32',
          isOnline: false,
          lastSeen: '1 hour ago'
        },
        {
          id: 'mike-employee',
          name: 'Mike Chen',
          role: 'employee',
          organization: 'Government Department',
          department: 'Finance',
          avatar: '/api/placeholder/32/32',
          isOnline: true
        }
      ],
      lastMessage: 'Payment has been processed and should reflect in your account within 2-3 business days',
      lastMessageTime: '1 day ago',
      unreadCount: userRole === 'partner' ? 2 : 0,
      status: 'resolved',
      priority: 'normal',
      category: 'Finance',
      tags: ['invoice', 'payment', 'resolved'],
      isSecure: true,
      createdAt: '2025-08-05',
      lastActivity: '2025-08-09 16:45',
      assignedEmployee: 'mike-employee'
    },
    {
      id: 'conv-3',
      title: 'Performance Metrics Q3 Review',
      participants: [
        {
          id: 'bob-partner',
          name: 'Bob Wilson',
          role: 'partner',
          organization: 'InnovateCorp',
          avatar: '/api/placeholder/32/32',
          isOnline: true
        },
        {
          id: 'lisa-employee',
          name: 'Lisa Wong',
          role: 'employee',
          organization: 'Government Department',
          department: 'Performance Management',
          avatar: '/api/placeholder/32/32',
          isOnline: false,
          lastSeen: '3 hours ago'
        }
      ],
      lastMessage: 'I need clarification on the new KPI calculation methodology',
      lastMessageTime: '3 days ago',
      unreadCount: userRole === 'partner' ? 1 : 0,
      status: 'escalated',
      priority: 'high',
      category: 'Performance',
      tags: ['kpi', 'metrics', 'q3'],
      isSecure: true,
      createdAt: '2025-08-01',
      lastActivity: '2025-08-07 10:15',
      assignedEmployee: 'lisa-employee'
    }
  ];

  // Mock messages for active conversation
  const messages: Message[] = [
    {
      id: 'msg-1',
      senderId: 'john-partner',
      senderName: 'John Doe',
      senderRole: 'partner',
      senderOrganization: 'TechCorp Solutions',
      content: 'Hi Sarah, I need to submit an amendment to our current contract. Could you please guide me through the process and let me know what documents are required?',
      timestamp: '2025-08-10 09:15',
      status: 'read',
      isEncrypted: true,
      priority: 'normal'
    },
    {
      id: 'msg-2',
      senderId: 'sarah-employee',
      senderName: 'Sarah Johnson',
      senderRole: 'employee',
      senderOrganization: 'Government Department',
      senderDepartment: 'Contracts',
      content: 'Hello John! I\'d be happy to help you with the contract amendment process. You\'ll need to submit the following documents: 1) Amendment request form, 2) Supporting documentation for the changes, 3) Updated financial projections if applicable.',
      timestamp: '2025-08-10 09:32',
      status: 'read',
      isEncrypted: true,
      priority: 'normal',
      attachments: [
        { 
          id: 'att-1',
          name: 'Contract_Amendment_Form_v2.1.pdf', 
          type: 'application/pdf', 
          size: 251840,
          sharePointId: 'sp-doc-123',
          isSecure: true,
          scanStatus: 'clean'
        }
      ]
    },
    {
      id: 'msg-3',
      senderId: 'john-partner',
      senderName: 'John Doe',
      senderRole: 'partner',
      senderOrganization: 'TechCorp Solutions',
      content: 'Thank you for the form! I have a few questions about section 4.2 regarding scope changes. Also, what\'s the typical processing timeline for amendments?',
      timestamp: '2025-08-10 10:15',
      status: 'read',
      isEncrypted: true,
      priority: 'normal'
    },
    {
      id: 'msg-4',
      senderId: 'sarah-employee',
      senderName: 'Sarah Johnson',
      senderRole: 'employee',
      senderOrganization: 'Government Department',
      senderDepartment: 'Contracts',
      content: 'Great questions! For section 4.2, you need to provide detailed justification for any scope changes and their impact on deliverables. The standard processing time is 10-15 business days from the date we receive all required documentation. I\'ll prioritize your request and keep you updated throughout the process.',
      timestamp: '2025-08-10 10:28',
      status: 'delivered',
      isEncrypted: true,
      priority: 'normal'
    },
    {
      id: 'msg-5',
      senderId: 'john-partner',
      senderName: 'John Doe',
      senderRole: 'partner',
      senderOrganization: 'TechCorp Solutions',
      content: 'Perfect! I\'ve completed the amendment form and I\'m uploading the supporting documents now. Please let me know if you need any additional information.',
      timestamp: '2025-08-10 14:28',
      status: 'sending',
      isEncrypted: true,
      priority: 'normal',
      attachments: [
        { 
          id: 'att-2',
          name: 'Amendment_Request_TechCorp_Aug2025.pdf', 
          type: 'application/pdf', 
          size: 1048576,
          sharePointId: 'sp-doc-124',
          isSecure: true,
          scanStatus: 'pending',
          uploadProgress: 100
        },
        { 
          id: 'att-3',
          name: 'Financial_Projections_Q4_2025.xlsx', 
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', 
          size: 524288,
          sharePointId: 'sp-doc-125',
          isSecure: true,
          scanStatus: 'clean',
          uploadProgress: 100
        }
      ]
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleFileUpload = async (files: File[]) => {
    const newFiles: FileAttachment[] = files.map(file => ({
      id: `temp-${Date.now()}-${Math.random()}`,
      name: file.name,
      type: file.type,
      size: file.size,
      isSecure: true,
      scanStatus: 'pending',
      uploadProgress: 0
    }));

    setUploadingFiles(prev => [...prev, ...newFiles]);

    // Simulate file upload with progress
    for (const fileAttachment of newFiles) {
      const file = files.find(f => f.name === fileAttachment.name);
      if (file) {
        await simulateFileUpload(fileAttachment);
      }
    }
  };

  const simulateFileUpload = async (file: FileAttachment) => {
    // Simulate upload progress
    for (let progress = 0; progress <= 100; progress += 10) {
      await new Promise(resolve => setTimeout(resolve, 100));
      setUploadingFiles(prev => 
        prev.map(f => f.id === file.id ? { ...f, uploadProgress: progress } : f)
      );
    }

    // Simulate virus scan
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const scanResult: 'clean' | 'infected' = Math.random() > 0.1 ? 'clean' : 'infected';
    
    setUploadingFiles(prev => 
      prev.map(f => f.id === file.id ? { 
        ...f, 
        scanStatus: scanResult,
        sharePointId: scanResult === 'clean' ? `sp-doc-${Date.now()}` : undefined
      } : f)
    );

    if (scanResult === 'infected') {
      toast.error(`File "${file.name}" failed security scan and was rejected.`);
      setTimeout(() => {
        setUploadingFiles(prev => prev.filter(f => f.id !== file.id));
      }, 3000);
    } else {
      toast.success(`File "${file.name}" uploaded successfully and passed security scan.`);
    }
  };

  const sendMessage = async () => {
    if (newMessage.trim() || uploadingFiles.some(f => f.scanStatus === 'clean')) {
      const cleanFiles = uploadingFiles.filter(f => f.scanStatus === 'clean');
      
      // Mock send message with attachments
      console.log('Sending message:', {
        content: newMessage,
        attachments: cleanFiles
      });

      toast.success('Message sent successfully');
      setNewMessage('');
      setUploadingFiles([]);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const handleFileDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    handleFileUpload(files);
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files);
      handleFileUpload(files);
    }
  };

  const removeUploadingFile = (fileId: string) => {
    setUploadingFiles(prev => prev.filter(f => f.id !== fileId));
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sending': return <Clock className=\"w-3 h-3 text-gray-400\" />;
      case 'sent': return <CheckCircle className=\"w-3 h-3 text-gray-400\" />;
      case 'delivered': return <CheckCircle className=\"w-3 h-3 text-blue-400\" />;
      case 'read': return <CheckCircle className=\"w-3 h-3 text-green-400\" />;
      default: return null;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'urgent': return 'destructive';
      case 'high': return 'destructive';
      case 'normal': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300';
      case 'resolved': return 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-300';
      case 'escalated': return 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300';
      case 'archived': return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
      default: return 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300';
    }
  };

  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = conv.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         conv.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         conv.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchesStatus = filterStatus === 'all' || conv.status === filterStatus;
    const matchesPriority = filterPriority === 'all' || conv.priority === filterPriority;
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  const activeConv = conversations.find(c => c.id === activeConversation);
  const currentUser = activeConv?.participants.find(p => p.id === userId);

  return (
    <div className=\"space-y-6\">
      <div className=\"flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4\">
        <div>
          <h3 className=\"text-lg font-semibold text-gray-900 dark:text-gray-100\">
            Partner Communication Hub
          </h3>
          <p className=\"text-gray-600 dark:text-gray-400\">
            Secure messaging and document sharing between partners and employees
          </p>
        </div>
        <div className=\"flex items-center gap-2\">
          <Badge variant=\"outline\" className=\"gap-1\">
            <Shield className=\"w-3 h-3\" />
            Encrypted
          </Badge>
          {userRole === 'partner' && (
            <Badge variant=\"outline\" className=\"gap-1\">
              <Building className=\"w-3 h-3\" />
              {partnerOrganization}
            </Badge>
          )}
        </div>
      </div>

      <div className=\"grid grid-cols-1 lg:grid-cols-12 gap-6 h-[700px]\">
        {/* Conversation List */}
        <div className=\"lg:col-span-4 col-span-1\">
          <Card className=\"h-full flex flex-col\">
            <CardHeader className=\"space-y-4\">
              <div className=\"flex items-center justify-between\">
                <CardTitle className=\"text-base flex items-center gap-2\">
                  <MessageSquare className=\"w-4 h-4\" />
                  Conversations
                </CardTitle>
                <Button variant=\"outline\" size=\"sm\">
                  <MessageCircle className=\"w-4 h-4\" />
                </Button>
              </div>
              
              <div className=\"relative\">
                <Search className=\"absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4\" />
                <Input
                  placeholder=\"Search conversations...\"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className=\"pl-10\"
                />
              </div>

              <div className=\"flex gap-2\">
                <select 
                  value={filterStatus} 
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className=\"text-sm border rounded px-2 py-1 bg-background\"
                >
                  <option value=\"all\">All Status</option>
                  <option value=\"open\">Open</option>
                  <option value=\"resolved\">Resolved</option>
                  <option value=\"escalated\">Escalated</option>
                </select>
                
                <select 
                  value={filterPriority} 
                  onChange={(e) => setFilterPriority(e.target.value)}
                  className=\"text-sm border rounded px-2 py-1 bg-background\"
                >
                  <option value=\"all\">All Priority</option>
                  <option value=\"urgent\">Urgent</option>
                  <option value=\"high\">High</option>
                  <option value=\"normal\">Normal</option>
                  <option value=\"low\">Low</option>
                </select>
              </div>
            </CardHeader>
            
            <CardContent className=\"p-0 flex-1\">
              <ScrollArea className=\"h-full\">
                <div className=\"space-y-2 p-4\">
                  {filteredConversations.map((conv) => (
                    <div
                      key={conv.id}
                      onClick={() => setActiveConversation(conv.id)}
                      className={`p-3 rounded-lg cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-800 ${
                        activeConversation === conv.id 
                          ? 'bg-blue-50 dark:bg-blue-900/20 border-l-4 border-blue-600' 
                          : 'border border-transparent'
                      }`}
                    >
                      <div className=\"flex items-start justify-between mb-2\">
                        <div className=\"flex items-center gap-2 flex-1 min-w-0\">
                          <div className=\"flex -space-x-1\">
                            {conv.participants.slice(0, 2).map((participant, index) => (
                              <Avatar key={participant.id} className=\"w-6 h-6 border-2 border-background\">
                                <AvatarImage src={participant.avatar} />
                                <AvatarFallback className=\"text-xs\">
                                  {participant.name.split(' ').map(n => n[0]).join('')}
                                </AvatarFallback>
                              </Avatar>
                            ))}
                          </div>
                          <div className=\"flex-1 min-w-0\">
                            <h4 className=\"font-medium text-sm text-gray-900 dark:text-gray-100 truncate\">
                              {conv.title}
                            </h4>
                            <div className=\"flex items-center gap-1 text-xs text-gray-500\">
                              {conv.isSecure && <Shield className=\"w-3 h-3\" />}
                              <span>{conv.category}</span>
                            </div>
                          </div>
                        </div>
                        
                        <div className=\"flex flex-col items-end gap-1\">
                          {conv.unreadCount > 0 && (
                            <Badge variant=\"destructive\" className=\"text-xs h-5 min-w-[20px] flex items-center justify-center\">
                              {conv.unreadCount}
                            </Badge>
                          )}
                          <span className=\"text-xs text-gray-500\">{conv.lastMessageTime}</span>
                        </div>
                      </div>
                      
                      <p className=\"text-xs text-gray-600 dark:text-gray-400 truncate mb-2\">
                        {conv.lastMessage}
                      </p>
                      
                      <div className=\"flex items-center justify-between\">
                        <div className=\"flex items-center gap-2\">
                          <Badge variant={getPriorityColor(conv.priority)} className=\"text-xs h-5\">
                            {conv.priority}
                          </Badge>
                          <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(conv.status)}`}>
                            {conv.status}
                          </span>
                        </div>
                        
                        <div className=\"flex items-center gap-1\">
                          {conv.tags.slice(0, 2).map(tag => (
                            <span key={tag} className=\"text-xs bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded\">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className=\"lg:col-span-8 col-span-1\">
          <Card className=\"h-full flex flex-col\">
            {/* Chat Header */}
            <CardHeader className=\"border-b\">
              {activeConv && (
                <div className=\"flex items-center justify-between\">
                  <div className=\"flex items-center gap-3\">
                    <div className=\"flex -space-x-2\">
                      {activeConv.participants.map((participant) => (
                        <Avatar key={participant.id} className=\"w-8 h-8 border-2 border-background\">
                          <AvatarImage src={participant.avatar} />
                          <AvatarFallback>
                            {participant.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <div>
                      <CardTitle className=\"text-base\">{activeConv.title}</CardTitle>
                      <div className=\"flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400\">
                        <span>{activeConv.participants.length} participants</span>
                        <span>•</span>
                        <span>{activeConv.category}</span>
                        {activeConv.isSecure && (
                          <>
                            <span>•</span>
                            <div className=\"flex items-center gap-1\">
                              <Shield className=\"w-3 h-3\" />
                              <span>Encrypted</span>
                            </div>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  <div className=\"flex items-center gap-2\">
                    <Badge variant={getPriorityColor(activeConv.priority)}>
                      {activeConv.priority.toUpperCase()}
                    </Badge>
                    <span className={`text-xs px-2 py-1 rounded ${getStatusColor(activeConv.status)}`}>
                      {activeConv.status}
                    </span>
                    <Button variant=\"ghost\" size=\"sm\">
                      <MoreVertical className=\"w-4 h-4\" />
                    </Button>
                  </div>
                </div>
              )}
            </CardHeader>

            {/* Messages */}
            <CardContent className=\"flex-1 p-4 overflow-hidden\">
              <ScrollArea className=\"h-full\">
                <div className=\"space-y-4 pr-4\">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.senderRole === userRole ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div className=\"flex items-start gap-2 max-w-[80%]\">
                        {message.senderRole !== userRole && (
                          <Avatar className=\"w-8 h-8\">
                            <AvatarFallback className=\"text-xs\">
                              {message.senderName.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        )}
                        
                        <div
                          className={`${
                            message.senderRole === userRole
                              ? 'bg-blue-600 text-white rounded-l-lg rounded-tr-lg'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100 rounded-r-lg rounded-tl-lg'
                          } p-3 max-w-full`}
                        >
                          <div className=\"flex items-center gap-2 mb-1\">
                            <span className=\"text-xs font-medium opacity-90\">
                              {message.senderName}
                            </span>
                            <span className=\"text-xs opacity-70\">
                              ({message.senderRole})
                            </span>
                            {message.isEncrypted && (
                              <Shield className=\"w-3 h-3 opacity-70\" />
                            )}
                            {message.priority !== 'normal' && (
                              <Badge 
                                variant={message.priority === 'urgent' || message.priority === 'high' ? 'destructive' : 'secondary'} 
                                className=\"text-xs h-4\"
                              >
                                {message.priority}
                              </Badge>
                            )}
                          </div>
                          
                          <p className=\"text-sm whitespace-pre-wrap\">{message.content}</p>
                          
                          {message.attachments && message.attachments.length > 0 && (
                            <div className=\"mt-3 space-y-2\">
                              {message.attachments.map((attachment) => (
                                <div
                                  key={attachment.id}
                                  className={`flex items-center justify-between p-2 rounded border ${
                                    message.senderRole === userRole
                                      ? 'bg-blue-700 border-blue-500'
                                      : 'bg-gray-200 dark:bg-gray-700 border-gray-300 dark:border-gray-600'
                                  }`}
                                >
                                  <div className=\"flex items-center gap-2 flex-1 min-w-0\">
                                    {attachment.type.includes('image') ? (
                                      <Image className=\"w-4 h-4 flex-shrink-0\" />
                                    ) : (
                                      <FileText className=\"w-4 h-4 flex-shrink-0\" />
                                    )}
                                    <div className=\"min-w-0 flex-1\">
                                      <p className=\"text-xs font-medium truncate\">{attachment.name}</p>
                                      <div className=\"flex items-center gap-2 text-xs opacity-70\">
                                        <span>{formatFileSize(attachment.size)}</span>
                                        {attachment.isSecure && (
                                          <>
                                            <span>•</span>
                                            <div className=\"flex items-center gap-1\">
                                              <Shield className=\"w-3 h-3\" />
                                              <span>Secure</span>
                                            </div>
                                          </>
                                        )}
                                        <span>•</span>
                                        <span className={`${
                                          attachment.scanStatus === 'clean' ? 'text-green-400' :
                                          attachment.scanStatus === 'pending' ? 'text-yellow-400' :
                                          'text-red-400'
                                        }`}>
                                          {attachment.scanStatus === 'clean' ? 'Verified' :
                                           attachment.scanStatus === 'pending' ? 'Scanning...' :
                                           'Failed scan'}
                                        </span>
                                      </div>
                                    </div>
                                  </div>
                                  
                                  {attachment.scanStatus === 'clean' && (
                                    <Button variant=\"ghost\" size=\"sm\" className=\"h-6 w-6 p-0\">
                                      <Download className=\"w-3 h-3\" />
                                    </Button>
                                  )}
                                </div>
                              ))}
                            </div>
                          )}
                          
                          <div className=\"flex items-center justify-between mt-2\">
                            <span className=\"text-xs opacity-70\">
                              {new Date(message.timestamp).toLocaleTimeString()}
                            </span>
                            {message.senderRole === userRole && (
                              <div className=\"flex items-center gap-1\">
                                {getStatusIcon(message.status)}
                                <span className=\"text-xs opacity-70\">{message.status}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {message.senderRole === userRole && (
                          <Avatar className=\"w-8 h-8\">
                            <AvatarFallback className=\"text-xs\">
                              {userName.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        )}
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
            </CardContent>

            {/* File Upload Area */}
            {uploadingFiles.length > 0 && (
              <div className=\"border-t p-4 space-y-2 bg-gray-50 dark:bg-gray-900\">
                <h4 className=\"text-sm font-medium text-gray-900 dark:text-gray-100 flex items-center gap-2\">
                  <Upload className=\"w-4 h-4\" />
                  Uploading Files ({uploadingFiles.length})
                </h4>
                {uploadingFiles.map((file) => (
                  <div key={file.id} className=\"flex items-center gap-3 p-2 bg-white dark:bg-gray-800 rounded border\">
                    <File className=\"w-4 h-4 text-gray-500\" />
                    <div className=\"flex-1 min-w-0\">
                      <p className=\"text-xs font-medium truncate\">{file.name}</p>
                      <div className=\"flex items-center gap-2\">
                        <Progress value={file.uploadProgress || 0} className=\"h-1 flex-1\" />
                        <span className=\"text-xs text-gray-500\">{file.uploadProgress || 0}%</span>
                      </div>
                      <div className=\"flex items-center gap-2 text-xs\">
                        <span>{formatFileSize(file.size)}</span>
                        <span>•</span>
                        <span className={`${
                          file.scanStatus === 'clean' ? 'text-green-600' :
                          file.scanStatus === 'pending' ? 'text-yellow-600' :
                          file.scanStatus === 'infected' ? 'text-red-600' :
                          'text-gray-600'
                        }`}>
                          {file.scanStatus === 'clean' ? 'Scan passed' :
                           file.scanStatus === 'pending' ? 'Scanning for viruses...' :
                           file.scanStatus === 'infected' ? 'Security threat detected' :
                           'Scan failed'}
                        </span>
                      </div>
                    </div>
                    <Button 
                      variant=\"ghost\" 
                      size=\"sm\" 
                      onClick={() => removeUploadingFile(file.id)}
                      className=\"h-6 w-6 p-0\"
                    >
                      <X className=\"w-3 h-3\" />
                    </Button>
                  </div>
                ))}
              </div>
            )}

            {/* Message Input */}
            <div 
              className={`border-t p-4 ${dragOver ? 'bg-blue-50 dark:bg-blue-900/20' : ''}`}
              onDrop={handleFileDrop}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
              onDragLeave={() => setDragOver(false)}
            >
              {dragOver && (
                <div className=\"absolute inset-0 bg-blue-100 dark:bg-blue-900/40 border-2 border-dashed border-blue-400 rounded-lg flex items-center justify-center\">
                  <div className=\"text-center\">
                    <Upload className=\"w-8 h-8 text-blue-600 mx-auto mb-2\" />
                    <p className=\"text-blue-600 font-medium\">Drop files to upload</p>
                  </div>
                </div>
              )}
              
              <div className=\"flex items-end gap-3\">
                <input
                  ref={fileInputRef}
                  type=\"file\"
                  multiple
                  onChange={handleFileSelect}
                  className=\"hidden\"
                  accept=\".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.jpg,.jpeg,.png,.gif\"
                />
                
                <Button 
                  variant=\"outline\" 
                  size=\"sm\"
                  onClick={() => fileInputRef.current?.click()}
                  className=\"flex items-center gap-2\"
                >
                  <Paperclip className=\"w-4 h-4\" />
                  <span className=\"hidden sm:inline\">Attach</span>
                </Button>
                
                <div className=\"flex-1\">
                  <Textarea
                    placeholder=\"Type your secure message... (Press Enter to send, Shift+Enter for new line)\"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    rows={2}
                    className=\"resize-none\"
                  />
                </div>
                
                <Button 
                  onClick={sendMessage} 
                  disabled={!newMessage.trim() && uploadingFiles.filter(f => f.scanStatus === 'clean').length === 0}
                  className=\"flex items-center gap-2\"
                >
                  <Send className=\"w-4 h-4\" />
                  <span className=\"hidden sm:inline\">Send</span>
                </Button>
              </div>
              
              <div className=\"flex items-center justify-between mt-2 text-xs text-gray-500\">
                <div className=\"flex items-center gap-4\">
                  <span>Messages are end-to-end encrypted</span>
                  <span>•</span>
                  <span>Files are scanned for security</span>
                </div>
                <div className=\"flex items-center gap-2\">
                  <Shield className=\"w-3 h-3\" />
                  <span>Secure channel</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      {/* File Upload Dialog */}
      <Dialog open={showFileDialog} onOpenChange={setShowFileDialog}>
        <DialogContent className=\"sm:max-w-lg\">
          <DialogHeader>
            <DialogTitle>Upload Documents</DialogTitle>
          </DialogHeader>
          <div className=\"space-y-4\">
            <div className=\"border-2 border-dashed border-gray-300 dark:border-gray-700 rounded-lg p-6 text-center\">
              <Upload className=\"w-8 h-8 text-gray-400 mx-auto mb-2\" />
              <p className=\"text-sm text-gray-600 dark:text-gray-400 mb-2\">
                Drop files here or click to browse
              </p>
              <Button variant=\"outline\" onClick={() => fileInputRef.current?.click()}>
                Select Files
              </Button>
            </div>
            
            <Alert>
              <Shield className=\"w-4 h-4\" />
              <AlertDescription>
                All files are automatically scanned for security threats and encrypted during transmission.
                Accepted formats: PDF, DOC, XLS, PPT, images, and text files (max 25MB each).
              </AlertDescription>
            </Alert>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}