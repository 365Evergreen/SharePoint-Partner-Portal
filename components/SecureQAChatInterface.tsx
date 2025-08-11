import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { ScrollArea } from './ui/scroll-area';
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
  Image
} from 'lucide-react';

interface SecureQAChatInterfaceProps {
  userRole: 'partner' | 'internal';
}

interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderRole: 'partner' | 'internal';
  content: string;
  timestamp: string;
  attachments?: {
    name: string;
    type: string;
    size: string;
  }[];
  status: 'sending' | 'sent' | 'delivered' | 'read';
}

interface Conversation {
  id: string;
  title: string;
  participants: string[];
  lastMessage: string;
  lastMessageTime: string;
  unreadCount: number;
  status: 'open' | 'closed' | 'escalated';
  priority: 'low' | 'medium' | 'high';
  category: string;
}

export function SecureQAChatInterface({ userRole }: SecureQAChatInterfaceProps) {
  const [activeConversation, setActiveConversation] = useState<string>('conv-1');
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Mock conversations data
  const conversations: Conversation[] = [
    {
      id: 'conv-1',
      title: 'Contract Amendment Query',
      participants: ['John Doe (Partner)', 'Sarah Johnson (Internal)'],
      lastMessage: 'Thanks for clarifying the amendment process...',
      lastMessageTime: '2 hours ago',
      unreadCount: 0,
      status: 'open',
      priority: 'high',
      category: 'Contract'
    },
    {
      id: 'conv-2',
      title: 'Payment Processing Question',
      participants: ['Jane Smith (Partner)', 'Mike Chen (Internal)'],
      lastMessage: 'The invoice has been approved and will be processed...',
      lastMessageTime: '1 day ago',
      unreadCount: 2,
      status: 'open',
      priority: 'medium',
      category: 'Finance'
    },
    {
      id: 'conv-3',
      title: 'Performance Metrics Clarification',
      participants: ['Bob Wilson (Partner)', 'Lisa Wong (Internal)'],
      lastMessage: 'I need help understanding the new KPIs...',
      lastMessageTime: '3 days ago',
      unreadCount: 1,
      status: 'escalated',
      priority: 'low',
      category: 'Performance'
    }
  ];

  // Mock messages for active conversation
  const messages: Message[] = [
    {
      id: 'msg-1',
      senderId: 'john-partner',
      senderName: 'John Doe',
      senderRole: 'partner',
      content: 'Hi Sarah, I need clarification on the contract amendment process. What documents do I need to submit?',
      timestamp: '2025-08-10 09:15',
      status: 'read'
    },
    {
      id: 'msg-2',
      senderId: 'sarah-internal',
      senderName: 'Sarah Johnson',
      senderRole: 'internal',
      content: 'Hello John! For contract amendments, you\'ll need to submit the amendment request form, supporting documentation, and any relevant financial projections.',
      timestamp: '2025-08-10 09:32',
      status: 'read',
      attachments: [
        { name: 'Amendment_Form_Template.pdf', type: 'application/pdf', size: '245 KB' }
      ]
    },
    {
      id: 'msg-3',
      senderId: 'john-partner',
      senderName: 'John Doe',
      senderRole: 'partner',
      content: 'Thanks for the template! One more question - what\'s the typical processing time for amendments?',
      timestamp: '2025-08-10 10:15',
      status: 'read'
    },
    {
      id: 'msg-4',
      senderId: 'sarah-internal',
      senderName: 'Sarah Johnson',
      senderRole: 'internal',
      content: 'The standard processing time is 10-15 business days, depending on the complexity of the changes. I\'ll keep you updated on the progress once you submit.',
      timestamp: '2025-08-10 10:28',
      status: 'delivered'
    }
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const sendMessage = () => {
    if (newMessage.trim()) {
      // Mock send message
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'sending': return <Clock className="w-3 h-3 text-gray-400" />;
      case 'sent': return <CheckCircle className="w-3 h-3 text-gray-400" />;
      case 'delivered': return <CheckCircle className="w-3 h-3 text-blue-400" />;
      case 'read': return <CheckCircle className="w-3 h-3 text-green-400" />;
      default: return null;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'destructive';
      case 'medium': return 'default';
      case 'low': return 'secondary';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open': return 'bg-green-100 text-green-800';
      case 'closed': return 'bg-gray-100 text-gray-800';
      case 'escalated': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const filteredConversations = conversations.filter(conv =>
    conv.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    conv.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const activeConv = conversations.find(c => c.id === activeConversation);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Secure Q&A Chat</h3>
        <p className="text-gray-600">
          Secure messaging between partners and internal staff for questions and support.
        </p>
      </div>

      <div className="grid grid-cols-12 gap-6 h-[700px]">
        {/* Conversation List */}
        <div className="col-span-4">
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-base">Conversations</CardTitle>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                <Input
                  placeholder="Search conversations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-[550px]">
                <div className="space-y-1 p-4">
                  {filteredConversations.map((conv) => (
                    <div
                      key={conv.id}
                      onClick={() => setActiveConversation(conv.id)}
                      className={`p-3 rounded-lg cursor-pointer transition-colors ${
                        activeConversation === conv.id 
                          ? 'bg-blue-50 border-l-4 border-blue-600' 
                          : 'hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <h4 className="font-medium text-sm text-gray-900 truncate">
                          {conv.title}
                        </h4>
                        {conv.unreadCount > 0 && (
                          <Badge variant="destructive" className="text-xs">
                            {conv.unreadCount}
                          </Badge>
                        )}
                      </div>
                      
                      <p className="text-xs text-gray-600 truncate mb-2">
                        {conv.lastMessage}
                      </p>
                      
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <Badge variant={getPriorityColor(conv.priority)} className="text-xs">
                            {conv.priority}
                          </Badge>
                          <span className={`text-xs px-2 py-1 rounded ${getStatusColor(conv.status)}`}>
                            {conv.status}
                          </span>
                        </div>
                        <span className="text-xs text-gray-500">
                          {conv.lastMessageTime}
                        </span>
                      </div>
                      
                      <div className="mt-2 text-xs text-gray-500">
                        {conv.category} • {conv.participants.length} participants
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>

        {/* Chat Interface */}
        <div className="col-span-8">
          <Card className="h-full flex flex-col">
            {/* Chat Header */}
            <CardHeader className="border-b">
              {activeConv && (
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-base">{activeConv.title}</CardTitle>
                    <p className="text-sm text-gray-600">
                      {activeConv.participants.join(', ')}
                    </p>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Badge variant={getPriorityColor(activeConv.priority)}>
                      {activeConv.priority.toUpperCase()}
                    </Badge>
                    <span className={`text-xs px-2 py-1 rounded ${getStatusColor(activeConv.status)}`}>
                      {activeConv.status}
                    </span>
                  </div>
                </div>
              )}
            </CardHeader>

            {/* Messages */}
            <CardContent className="flex-1 p-4 overflow-hidden">
              <ScrollArea className="h-[450px]">
                <div className="space-y-4 pr-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex ${
                        message.senderRole === userRole ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-[70%] ${
                          message.senderRole === userRole
                            ? 'bg-blue-600 text-white rounded-l-lg rounded-tr-lg'
                            : 'bg-gray-100 text-gray-900 rounded-r-lg rounded-tl-lg'
                        } p-3`}
                      >
                        <div className="flex items-center space-x-2 mb-1">
                          <User className="w-3 h-3" />
                          <span className="text-xs font-medium">
                            {message.senderName} ({message.senderRole})
                          </span>
                        </div>
                        
                        <p className="text-sm">{message.content}</p>
                        
                        {message.attachments && (
                          <div className="mt-2 space-y-1">
                            {message.attachments.map((attachment, index) => (
                              <div
                                key={index}
                                className={`flex items-center space-x-2 p-2 rounded text-xs ${
                                  message.senderRole === userRole
                                    ? 'bg-blue-700'
                                    : 'bg-gray-200'
                                }`}
                              >
                                {attachment.type.includes('image') ? (
                                  <Image className="w-3 h-3" />
                                ) : (
                                  <FileText className="w-3 h-3" />
                                )}
                                <span className="truncate">{attachment.name}</span>
                                <span>({attachment.size})</span>
                              </div>
                            ))}
                          </div>
                        )}
                        
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs opacity-70">
                            {message.timestamp}
                          </span>
                          {message.senderRole === userRole && getStatusIcon(message.status)}
                        </div>
                      </div>
                    </div>
                  ))}
                  <div ref={messagesEndRef} />
                </div>
              </ScrollArea>
            </CardContent>

            {/* Message Input */}
            <div className="border-t p-4">
              <div className="flex items-end space-x-3">
                <Button variant="outline" size="sm">
                  <Paperclip className="w-4 h-4" />
                </Button>
                <div className="flex-1">
                  <Textarea
                    placeholder="Type your message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    rows={2}
                    className="resize-none"
                  />
                </div>
                <Button onClick={sendMessage} disabled={!newMessage.trim()}>
                  <Send className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Press Enter to send, Shift+Enter for new line
              </p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}