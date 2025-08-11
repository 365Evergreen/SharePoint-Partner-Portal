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
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from './ui/sheet';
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
  Attachment,
  ArrowLeft,
  Menu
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
  const [showConversationsList, setShowConversationsList] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Check if mobile on mount and resize
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth >= 1024) {
        setShowConversationsList(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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
      case 'sending': return <Clock className="w-3 h-3 text-muted-foreground" />;
      case 'sent': return <CheckCircle className="w-3 h-3 text-muted-foreground" />;
      case 'delivered': return <CheckCircle className="w-3 h-3 text-primary" />;
      case 'read': return <CheckCircle className="w-3 h-3 text-green-500" />;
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
      case 'resolved': return 'bg-primary/10 text-primary';
      case 'escalated': return 'bg-destructive/10 text-destructive';
      case 'archived': return 'bg-muted text-muted-foreground';
      default: return 'bg-muted text-muted-foreground';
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

  const selectConversation = (conversationId: string) => {
    setActiveConversation(conversationId);
    if (isMobile) {
      setShowConversationsList(false);
    }
  };

  // Conversations List Component
  const ConversationsList = () => (
    <Card className="h-full flex flex-col">
      <CardHeader className="space-y-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base flex items-center gap-2">
            <MessageSquare className="w-4 h-4 text-primary" />
            Conversations
          </CardTitle>
          <Button variant="outline" size="sm">
            <MessageCircle className="w-4 h-4 text-muted-foreground" />
          </Button>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
          <Input
            placeholder="Search conversations..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          <select 
            value={filterStatus} 
            onChange={(e) => setFilterStatus(e.target.value)}
            className="text-sm border border-border rounded px-2 py-1 bg-background text-foreground flex-1 min-w-0"
          >
            <option value="all">All Status</option>
            <option value="open">Open</option>
            <option value="resolved">Resolved</option>
            <option value="escalated">Escalated</option>
          </select>
          
          <select 
            value={filterPriority} 
            onChange={(e) => setFilterPriority(e.target.value)}
            className="text-sm border border-border rounded px-2 py-1 bg-background text-foreground flex-1 min-w-0"
          >
            <option value="all">All Priority</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="normal">Normal</option>
            <option value="low">Low</option>
          </select>
        </div>
      </CardHeader>
      
      <CardContent className="p-0 flex-1">
        <ScrollArea className="h-full">
          <div className="space-y-2 p-4">
            {filteredConversations.map((conv) => (
              <div
                key={conv.id}
                onClick={() => selectConversation(conv.id)}
                className={`p-3 rounded-lg cursor-pointer transition-all hover:bg-accent ${
                  activeConversation === conv.id 
                    ? 'bg-primary/10 border-l-4 border-primary' 
                    : 'border border-transparent'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center gap-2 flex-1 min-w-0">
                    <div className="flex -space-x-1">
                      {conv.participants.slice(0, 2).map((participant, index) => (
                        <Avatar key={participant.id} className="w-6 h-6 border-2 border-background">
                          <AvatarImage src={participant.avatar} />
                          <AvatarFallback className="text-xs">
                            {participant.name.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                      ))}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-sm text-foreground truncate">
                        {conv.title}
                      </h4>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        {conv.isSecure && <Shield className="w-3 h-3 text-green-500" />}
                        <span>{conv.category}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-end gap-1">
                    {conv.unreadCount > 0 && (
                      <Badge variant="destructive" className="text-xs h-5 min-w-[20px] flex items-center justify-center">
                        {conv.unreadCount}
                      </Badge>
                    )}
                    <span className="text-xs text-muted-foreground">{conv.lastMessageTime}</span>
                  </div>
                </div>
                
                <p className="text-xs text-muted-foreground truncate mb-2">
                  {conv.lastMessage}
                </p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant={getPriorityColor(conv.priority)} className="text-xs h-5">
                      {conv.priority}
                    </Badge>
                    <span className={`text-xs px-2 py-0.5 rounded-full ${getStatusColor(conv.status)}`}>
                      {conv.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center gap-1">
                    {conv.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="text-xs bg-muted px-2 py-0.5 rounded text-muted-foreground">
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
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg text-foreground">
            Partner Communication Hub
          </h3>
          <p className="text-muted-foreground">
            Secure messaging and document sharing between partners and employees
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Shield className="w-3 h-3 text-green-500" />
            Encrypted
          </Badge>
          {userRole === 'partner' && (
            <Badge variant="outline" className="gap-1">
              <Building className="w-3 h-3 text-primary" />
              {partnerOrganization}
            </Badge>
          )}
        </div>
      </div>

      {/* Mobile Layout */}
      {isMobile ? (
        <div className="h-[600px]">
          {showConversationsList ? (
            <ConversationsList />
          ) : (
            <Card className="h-full flex flex-col">
              {/* Mobile Chat Header */}
              <CardHeader className="border-b p-4">
                <div className="flex items-center gap-3">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setShowConversationsList(true)}
                    className="p-2"
                  >
                    <ArrowLeft className="w-4 h-4 text-foreground" />
                  </Button>
                  
                  {activeConv && (
                    <>
                      <div className="flex -space-x-2">
                        {activeConv.participants.slice(0, 2).map((participant) => (
                          <Avatar key={participant.id} className="w-8 h-8 border-2 border-background">
                            <AvatarImage src={participant.avatar} />
                            <AvatarFallback>
                              {participant.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-sm truncate text-foreground">{activeConv.title}</h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <span>{activeConv.participants.length} participants</span>
                          {activeConv.isSecure && (
                            <>
                              <span>•</span>
                              <div className="flex items-center gap-1">
                                <Shield className="w-3 h-3 text-green-500" />
                                <span>Encrypted</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge variant={getPriorityColor(activeConv.priority)} className="text-xs">
                          {activeConv.priority}
                        </Badge>
                        <Button variant="ghost" size="sm" className="p-2">
                          <MoreVertical className="w-4 h-4 text-muted-foreground" />
                        </Button>
                      </div>
                    </>
                  )}
                </div>
              </CardHeader>

              {/* Mobile Messages */}
              <CardContent className="flex-1 p-4 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.senderRole === userRole ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <div className="flex items-start gap-2 max-w-[85%]">
                          {message.senderRole !== userRole && (
                            <Avatar className="w-6 h-6">
                              <AvatarFallback className="text-xs">
                                {message.senderName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                          )}
                          
                          <div
                            className={`${
                              message.senderRole === userRole
                                ? 'bg-primary text-primary-foreground rounded-l-lg rounded-tr-lg'
                                : 'bg-muted text-muted-foreground rounded-r-lg rounded-tl-lg'
                            } p-3 max-w-full`}
                          >
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-xs font-medium opacity-90">
                                {message.senderName}
                              </span>
                              {message.isEncrypted && (
                                <Shield className="w-3 h-3 text-green-500" />
                              )}
                            </div>
                            
                            <p className="text-sm leading-relaxed">{message.content}</p>
                            
                            {message.attachments && message.attachments.length > 0 && (
                              <div className="mt-3 space-y-2">
                                {message.attachments.map((attachment) => (
                                  <div 
                                    key={attachment.id}
                                    className="flex items-center gap-2 p-2 rounded bg-background/50 text-xs"
                                  >
                                    <FileText className="w-3 h-3 text-primary" />
                                    <span className="flex-1 truncate">{attachment.name}</span>
                                    <Download className="w-3 h-3 text-primary cursor-pointer" />
                                  </div>
                                ))}
                              </div>
                            )}
                            
                            <div className="flex items-center gap-1 mt-2 text-xs opacity-75">
                              <span>{message.timestamp}</span>
                              {getStatusIcon(message.status)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>
              </CardContent>

              {/* Mobile Input Area */}
              <CardContent className="p-4 border-t">
                {/* File Upload Area */}
                {uploadingFiles.length > 0 && (
                  <div className="mb-4 space-y-2">
                    {uploadingFiles.map((file) => (
                      <div key={file.id} className="flex items-center gap-2 p-2 bg-muted rounded text-sm">
                        <FileText className="w-4 h-4 text-primary" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="truncate text-foreground">{file.name}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeUploadingFile(file.id)}
                              className="p-1 h-auto"
                            >
                              <X className="w-3 h-3 text-muted-foreground" />
                            </Button>
                          </div>
                          {file.uploadProgress !== undefined && file.uploadProgress < 100 && (
                            <Progress value={file.uploadProgress} className="h-1 mt-1" />
                          )}
                          {file.scanStatus === 'pending' && (
                            <span className="text-xs text-muted-foreground">Scanning for viruses...</span>
                          )}
                          {file.scanStatus === 'clean' && (
                            <span className="text-xs text-green-600">✓ Safe to send</span>
                          )}
                          {file.scanStatus === 'infected' && (
                            <span className="text-xs text-destructive">⚠ Infected file detected</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div 
                  className={`flex gap-2 p-2 border rounded-lg transition-colors ${
                    dragOver ? 'border-primary bg-primary/5' : 'border-border'
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                  }}
                  onDrop={handleFileDrop}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.jpg,.jpeg,.png"
                  />
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2"
                  >
                    <Paperclip className="w-4 h-4 text-muted-foreground" />
                  </Button>
                  
                  <Textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="flex-1 min-h-0 resize-none border-0 shadow-none focus:ring-0 bg-transparent"
                    rows={1}
                  />
                  
                  <Button 
                    onClick={sendMessage} 
                    disabled={!newMessage.trim() && uploadingFiles.filter(f => f.scanStatus === 'clean').length === 0}
                    size="sm"
                    className="p-2"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      ) : (
        // Desktop Layout
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-[700px]">
          {/* Conversations List */}
          <div className="lg:col-span-1">
            <ConversationsList />
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-2">
            <Card className="h-full flex flex-col">
              {/* Chat Header */}
              <CardHeader className="border-b">
                {activeConv && (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="flex -space-x-2">
                        {activeConv.participants.slice(0, 2).map((participant) => (
                          <Avatar key={participant.id} className="w-8 h-8 border-2 border-background">
                            <AvatarImage src={participant.avatar} />
                            <AvatarFallback>
                              {participant.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      
                      <div>
                        <h3 className="font-medium text-foreground">{activeConv.title}</h3>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <span>{activeConv.participants.length} participants</span>
                          {activeConv.isSecure && (
                            <>
                              <span>•</span>
                              <div className="flex items-center gap-1">
                                <Shield className="w-3 h-3 text-green-500" />
                                <span>End-to-end encrypted</span>
                              </div>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant={getPriorityColor(activeConv.priority)}>
                        {activeConv.priority}
                      </Badge>
                      <Button variant="ghost" size="sm">
                        <Phone className="w-4 h-4 text-muted-foreground" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Video className="w-4 h-4 text-muted-foreground" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MoreVertical className="w-4 h-4 text-muted-foreground" />
                      </Button>
                    </div>
                  </div>
                )}
              </CardHeader>

              {/* Messages */}
              <CardContent className="flex-1 p-4 overflow-hidden">
                <ScrollArea className="h-full">
                  <div className="space-y-6">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.senderRole === userRole ? 'justify-end' : 'justify-start'
                        }`}
                      >
                        <div className="flex items-start gap-3 max-w-[70%]">
                          {message.senderRole !== userRole && (
                            <Avatar className="w-8 h-8">
                              <AvatarFallback>
                                {message.senderName.split(' ').map(n => n[0]).join('')}
                              </AvatarFallback>
                            </Avatar>
                          )}
                          
                          <div
                            className={`${
                              message.senderRole === userRole
                                ? 'bg-primary text-primary-foreground'
                                : 'bg-muted text-foreground'
                            } rounded-lg p-4 max-w-full`}
                          >
                            <div className="flex items-center gap-2 mb-2">
                              <span className="font-medium text-sm">
                                {message.senderName}
                              </span>
                              {message.senderRole !== userRole && (
                                <Badge variant="outline" className="text-xs h-5">
                                  {message.senderRole === 'partner' ? message.senderOrganization : message.senderDepartment}
                                </Badge>
                              )}
                              {message.isEncrypted && (
                                <Shield className="w-3 h-3 text-green-500" />
                              )}
                            </div>
                            
                            <p className="text-sm leading-relaxed mb-3">{message.content}</p>
                            
                            {message.attachments && message.attachments.length > 0 && (
                              <div className="space-y-2 mb-3">
                                {message.attachments.map((attachment) => (
                                  <div 
                                    key={attachment.id}
                                    className="flex items-center gap-2 p-2 rounded border bg-background/50 text-sm"
                                  >
                                    <FileText className="w-4 h-4 text-primary" />
                                    <div className="flex-1 min-w-0">
                                      <div className="font-medium truncate text-foreground">{attachment.name}</div>
                                      <div className="text-xs text-muted-foreground">
                                        {formatFileSize(attachment.size)} • {attachment.scanStatus === 'clean' ? 'Secure' : 'Scanning...'}
                                      </div>
                                    </div>
                                    <Button variant="ghost" size="sm" className="p-1">
                                      <Download className="w-4 h-4 text-primary" />
                                    </Button>
                                  </div>
                                ))}
                              </div>
                            )}
                            
                            <div className="flex items-center justify-between text-xs opacity-75">
                              <span>{message.timestamp}</span>
                              {getStatusIcon(message.status)}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>
                </ScrollArea>
              </CardContent>

              {/* Input Area */}
              <CardContent className="p-4 border-t">
                {/* File Upload Area */}
                {uploadingFiles.length > 0 && (
                  <div className="mb-4 space-y-2">
                    {uploadingFiles.map((file) => (
                      <div key={file.id} className="flex items-center gap-3 p-3 bg-muted rounded-lg">
                        <FileText className="w-5 h-5 text-primary" />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <span className="font-medium truncate text-foreground">{file.name}</span>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeUploadingFile(file.id)}
                              className="p-1 h-auto"
                            >
                              <X className="w-4 h-4 text-muted-foreground" />
                            </Button>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {formatFileSize(file.size)}
                            {file.uploadProgress !== undefined && file.uploadProgress < 100 && (
                              <span> • Uploading {file.uploadProgress}%</span>
                            )}
                          </div>
                          {file.uploadProgress !== undefined && file.uploadProgress < 100 && (
                            <Progress value={file.uploadProgress} className="h-1 mt-1" />
                          )}
                          {file.scanStatus === 'pending' && (
                            <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                              <AlertCircle className="w-3 h-3" />
                              <span>Scanning for viruses...</span>
                            </div>
                          )}
                          {file.scanStatus === 'clean' && (
                            <div className="flex items-center gap-1 text-sm text-green-600 mt-1">
                              <CheckCircle className="w-3 h-3" />
                              <span>Safe to send</span>
                            </div>
                          )}
                          {file.scanStatus === 'infected' && (
                            <div className="flex items-center gap-1 text-sm text-destructive mt-1">
                              <AlertCircle className="w-3 h-3" />
                              <span>Infected file detected - will be removed</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div 
                  className={`flex gap-3 p-3 border rounded-lg transition-colors ${
                    dragOver ? 'border-primary bg-primary/5' : 'border-border'
                  }`}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                  }}
                  onDragLeave={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                  }}
                  onDrop={handleFileDrop}
                >
                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    onChange={handleFileSelect}
                    className="hidden"
                    accept=".pdf,.doc,.docx,.xls,.xlsx,.txt,.jpg,.jpeg,.png"
                  />
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-2"
                  >
                    <Paperclip className="w-4 h-4 text-muted-foreground" />
                  </Button>
                  
                  <Textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message... (Press Enter to send, Shift+Enter for new line)"
                    className="flex-1 min-h-[60px] resize-none border-0 shadow-none focus:ring-0 bg-transparent"
                    rows={3}
                  />
                  
                  <div className="flex flex-col gap-2">
                    <Button 
                      onClick={sendMessage} 
                      disabled={!newMessage.trim() && uploadingFiles.filter(f => f.scanStatus === 'clean').length === 0}
                      size="sm"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      )}
    </div>
  );
}