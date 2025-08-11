import React, { useState, useEffect, useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from './ui/table';
import { Checkbox } from './ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem } from './ui/command';
import { sharePointService } from '../services/sharepoint-api';
import { 
  ChevronDown, 
  ChevronUp, 
  Filter, 
  Plus, 
  Upload, 
  FileText, 
  Image, 
  Download, 
  Edit3, 
  Trash2, 
  Eye, 
  Search,
  X,
  Settings,
  Grid3X3,
  List,
  Calendar,
  Users,
  MoreHorizontal,
  Check,
  FolderPlus,
  File
} from 'lucide-react';

interface Document {
  id: string;
  name: string;
  type: string;
  size: number;
  lastModified: string;
  createdBy: string;
  status: string;
  category: string;
  tags: string[];
  downloadUrl?: string;
  webUrl?: string;
  thumbnail?: string;
}

interface DocumentView {
  id: string;
  name: string;
  type: 'system' | 'custom';
  columns: string[];
  sortBy?: string;
  sortDirection?: 'asc' | 'desc';
  filters?: Record<string, any>;
  groupBy?: string;
}

interface SharePointDocumentLibraryProps {
  siteUrl: string;
  libraryName: string;
  userRole: 'partner' | 'internal' | 'editor';
  onDocumentClick?: (document: Document) => void;
}

export function SharePointDocumentLibrary({ 
  siteUrl, 
  libraryName, 
  userRole, 
  onDocumentClick 
}: SharePointDocumentLibraryProps) {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDocuments, setSelectedDocuments] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<string>('lastModified');
  const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc');
  const [searchTerm, setSearchTerm] = useState('');
  const [filters, setFilters] = useState<Record<string, string>>({});
  const [currentView, setCurrentView] = useState<string>('all-documents');
  const [viewMode, setViewMode] = useState<'list' | 'tiles'>('list');
  const [isUploadDialogOpen, setIsUploadDialogOpen] = useState(false);
  const [isNewDocumentDialogOpen, setIsNewDocumentDialogOpen] = useState(false);
  const [isViewDialogOpen, setIsViewDialogOpen] = useState(false);
  const [newViewName, setNewViewName] = useState('');
  const [selectedColumns, setSelectedColumns] = useState<string[]>([]);

  // Mock document data - replace with actual SharePoint data
  const mockDocuments: Document[] = [
    {
      id: '1',
      name: 'Contract_Template_2025.docx',
      type: 'document',
      size: 245760,
      lastModified: '2025-08-10T14:30:00Z',
      createdBy: 'John Smith',
      status: 'Published',
      category: 'Contract Templates',
      tags: ['contract', 'template', '2025']
    },
    {
      id: '2',
      name: 'Performance_Report_Q2.xlsx',
      type: 'spreadsheet',
      size: 512000,
      lastModified: '2025-08-09T16:45:00Z',
      createdBy: 'Sarah Johnson',
      status: 'Draft',
      category: 'Reports',
      tags: ['performance', 'quarterly', 'metrics']
    },
    {
      id: '3',
      name: 'Partner_Guidelines.pdf',
      type: 'pdf',
      size: 1024000,
      lastModified: '2025-08-08T10:15:00Z',
      createdBy: 'Mike Davis',
      status: 'Published',
      category: 'Guidelines',
      tags: ['guidelines', 'partner', 'compliance']
    },
    {
      id: '4',
      name: 'Meeting_Notes_Aug.docx',
      type: 'document',
      size: 89600,
      lastModified: '2025-08-07T13:20:00Z',
      createdBy: 'Lisa Chen',
      status: 'Draft',
      category: 'Meeting Notes',
      tags: ['meeting', 'notes', 'august']
    },
    {
      id: '5',
      name: 'Budget_Presentation.pptx',
      type: 'presentation',
      size: 2048000,
      lastModified: '2025-08-06T11:30:00Z',
      createdBy: 'Robert Wilson',
      status: 'Published',
      category: 'Presentations',
      tags: ['budget', 'presentation', 'finance']
    }
  ];

  // Predefined views
  const predefinedViews: DocumentView[] = [
    {
      id: 'all-documents',
      name: 'All Documents',
      type: 'system',
      columns: ['name', 'lastModified', 'createdBy', 'size', 'status'],
      sortBy: 'lastModified',
      sortDirection: 'desc'
    },
    {
      id: 'recent',
      name: 'Recently Added',
      type: 'system',
      columns: ['name', 'lastModified', 'createdBy', 'size'],
      sortBy: 'lastModified',
      sortDirection: 'desc'
    },
    {
      id: 'my-documents',
      name: 'My Documents',
      type: 'system',
      columns: ['name', 'lastModified', 'size', 'status'],
      sortBy: 'lastModified',
      sortDirection: 'desc'
    },
    {
      id: 'shared',
      name: 'Shared with Everyone',
      type: 'system',
      columns: ['name', 'lastModified', 'createdBy', 'category'],
      sortBy: 'name',
      sortDirection: 'asc'
    }
  ];

  const [views, setViews] = useState<DocumentView[]>(predefinedViews);

  // Available columns for the library
  const availableColumns = [
    { id: 'name', label: 'Name', type: 'text' },
    { id: 'lastModified', label: 'Modified', type: 'date' },
    { id: 'createdBy', label: 'Created By', type: 'text' },
    { id: 'size', label: 'File Size', type: 'number' },
    { id: 'status', label: 'Status', type: 'choice' },
    { id: 'category', label: 'Category', type: 'choice' },
    { id: 'tags', label: 'Tags', type: 'multiChoice' },
    { id: 'type', label: 'Type', type: 'choice' }
  ];

  useEffect(() => {
    loadDocuments();
  }, [siteUrl, libraryName]);

  const loadDocuments = async () => {
    setLoading(true);
    try {
      if (sharePointService.isAuthenticated()) {
        const docs = await sharePointService.getUserDocuments(siteUrl, libraryName);
        setDocuments(docs.map(doc => ({
          id: doc.id,
          name: doc.name,
          type: getFileType(doc.name),
          size: doc.size,
          lastModified: doc.lastModified,
          createdBy: doc.createdBy || 'Unknown',
          status: 'Published',
          category: 'Documents',
          tags: [],
          downloadUrl: doc.downloadUrl,
          webUrl: doc.webUrl,
          thumbnail: doc.thumbnail
        })));
      } else {
        // Use mock data for demo
        setDocuments(mockDocuments);
      }
    } catch (error) {
      console.error('Error loading documents:', error);
      setDocuments(mockDocuments);
    } finally {
      setLoading(false);
    }
  };

  const getFileType = (fileName: string): string => {
    const extension = fileName.split('.').pop()?.toLowerCase();
    switch (extension) {
      case 'doc':
      case 'docx':
        return 'document';
      case 'xls':
      case 'xlsx':
        return 'spreadsheet';
      case 'ppt':
      case 'pptx':
        return 'presentation';
      case 'pdf':
        return 'pdf';
      case 'jpg':
      case 'jpeg':
      case 'png':
      case 'gif':
        return 'image';
      default:
        return 'file';
    }
  };

  const getFileIcon = (type: string) => {
    switch (type) {
      case 'document':
        return <FileText className="w-4 h-4 text-blue-600" />;
      case 'spreadsheet':
        return <Grid3X3 className="w-4 h-4 text-green-600" />;
      case 'presentation':
        return <FileText className="w-4 h-4 text-orange-600" />;
      case 'pdf':
        return <FileText className="w-4 h-4 text-red-600" />;
      case 'image':
        return <Image className="w-4 h-4 text-purple-600" />;
      default:
        return <File className="w-4 h-4 text-gray-600" />;
    }
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Filter and sort documents
  const filteredAndSortedDocuments = useMemo(() => {
    let filtered = documents.filter(doc => {
      // Search filter
      if (searchTerm && !doc.name.toLowerCase().includes(searchTerm.toLowerCase())) {
        return false;
      }

      // Column filters
      for (const [column, value] of Object.entries(filters)) {
        if (value && doc[column as keyof Document] !== value) {
          return false;
        }
      }

      // View-specific filters
      const view = views.find(v => v.id === currentView);
      if (view?.id === 'my-documents') {
        // Filter to current user's documents (mock for demo)
        return doc.createdBy === 'Current User';
      }

      return true;
    });

    // Sort documents
    filtered.sort((a, b) => {
      const aValue = a[sortBy as keyof Document];
      const bValue = b[sortBy as keyof Document];

      if (sortBy === 'size') {
        return sortDirection === 'asc' ? 
          (a.size - b.size) : 
          (b.size - a.size);
      }

      if (sortBy === 'lastModified') {
        const aDate = new Date(a.lastModified).getTime();
        const bDate = new Date(b.lastModified).getTime();
        return sortDirection === 'asc' ? (aDate - bDate) : (bDate - aDate);
      }

      const aStr = String(aValue).toLowerCase();
      const bStr = String(bValue).toLowerCase();
      
      if (sortDirection === 'asc') {
        return aStr.localeCompare(bStr);
      } else {
        return bStr.localeCompare(aStr);
      }
    });

    return filtered;
  }, [documents, searchTerm, filters, sortBy, sortDirection, currentView, views]);

  const handleSort = (column: string) => {
    if (sortBy === column) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(column);
      setSortDirection('asc');
    }
  };

  const handleSelectDocument = (documentId: string) => {
    setSelectedDocuments(prev => 
      prev.includes(documentId) 
        ? prev.filter(id => id !== documentId)
        : [...prev, documentId]
    );
  };

  const handleSelectAll = () => {
    if (selectedDocuments.length === filteredAndSortedDocuments.length) {
      setSelectedDocuments([]);
    } else {
      setSelectedDocuments(filteredAndSortedDocuments.map(doc => doc.id));
    }
  };

  const handleCreateDocument = async (type: string) => {
    // Mock document creation - integrate with Office Online or SharePoint
    const newDoc: Document = {
      id: Date.now().toString(),
      name: `New ${type}.${type === 'Word Document' ? 'docx' : type === 'Excel Workbook' ? 'xlsx' : 'pptx'}`,
      type: type === 'Word Document' ? 'document' : type === 'Excel Workbook' ? 'spreadsheet' : 'presentation',
      size: 0,
      lastModified: new Date().toISOString(),
      createdBy: 'Current User',
      status: 'Draft',
      category: 'Documents',
      tags: []
    };

    setDocuments(prev => [newDoc, ...prev]);
    setIsNewDocumentDialogOpen(false);
  };

  const handleUploadDocument = async (files: FileList | null) => {
    if (!files) return;

    for (const file of Array.from(files)) {
      try {
        if (sharePointService.isAuthenticated()) {
          await sharePointService.submitDocument(siteUrl, libraryName, file, {});
        }
        
        // Add to local state for demo
        const newDoc: Document = {
          id: Date.now().toString(),
          name: file.name,
          type: getFileType(file.name),
          size: file.size,
          lastModified: new Date().toISOString(),
          createdBy: 'Current User',
          status: 'Published',
          category: 'Documents',
          tags: []
        };

        setDocuments(prev => [newDoc, ...prev]);
      } catch (error) {
        console.error('Upload failed:', error);
      }
    }

    setIsUploadDialogOpen(false);
  };

  const handleCreateView = () => {
    if (!newViewName) return;

    const newView: DocumentView = {
      id: newViewName.toLowerCase().replace(/\s+/g, '-'),
      name: newViewName,
      type: 'custom',
      columns: selectedColumns.length > 0 ? selectedColumns : ['name', 'lastModified', 'createdBy'],
      sortBy: 'lastModified',
      sortDirection: 'desc'
    };

    setViews(prev => [...prev, newView]);
    setCurrentView(newView.id);
    setIsViewDialogOpen(false);
    setNewViewName('');
    setSelectedColumns([]);
  };

  const currentViewData = views.find(v => v.id === currentView);

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading documents...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">{libraryName}</h2>
          <p className="text-sm text-gray-600">{filteredAndSortedDocuments.length} items</p>
        </div>

        <div className="flex items-center space-x-2">
          {/* View Mode Toggle */}
          <div className="flex border rounded">
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
              className="rounded-r-none"
            >
              <List className="w-4 h-4" />
            </Button>
            <Button
              variant={viewMode === 'tiles' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('tiles')}
              className="rounded-l-none"
            >
              <Grid3X3 className="w-4 h-4" />
            </Button>
          </div>

          {/* New Document */}
          <Dialog open={isNewDocumentDialogOpen} onOpenChange={setIsNewDocumentDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Plus className="w-4 h-4 mr-1" />
                New
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create New Document</DialogTitle>
                <DialogDescription>
                  Choose the type of document to create
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-2">
                <Button onClick={() => handleCreateDocument('Word Document')} className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  Word Document
                </Button>
                <Button onClick={() => handleCreateDocument('Excel Workbook')} className="w-full justify-start">
                  <Grid3X3 className="w-4 h-4 mr-2" />
                  Excel Workbook
                </Button>
                <Button onClick={() => handleCreateDocument('PowerPoint Presentation')} className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  PowerPoint Presentation
                </Button>
                <Button onClick={() => setIsUploadDialogOpen(true)} className="w-full justify-start">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Existing File
                </Button>
              </div>
            </DialogContent>
          </Dialog>

          {/* Upload Dialog */}
          <Dialog open={isUploadDialogOpen} onOpenChange={setIsUploadDialogOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Upload Documents</DialogTitle>
                <DialogDescription>
                  Select files to upload to the document library
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                  <p className="text-sm text-gray-600 mb-2">Drag files here or click to browse</p>
                  <input
                    type="file"
                    multiple
                    onChange={(e) => handleUploadDocument(e.target.files)}
                    className="hidden"
                    id="file-upload"
                  />
                  <label htmlFor="file-upload">
                    <Button variant="outline" size="sm" asChild>
                      <span>Browse Files</span>
                    </Button>
                  </label>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Toolbar */}
      <div className="flex items-center justify-between border-b pb-4">
        {/* Views */}
        <div className="flex items-center space-x-2">
          <Select value={currentView} onValueChange={setCurrentView}>
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {views.map(view => (
                <SelectItem key={view.id} value={view.id}>
                  {view.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Dialog open={isViewDialogOpen} onOpenChange={setIsViewDialogOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-1" />
                Create View
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Create Custom View</DialogTitle>
                <DialogDescription>
                  Create a custom view with selected columns and filters
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="view-name">View Name</Label>
                  <Input
                    id="view-name"
                    value={newViewName}
                    onChange={(e) => setNewViewName(e.target.value)}
                    placeholder="Enter view name"
                  />
                </div>
                <div>
                  <Label>Columns to Display</Label>
                  <div className="mt-2 space-y-2">
                    {availableColumns.map(column => (
                      <div key={column.id} className="flex items-center space-x-2">
                        <Checkbox
                          id={column.id}
                          checked={selectedColumns.includes(column.id)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              setSelectedColumns(prev => [...prev, column.id]);
                            } else {
                              setSelectedColumns(prev => prev.filter(id => id !== column.id));
                            }
                          }}
                        />
                        <Label htmlFor={column.id}>{column.label}</Label>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={() => setIsViewDialogOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={handleCreateView} disabled={!newViewName}>
                    Create View
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Search and Filters */}
        <div className="flex items-center space-x-2">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Search documents..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>

          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline" size="sm">
                <Filter className="w-4 h-4 mr-1" />
                Filter
                {Object.keys(filters).length > 0 && (
                  <Badge className="ml-1 px-1 py-0 text-xs">
                    {Object.keys(filters).length}
                  </Badge>
                )}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">
              <div className="space-y-4">
                <h4 className="font-medium">Filter Documents</h4>
                
                <div>
                  <Label>Status</Label>
                  <Select 
                    value={filters.status || ''} 
                    onValueChange={(value) => setFilters(prev => ({ ...prev, status: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All statuses" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All statuses</SelectItem>
                      <SelectItem value="Published">Published</SelectItem>
                      <SelectItem value="Draft">Draft</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label>Category</Label>
                  <Select 
                    value={filters.category || ''} 
                    onValueChange={(value) => setFilters(prev => ({ ...prev, category: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="All categories" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="">All categories</SelectItem>
                      <SelectItem value="Contract Templates">Contract Templates</SelectItem>
                      <SelectItem value="Reports">Reports</SelectItem>
                      <SelectItem value="Guidelines">Guidelines</SelectItem>
                      <SelectItem value="Meeting Notes">Meeting Notes</SelectItem>
                      <SelectItem value="Presentations">Presentations</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="flex justify-end space-x-2">
                  <Button variant="outline" size="sm" onClick={() => setFilters({})}>
                    Clear
                  </Button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      {/* Document List */}
      {viewMode === 'list' ? (
        <div className="border rounded-lg overflow-hidden">
          <Table>
            <TableHeader>
              <TableRow className="bg-gray-50">
                <TableHead className="w-12">
                  <Checkbox
                    checked={selectedDocuments.length === filteredAndSortedDocuments.length && filteredAndSortedDocuments.length > 0}
                    onCheckedChange={handleSelectAll}
                  />
                </TableHead>
                {currentViewData?.columns.map(column => {
                  const columnDef = availableColumns.find(c => c.id === column);
                  return (
                    <TableHead key={column} className="cursor-pointer" onClick={() => handleSort(column)}>
                      <div className="flex items-center space-x-1">
                        <span>{columnDef?.label}</span>
                        {sortBy === column && (
                          sortDirection === 'asc' ? 
                            <ChevronUp className="w-4 h-4" /> : 
                            <ChevronDown className="w-4 h-4" />
                        )}
                      </div>
                    </TableHead>
                  );
                })}
                <TableHead className="w-12"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAndSortedDocuments.map(document => (
                <TableRow key={document.id} className="hover:bg-gray-50">
                  <TableCell>
                    <Checkbox
                      checked={selectedDocuments.includes(document.id)}
                      onCheckedChange={() => handleSelectDocument(document.id)}
                    />
                  </TableCell>
                  {currentViewData?.columns.map(column => (
                    <TableCell key={column}>
                      {column === 'name' && (
                        <div className="flex items-center space-x-2">
                          {getFileIcon(document.type)}
                          <span 
                            className="text-blue-600 hover:underline cursor-pointer"
                            onClick={() => onDocumentClick?.(document)}
                          >
                            {document.name}
                          </span>
                        </div>
                      )}
                      {column === 'size' && formatFileSize(document.size)}
                      {column === 'lastModified' && formatDate(document.lastModified)}
                      {column === 'status' && (
                        <Badge className={
                          document.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                        }>
                          {document.status}
                        </Badge>
                      )}
                      {column === 'tags' && (
                        <div className="flex flex-wrap gap-1">
                          {document.tags.slice(0, 2).map(tag => (
                            <Badge key={tag} variant="outline" className="text-xs">
                              {tag}
                            </Badge>
                          ))}
                          {document.tags.length > 2 && (
                            <span className="text-xs text-gray-500">+{document.tags.length - 2}</span>
                          )}
                        </div>
                      )}
                      {!['name', 'size', 'lastModified', 'status', 'tags'].includes(column) && 
                        document[column as keyof Document]
                      }
                    </TableCell>
                  ))}
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onDocumentClick?.(document)}>
                          <Eye className="w-4 h-4 mr-2" />
                          View
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Edit3 className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      ) : (
        /* Tile View */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredAndSortedDocuments.map(document => (
            <Card key={document.id} className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    {getFileIcon(document.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 
                      className="text-sm font-medium text-blue-600 hover:underline truncate"
                      onClick={() => onDocumentClick?.(document)}
                    >
                      {document.name}
                    </h4>
                    <p className="text-xs text-gray-500 mt-1">
                      Modified {formatDate(document.lastModified)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {document.createdBy} • {formatFileSize(document.size)}
                    </p>
                    <div className="mt-2">
                      <Badge className={
                        document.status === 'Published' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
                      }>
                        {document.status}
                      </Badge>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {filteredAndSortedDocuments.length === 0 && (
        <div className="text-center py-12">
          <FileText className="w-16 h-16 mx-auto mb-4 text-gray-400" />
          <h3 className="text-lg font-medium text-gray-800 mb-2">No documents found</h3>
          <p className="text-gray-600 mb-4">
            {searchTerm || Object.keys(filters).length > 0 
              ? 'Try adjusting your search or filters'
              : 'Upload your first document to get started'
            }
          </p>
          <Button onClick={() => setIsUploadDialogOpen(true)}>
            <Upload className="w-4 h-4 mr-2" />
            Upload Document
          </Button>
        </div>
      )}
    </div>
  );
}