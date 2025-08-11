import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Checkbox } from './ui/checkbox';
import { 
  Search, 
  Filter, 
  Download, 
  FileText, 
  File, 
  Image, 
  Calendar,
  User,
  Building,
  SortAsc,
  SortDesc
} from 'lucide-react';

interface SearchFilterProps {
  userRole: 'partner' | 'internal';
}

interface SearchResult {
  id: string;
  title: string;
  type: string;
  description: string;
  author: string;
  partner?: string;
  contractId?: string;
  lastModified: string;
  fileSize?: string;
  tags: string[];
  downloadUrl: string;
}

export function SearchFilter({ userRole }: SearchFilterProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTypes, setSelectedTypes] = useState<string[]>([]);
  const [selectedPartner, setSelectedPartner] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const [sortBy, setSortBy] = useState('lastModified');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('desc');
  const [showFilters, setShowFilters] = useState(false);

  // Mock search results
  const mockResults: SearchResult[] = [
    {
      id: '1',
      title: 'Monthly Performance Report - July 2025',
      type: 'Performance Report',
      description: 'Comprehensive performance metrics and KPI analysis for July 2025',
      author: 'John Doe',
      partner: 'TechCorp Solutions',
      contractId: 'CONT-2025-001',
      lastModified: '2025-08-09',
      fileSize: '2.4 MB',
      tags: ['performance', 'monthly', 'kpi'],
      downloadUrl: '#'
    },
    {
      id: '2',
      title: 'Contract Amendment Request Form',
      type: 'Contract Document',
      description: 'Standard template for requesting contract modifications',
      author: 'Legal Team',
      lastModified: '2025-08-08',
      fileSize: '245 KB',
      tags: ['contract', 'amendment', 'template'],
      downloadUrl: '#'
    },
    {
      id: '3',
      title: 'Invoice INV-2025-0234',
      type: 'Invoice',
      description: 'Monthly service invoice for DataFlow Systems',
      author: 'Finance Team',
      partner: 'DataFlow Systems',
      contractId: 'CONT-2025-002',
      lastModified: '2025-08-07',
      fileSize: '180 KB',
      tags: ['invoice', 'payment', 'monthly'],
      downloadUrl: '#'
    },
    {
      id: '4',
      title: 'Compliance Certificate Q2 2025',
      type: 'Compliance Certificate',
      description: 'Quarterly compliance verification for CloudTech Innovations',
      author: 'Compliance Officer',
      partner: 'CloudTech Innovations',
      contractId: 'CONT-2025-003',
      lastModified: '2025-08-06',
      fileSize: '1.1 MB',
      tags: ['compliance', 'quarterly', 'certificate'],
      downloadUrl: '#'
    },
    {
      id: '5',
      title: 'Project Milestone Documentation',
      type: 'Project Document',
      description: 'Detailed milestone achievements and deliverables summary',
      author: 'Project Manager',
      partner: 'SecureNet Partners',
      contractId: 'CONT-2025-004',
      lastModified: '2025-08-05',
      fileSize: '3.7 MB',
      tags: ['project', 'milestone', 'deliverable'],
      downloadUrl: '#'
    }
  ];

  const documentTypes = [
    'Performance Report',
    'Invoice',
    'Contract Document',
    'Compliance Certificate',
    'Project Document',
    'Meeting Minutes',
    'Technical Specification'
  ];

  const partners = Array.from(new Set(mockResults.map(r => r.partner).filter(Boolean))) as string[];

  const getFileIcon = (type: string) => {
    if (type.toLowerCase().includes('image')) return <Image className="w-5 h-5 text-blue-500" />;
    if (type.toLowerCase().includes('report') || type.toLowerCase().includes('document')) {
      return <FileText className="w-5 h-5 text-green-500" />;
    }
    return <File className="w-5 h-5 text-gray-500" />;
  };

  const handleTypeFilter = (type: string, checked: boolean) => {
    if (checked) {
      setSelectedTypes([...selectedTypes, type]);
    } else {
      setSelectedTypes(selectedTypes.filter(t => t !== type));
    }
  };

  const filteredResults = mockResults.filter(result => {
    // Text search
    const matchesSearch = searchTerm === '' || 
      result.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      result.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    // Type filter
    const matchesType = selectedTypes.length === 0 || selectedTypes.includes(result.type);

    // Partner filter (for internal users)
    const matchesPartner = userRole === 'partner' || selectedPartner === 'all' || result.partner === selectedPartner;

    return matchesSearch && matchesType && matchesPartner;
  }).sort((a, b) => {
    const factor = sortOrder === 'asc' ? 1 : -1;
    
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title) * factor;
    } else if (sortBy === 'lastModified') {
      return (new Date(a.lastModified).getTime() - new Date(b.lastModified).getTime()) * factor;
    } else if (sortBy === 'type') {
      return a.type.localeCompare(b.type) * factor;
    }
    
    return 0;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedTypes([]);
    setSelectedPartner('all');
    setDateRange('all');
    setSortBy('lastModified');
    setSortOrder('desc');
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Document Search</h3>
        <p className="text-gray-600">
          Search and filter procurement documents, contracts, and related materials.
        </p>
      </div>

      {/* Search Bar */}
      <Card>
        <CardContent className="p-4">
          <div className="flex items-center space-x-3">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search documents, contracts, reports..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center space-x-2"
            >
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </Button>
            <Button variant="outline" onClick={clearFilters}>
              Clear
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Advanced Filters */}
      {showFilters && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Advanced Filters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Document Types */}
              <div>
                <label className="text-sm font-medium mb-2 block">Document Types</label>
                <div className="space-y-2 max-h-32 overflow-y-auto">
                  {documentTypes.map((type) => (
                    <div key={type} className="flex items-center space-x-2">
                      <Checkbox
                        id={type}
                        checked={selectedTypes.includes(type)}
                        onCheckedChange={(checked) => handleTypeFilter(type, checked as boolean)}
                      />
                      <label htmlFor={type} className="text-sm text-gray-700 cursor-pointer">
                        {type}
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              {/* Partner Filter (Internal Users) */}
              {userRole === 'internal' && (
                <div>
                  <label className="text-sm font-medium mb-2 block">Partner</label>
                  <Select value={selectedPartner} onValueChange={setSelectedPartner}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Partners</SelectItem>
                      {partners.map(partner => (
                        <SelectItem key={partner} value={partner}>{partner}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Date Range */}
              <div>
                <label className="text-sm font-medium mb-2 block">Date Range</label>
                <Select value={dateRange} onValueChange={setDateRange}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Time</SelectItem>
                    <SelectItem value="today">Today</SelectItem>
                    <SelectItem value="week">Last Week</SelectItem>
                    <SelectItem value="month">Last Month</SelectItem>
                    <SelectItem value="quarter">Last Quarter</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Sort Options */}
              <div>
                <label className="text-sm font-medium mb-2 block">Sort By</label>
                <div className="flex space-x-2">
                  <Select value={sortBy} onValueChange={setSortBy}>
                    <SelectTrigger className="flex-1">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="lastModified">Last Modified</SelectItem>
                      <SelectItem value="title">Title</SelectItem>
                      <SelectItem value="type">Type</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
                    className="px-3"
                  >
                    {sortOrder === 'asc' ? <SortAsc className="w-4 h-4" /> : <SortDesc className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Results Summary */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          {filteredResults.length} results found
          {searchTerm && ` for "${searchTerm}"`}
        </p>
        <Button variant="outline" size="sm">
          <Download className="w-4 h-4 mr-2" />
          Export Results
        </Button>
      </div>

      {/* Search Results */}
      <div className="space-y-4">
        {filteredResults.map((result) => (
          <Card key={result.id} className="hover:shadow-md transition-shadow">
            <CardContent className="p-4">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 mt-1">
                  {getFileIcon(result.type)}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900 hover:text-blue-600 cursor-pointer truncate">
                        {result.title}
                      </h4>
                      <p className="text-sm text-gray-600 mt-1">{result.description}</p>
                    </div>
                    <Button variant="outline" size="sm" className="ml-4 flex-shrink-0">
                      <Download className="w-3 h-3 mr-1" />
                      Download
                    </Button>
                  </div>
                  
                  <div className="flex items-center space-x-4 text-xs text-gray-500 mb-2">
                    <div className="flex items-center space-x-1">
                      <User className="w-3 h-3" />
                      <span>{result.author}</span>
                    </div>
                    {result.partner && userRole === 'internal' && (
                      <div className="flex items-center space-x-1">
                        <Building className="w-3 h-3" />
                        <span>{result.partner}</span>
                      </div>
                    )}
                    <div className="flex items-center space-x-1">
                      <Calendar className="w-3 h-3" />
                      <span>Modified {result.lastModified}</span>
                    </div>
                    {result.fileSize && (
                      <span>{result.fileSize}</span>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Badge variant="secondary">{result.type}</Badge>
                    {result.contractId && (
                      <Badge variant="outline">{result.contractId}</Badge>
                    )}
                    {result.tags.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
        
        {filteredResults.length === 0 && (
          <Card>
            <CardContent className="text-center py-12">
              <Search className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
              <p className="text-gray-600 mb-4">
                Try adjusting your search terms or filters to find what you're looking for.
              </p>
              <Button variant="outline" onClick={clearFilters}>
                Clear All Filters
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}