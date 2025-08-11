import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { ScrollArea } from './ui/scroll-area';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Checkbox } from './ui/checkbox';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Search,
  Clock,
  MapPin,
  Users,
  Video,
  Link,
  User,
  Building,
  Settings,
  Eye,
  EyeOff,
  RefreshCw,
  Download,
  Share,
  MoreHorizontal,
  Bell,
  X,
  Grid3X3,
  List,
  Calendar as CalendarView,
  CalendarDays
} from 'lucide-react';
// Helper functions to replace date-fns
const formatDate = (date: Date, formatString: string): string => {
  const months = ['January', 'February', 'March', 'April', 'May', 'June', 
                  'July', 'August', 'September', 'October', 'November', 'December'];
  const shortMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
                       'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const days = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
  const shortDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  
  const year = date.getFullYear();
  const month = date.getMonth();
  const day = date.getDate();
  const dayOfWeek = date.getDay();
  const hours = date.getHours();
  const minutes = date.getMinutes();
  
  if (formatString === 'MMMM yyyy') return `${months[month]} ${year}`;
  if (formatString === 'MMM d, yyyy') return `${shortMonths[month]} ${day}, ${year}`;
  if (formatString === 'MMMM d, yyyy') return `${months[month]} ${day}, ${year}`;
  if (formatString === 'd') return day.toString();
  if (formatString === 'EEE') return shortDays[dayOfWeek];
  if (formatString === 'h:mm a') {
    const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    return `${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  }
  if (formatString === 'MMM d, h:mm a') {
    const hour12 = hours === 0 ? 12 : hours > 12 ? hours - 12 : hours;
    const ampm = hours >= 12 ? 'PM' : 'AM';
    return `${shortMonths[month]} ${day}, ${hour12}:${minutes.toString().padStart(2, '0')} ${ampm}`;
  }
  return date.toLocaleDateString();
};

const startOfWeek = (date: Date, options?: { weekStartsOn: number }): Date => {
  const result = new Date(date);
  const day = result.getDay();
  const diff = day - (options?.weekStartsOn || 0);
  result.setDate(result.getDate() - diff);
  result.setHours(0, 0, 0, 0);
  return result;
};

const endOfWeek = (date: Date, options?: { weekStartsOn: number }): Date => {
  const result = startOfWeek(date, options);
  result.setDate(result.getDate() + 6);
  result.setHours(23, 59, 59, 999);
  return result;
};

const startOfMonth = (date: Date): Date => {
  const result = new Date(date);
  result.setDate(1);
  result.setHours(0, 0, 0, 0);
  return result;
};

const endOfMonth = (date: Date): Date => {
  const result = new Date(date);
  result.setMonth(result.getMonth() + 1, 0);
  result.setHours(23, 59, 59, 999);
  return result;
};

const addDays = (date: Date, amount: number): Date => {
  const result = new Date(date);
  result.setDate(result.getDate() + amount);
  return result;
};

const addWeeks = (date: Date, amount: number): Date => {
  return addDays(date, amount * 7);
};

const addMonths = (date: Date, amount: number): Date => {
  const result = new Date(date);
  result.setMonth(result.getMonth() + amount);
  return result;
};

const subMonths = (date: Date, amount: number): Date => {
  return addMonths(date, -amount);
};

const subWeeks = (date: Date, amount: number): Date => {
  return addWeeks(date, -amount);
};

const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.getDate() === date2.getDate() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
};

const isSameMonth = (date1: Date, date2: Date): boolean => {
  return date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
};

const isToday = (date: Date): boolean => {
  return isSameDay(date, new Date());
};
import { toast } from 'sonner@2.0.3';

interface PartnerTeamCalendarProps {
  userRole: 'partner' | 'employee';
  teamSiteId: string;
  userId: string;
  userName: string;
}

interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start: Date;
  end: Date;
  location?: string;
  isOnline: boolean;
  meetingLink?: string;
  attendees: Attendee[];
  organizer: Attendee;
  calendarSource: CalendarSource;
  category: 'meeting' | 'deadline' | 'milestone' | 'reminder' | 'event';
  priority: 'low' | 'normal' | 'high';
  isPrivate: boolean;
  isRecurring: boolean;
  recurrencePattern?: string;
  status: 'confirmed' | 'tentative' | 'cancelled';
  reminders: Reminder[];
}

interface Attendee {
  id: string;
  name: string;
  email: string;
  response: 'accepted' | 'declined' | 'tentative' | 'none';
  isOptional: boolean;
  role: 'partner' | 'employee';
  organization: string;
}

interface CalendarSource {
  id: string;
  name: string;
  type: 'group' | 'personal' | 'shared';
  color: string;
  isVisible: boolean;
  owner?: string;
  permissions: 'read' | 'write' | 'full';
}

interface Reminder {
  id: string;
  type: 'popup' | 'email';
  minutesBefore: number;
}

export function PartnerTeamCalendar({ userRole, teamSiteId, userId, userName }: PartnerTeamCalendarProps) {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [calendarView, setCalendarView] = useState<'month' | 'week' | 'day' | 'agenda'>('month');
  const [showEventDialog, setShowEventDialog] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<CalendarEvent | null>(null);
  const [showCreateEvent, setShowCreateEvent] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [isLoading, setIsLoading] = useState(false);

  // Mock calendar sources
  const [calendarSources, setCalendarSources] = useState<CalendarSource[]>([
    {
      id: 'team-calendar',
      name: 'Team Calendar',
      type: 'group',
      color: '#0078d4',
      isVisible: true,
      permissions: 'write'
    },
    {
      id: 'partner-meetings',
      name: 'Partner Meetings',
      type: 'shared',
      color: '#107c10',
      isVisible: true,
      permissions: 'write'
    },
    {
      id: 'sarah-johnson',
      name: 'Sarah Johnson',
      type: 'personal',
      color: '#d83b01',
      isVisible: true,
      owner: 'sarah.johnson@dept.gov',
      permissions: 'read'
    },
    {
      id: 'mike-chen',
      name: 'Mike Chen',
      type: 'personal',
      color: '#8661c5',
      isVisible: true,
      owner: 'mike.chen@dept.gov',
      permissions: 'read'
    },
    {
      id: 'contract-deadlines',
      name: 'Contract Deadlines',
      type: 'shared',
      color: '#e74856',
      isVisible: true,
      permissions: 'read'
    },
    {
      id: 'my-calendar',
      name: 'My Calendar',
      type: 'personal',
      color: '#00bcf2',
      isVisible: true,
      owner: userRole === 'partner' ? 'current.partner@company.com' : 'current.employee@dept.gov',
      permissions: 'full'
    }
  ]);

  // Mock events data (truncated for brevity)
  const mockEvents: CalendarEvent[] = [
    {
      id: 'event-1',
      title: 'Weekly Partner Sync',
      description: 'Regular weekly synchronization meeting with all active partners to discuss ongoing projects and address any blockers.',
      start: new Date(2025, 7, 12, 10, 0),
      end: new Date(2025, 7, 12, 11, 0),
      location: 'Conference Room A',
      isOnline: true,
      meetingLink: 'https://teams.microsoft.com/l/meetup-join/...',
      attendees: [
        { id: '1', name: 'John Doe', email: 'john.doe@techcorp.com', response: 'accepted', isOptional: false, role: 'partner', organization: 'TechCorp Solutions' },
        { id: '2', name: 'Sarah Johnson', email: 'sarah.johnson@dept.gov', response: 'accepted', isOptional: false, role: 'employee', organization: 'Government Department' },
        { id: '3', name: 'Jane Smith', email: 'jane.smith@dataflow.com', response: 'tentative', isOptional: false, role: 'partner', organization: 'DataFlow Inc' }
      ],
      organizer: { id: '2', name: 'Sarah Johnson', email: 'sarah.johnson@dept.gov', response: 'accepted', isOptional: false, role: 'employee', organization: 'Government Department' },
      calendarSource: calendarSources[0],
      category: 'meeting',
      priority: 'normal',
      isPrivate: false,
      isRecurring: true,
      recurrencePattern: 'Weekly on Monday',
      status: 'confirmed',
      reminders: [
        { id: 'r1', type: 'popup', minutesBefore: 15 },
        { id: 'r2', type: 'email', minutesBefore: 60 }
      ]
    }
  ];

  const [events, setEvents] = useState<CalendarEvent[]>(mockEvents);

  const toggleCalendarVisibility = (calendarId: string) => {
    setCalendarSources(prev => 
      prev.map(cal => 
        cal.id === calendarId ? { ...cal, isVisible: !cal.isVisible } : cal
      )
    );
  };

  const getVisibleEvents = () => {
    const visibleCalendarIds = calendarSources.filter(cal => cal.isVisible).map(cal => cal.id);
    return events.filter(event => {
      const matchesCalendar = visibleCalendarIds.includes(event.calendarSource.id);
      const matchesSearch = searchTerm === '' || 
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.description?.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory = filterCategory === 'all' || event.category === filterCategory;
      
      return matchesCalendar && matchesSearch && matchesCategory;
    });
  };

  const getEventsForDate = (date: Date) => {
    return getVisibleEvents().filter(event => 
      isSameDay(event.start, date)
    );
  };

  const navigateCalendar = (direction: 'prev' | 'next') => {
    switch (calendarView) {
      case 'month':
        setCurrentDate(prev => direction === 'next' ? addMonths(prev, 1) : subMonths(prev, 1));
        break;
      case 'week':
        setCurrentDate(prev => direction === 'next' ? addWeeks(prev, 1) : subWeeks(prev, 1));
        break;
      case 'day':
        setCurrentDate(prev => direction === 'next' ? addDays(prev, 1) : addDays(prev, -1));
        break;
    }
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentDate(today);
    setSelectedDate(today);
  };

  const refreshCalendar = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Calendar refreshed successfully');
    setIsLoading(false);
  };

  const handleEventClick = (event: CalendarEvent) => {
    setSelectedEvent(event);
    setShowEventDialog(true);
  };

  const handleCreateEvent = () => {
    setShowCreateEvent(true);
  };

  const renderMonthView = () => {
    const monthStart = startOfMonth(currentDate);
    const monthEnd = endOfMonth(currentDate);
    const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
    const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

    const dateFormat = "d";
    const rows = [];
    let days = [];
    let day = startDate;

    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    
    while (day <= endDate) {
      for (let i = 0; i < 7; i++) {
        const dayEvents = getEventsForDate(day);
        const isCurrentMonth = isSameMonth(day, monthStart);
        const isSelectedDay = selectedDate && isSameDay(day, selectedDate);
        const isTodayDate = isToday(day);
        
        days.push(
          <div
            key={day.toString()}
            className={`min-h-[120px] border border-border p-2 cursor-pointer transition-colors ${
              isCurrentMonth 
                ? 'bg-background hover:bg-accent' 
                : 'bg-muted text-muted-foreground'
            } ${isSelectedDay ? 'ring-2 ring-primary' : ''}`}
            onClick={() => setSelectedDate(new Date(day))}
          >
            <div className="flex items-center justify-between mb-1">
              <span className={`text-sm ${
                isTodayDate ? 'bg-primary text-primary-foreground rounded-full w-6 h-6 flex items-center justify-center' : ''
              }`}>
                {formatDate(day, dateFormat)}
              </span>
              {dayEvents.length > 0 && (
                <span className="text-xs text-muted-foreground">
                  {dayEvents.length}
                </span>
              )}
            </div>
            
            <div className="space-y-1">
              {dayEvents.slice(0, 3).map((event, index) => (
                <div
                  key={event.id}
                  className="text-xs p-1 rounded truncate cursor-pointer bg-primary/10 text-primary border border-primary/20 hover:bg-primary/20"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleEventClick(event);
                  }}
                >
                  <div className="flex items-center gap-1">
                    {event.isOnline && <Video className="w-3 h-3 text-primary" />}
                    {event.priority === 'high' && <span className="text-destructive">●</span>}
                    <span className="truncate">{event.title}</span>
                  </div>
                </div>
              ))}
              {dayEvents.length > 3 && (
                <div className="text-xs text-muted-foreground text-center">
                  +{dayEvents.length - 3} more
                </div>
              )}
            </div>
          </div>
        );
        day = addDays(day, 1);
      }
      
      rows.push(
        <div key={day.toString()} className="grid grid-cols-7">
          {days}
        </div>
      );
      days = [];
    }

    return (
      <div className="space-y-0">
        {/* Day headers */}
        <div className="grid grid-cols-7 border-b border-border">
          {dayNames.map(dayName => (
            <div key={dayName} className="p-2 text-center text-sm text-muted-foreground">
              {dayName}
            </div>
          ))}
        </div>
        {/* Calendar grid */}
        <div className="space-y-0">
          {rows}
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h3 className="text-lg text-foreground flex items-center gap-2">
            <CalendarIcon className="w-5 h-5 text-primary" />
            Partner Team Calendar
          </h3>
          <p className="text-muted-foreground">
            Shared calendar view showing team events, meetings, and important dates
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="outline" className="gap-1">
            <Building className="w-3 h-3 text-primary" />
            {userRole === 'partner' ? 'Partner View' : 'Employee View'}
          </Badge>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar - Calendar Sources */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle className="text-sm flex items-center justify-between">
                <span className="flex items-center gap-2">
                  <Settings className="w-4 h-4 text-primary" />
                  My Calendars
                </span>
                <Button 
                  variant="ghost" 
                  size="sm" 
                  onClick={refreshCalendar}
                  disabled={isLoading}
                >
                  <RefreshCw className={`w-4 h-4 text-muted-foreground ${isLoading ? 'animate-spin' : ''}`} />
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {/* Search and Filter */}
              <div className="space-y-2">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
                  <Input
                    placeholder="Search events..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10"
                  />
                </div>
                
                <Select value={filterCategory} onValueChange={setFilterCategory}>
                  <SelectTrigger className="w-full">
                    <Filter className="w-4 h-4 text-muted-foreground mr-2" />
                    <SelectValue placeholder="Filter by category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="meeting">Meetings</SelectItem>
                    <SelectItem value="deadline">Deadlines</SelectItem>
                    <SelectItem value="milestone">Milestones</SelectItem>
                    <SelectItem value="event">Events</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Calendar Sources */}
              <div className="space-y-2">
                {calendarSources.map((calendar) => (
                  <div key={calendar.id} className="flex items-center justify-between p-2 rounded-lg hover:bg-accent">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <div 
                        className="w-3 h-3 rounded-full flex-shrink-0"
                        style={{ backgroundColor: calendar.color }}
                      ></div>
                      <span className="text-sm truncate text-foreground">{calendar.name}</span>
                      {calendar.type === 'personal' && (
                        <User className="w-3 h-3 text-muted-foreground flex-shrink-0" />
                      )}
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => toggleCalendarVisibility(calendar.id)}
                      className="p-1 h-auto"
                    >
                      {calendar.isVisible ? (
                        <Eye className="w-4 h-4 text-muted-foreground" />
                      ) : (
                        <EyeOff className="w-4 h-4 text-muted-foreground" />
                      )}
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Calendar */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                {/* Calendar Navigation */}
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm" onClick={() => navigateCalendar('prev')}>
                    <ChevronLeft className="w-4 h-4 text-muted-foreground" />
                  </Button>
                  
                  <h3 className="text-lg text-foreground min-w-[200px] text-center">
                    {formatDate(currentDate, 'MMMM yyyy')}
                  </h3>
                  
                  <Button variant="outline" size="sm" onClick={() => navigateCalendar('next')}>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </Button>
                  
                  <Button variant="outline" size="sm" onClick={goToToday}>
                    Today
                  </Button>
                </div>

                {/* View Controls */}
                <div className="flex items-center gap-2">
                  <Tabs value={calendarView} onValueChange={(value) => setCalendarView(value as any)} className="w-auto">
                    <TabsList className="grid w-full grid-cols-4">
                      <TabsTrigger value="month" className="text-xs">
                        <CalendarView className="w-3 h-3 mr-1" />
                        Month
                      </TabsTrigger>
                      <TabsTrigger value="week" className="text-xs">
                        <CalendarDays className="w-3 h-3 mr-1" />
                        Week
                      </TabsTrigger>
                      <TabsTrigger value="day" className="text-xs">
                        <Clock className="w-3 h-3 mr-1" />
                        Day
                      </TabsTrigger>
                      <TabsTrigger value="agenda" className="text-xs">
                        <List className="w-3 h-3 mr-1" />
                        Agenda
                      </TabsTrigger>
                    </TabsList>
                  </Tabs>

                  <Button onClick={handleCreateEvent} size="sm">
                    <Plus className="w-4 h-4 mr-1" />
                    New Event
                  </Button>
                </div>
              </div>
            </CardHeader>
            
            <CardContent>
              <ScrollArea className="h-[600px]">
                {calendarView === 'month' && renderMonthView()}
                {calendarView === 'agenda' && (
                  <div className="space-y-4">
                    {getVisibleEvents().length === 0 ? (
                      <div className="text-center py-12 text-muted-foreground">
                        <CalendarIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>No events found</p>
                      </div>
                    ) : (
                      getVisibleEvents().map((event) => (
                        <Card key={event.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => handleEventClick(event)}>
                          <CardContent className="p-4">
                            <div className="flex items-start gap-4">
                              <div className="flex-shrink-0">
                                <div 
                                  className="w-3 h-3 rounded-full"
                                  style={{ backgroundColor: event.calendarSource.color }}
                                ></div>
                              </div>
                              
                              <div className="flex-1 min-w-0">
                                <div className="flex items-start justify-between">
                                  <div className="flex-1 min-w-0">
                                    <h4 className="font-medium text-foreground truncate">
                                      {event.title}
                                    </h4>
                                    <p className="text-sm text-muted-foreground mt-1">
                                      {formatDate(event.start, 'MMM d, h:mm a')} - {formatDate(event.end, 'h:mm a')}
                                    </p>
                                    {event.location && (
                                      <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                                        <MapPin className="w-3 h-3 text-muted-foreground" />
                                        <span>{event.location}</span>
                                      </div>
                                    )}
                                    {event.isOnline && event.meetingLink && (
                                      <div className="flex items-center gap-1 text-sm text-primary mt-1">
                                        <Video className="w-3 h-3 text-primary" />
                                        <span>Online meeting</span>
                                      </div>
                                    )}
                                  </div>
                                  
                                  <div className="flex items-center gap-2 ml-4">
                                    {event.priority === 'high' && (
                                      <Badge variant="destructive" className="text-xs">High</Badge>
                                    )}
                                    <Badge variant="outline" className="text-xs">
                                      {event.category}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      ))
                    )}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Event Detail Dialog */}
      {selectedEvent && (
        <Dialog open={showEventDialog} onOpenChange={setShowEventDialog}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <div 
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: selectedEvent.calendarSource.color }}
                ></div>
                {selectedEvent.title}
              </DialogTitle>
            </DialogHeader>
            
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span>
                  {formatDate(selectedEvent.start, 'MMM d, h:mm a')} - {formatDate(selectedEvent.end, 'h:mm a')}
                </span>
              </div>
              
              {selectedEvent.location && (
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4 text-muted-foreground" />
                  <span>{selectedEvent.location}</span>
                </div>
              )}
              
              {selectedEvent.isOnline && selectedEvent.meetingLink && (
                <div className="flex items-center gap-2 text-sm text-primary">
                  <Video className="w-4 h-4 text-primary" />
                  <span>Online meeting available</span>
                </div>
              )}
              
              {selectedEvent.attendees.length > 0 && (
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-muted-foreground">Attendees ({selectedEvent.attendees.length})</span>
                  </div>
                  <div className="pl-6 space-y-1">
                    {selectedEvent.attendees.slice(0, 3).map((attendee) => (
                      <div key={attendee.id} className="text-sm text-foreground">
                        {attendee.name} - {attendee.organization}
                      </div>
                    ))}
                    {selectedEvent.attendees.length > 3 && (
                      <div className="text-sm text-muted-foreground">
                        +{selectedEvent.attendees.length - 3} more
                      </div>
                    )}
                  </div>
                </div>
              )}
              
              {selectedEvent.description && (
                <div className="space-y-2">
                  <h4 className="text-sm text-foreground">Description</h4>
                  <p className="text-sm text-muted-foreground">{selectedEvent.description}</p>
                </div>
              )}
            </div>
            
            <div className="flex justify-end gap-2 pt-4">
              <Button variant="outline" onClick={() => setShowEventDialog(false)}>
                Close
              </Button>
              {selectedEvent.isOnline && selectedEvent.meetingLink && (
                <Button onClick={() => window.open(selectedEvent.meetingLink, '_blank')}>
                  <Link className="w-4 h-4 mr-2" />
                  Join Meeting
                </Button>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}