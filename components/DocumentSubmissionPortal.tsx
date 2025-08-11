import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  Upload, 
  File, 
  X, 
  CheckCircle, 
  AlertCircle, 
  FileText,
  Image,
  FileSpreadsheet
} from 'lucide-react';

interface DocumentSubmissionPortalProps {
  userRole: 'partner' | 'internal';
}

interface UploadedFile {
  id: string;
  name: string;
  size: number;
  type: string;
  status: 'uploading' | 'complete' | 'error';
  progress: number;
}

export function DocumentSubmissionPortal({ userRole }: DocumentSubmissionPortalProps) {
  const [files, setFiles] = useState<UploadedFile[]>([]);
  const [dragActive, setDragActive] = useState(false);
  const [formData, setFormData] = useState({
    documentType: '',
    category: '',
    description: '',
    contractId: '',
    urgency: 'normal'
  });

  // Mock recent submissions
  const recentSubmissions = [
    {
      id: 1,
      name: 'Monthly_Performance_Report_July2025.pdf',
      type: 'Performance Report',
      submittedDate: '2025-08-09',
      status: 'approved',
      reviewer: 'Sarah Johnson'
    },
    {
      id: 2,
      name: 'Invoice_INV-2025-0234.pdf',
      type: 'Invoice',
      submittedDate: '2025-08-08',
      status: 'pending',
      reviewer: 'Mike Chen'
    },
    {
      id: 3,
      name: 'Contract_Amendment_Draft.docx',
      type: 'Contract Document',
      submittedDate: '2025-08-07',
      status: 'revision_required',
      reviewer: 'Lisa Wong'
    }
  ];

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, []);

  const handleFiles = (fileList: FileList) => {
    const newFiles: UploadedFile[] = Array.from(fileList).map((file, index) => ({
      id: `${Date.now()}_${index}`,
      name: file.name,
      size: file.size,
      type: file.type,
      status: 'uploading' as const,
      progress: 0
    }));

    setFiles(prev => [...prev, ...newFiles]);

    // Simulate upload progress
    newFiles.forEach((file) => {
      const interval = setInterval(() => {
        setFiles(prevFiles => 
          prevFiles.map(f => {
            if (f.id === file.id) {
              const newProgress = Math.min(f.progress + Math.random() * 30, 100);
              return {
                ...f,
                progress: newProgress,
                status: newProgress === 100 ? 'complete' : 'uploading'
              };
            }
            return f;
          })
        );
      }, 500);

      setTimeout(() => clearInterval(interval), 3000);
    });
  };

  const removeFile = (id: string) => {
    setFiles(files.filter(f => f.id !== id));
  };

  const getFileIcon = (type: string) => {
    if (type.includes('image')) return <Image className="w-5 h-5 text-blue-500" />;
    if (type.includes('spreadsheet') || type.includes('excel')) return <FileSpreadsheet className="w-5 h-5 text-green-500" />;
    return <FileText className="w-5 h-5 text-gray-500" />;
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'approved':
        return <Badge className="bg-green-100 text-green-800">Approved</Badge>;
      case 'pending':
        return <Badge className="bg-yellow-100 text-yellow-800">Pending Review</Badge>;
      case 'revision_required':
        return <Badge className="bg-red-100 text-red-800">Revision Required</Badge>;
      default:
        return <Badge variant="secondary">Unknown</Badge>;
    }
  };

  const handleSubmit = () => {
    // Mock submission logic
    console.log('Submitting:', { files, formData });
    
    // Reset form
    setFiles([]);
    setFormData({
      documentType: '',
      category: '',
      description: '',
      contractId: '',
      urgency: 'normal'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Document Submission</h3>
        <p className="text-gray-600">Upload and submit documents for review and approval.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Section */}
        <Card>
          <CardHeader>
            <CardTitle>Upload Documents</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Drag and Drop Zone */}
            <div
              className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
                dragActive 
                  ? 'border-blue-500 bg-blue-50' 
                  : 'border-gray-300 hover:border-gray-400'
              }`}
              onDragEnter={handleDrag}
              onDragLeave={handleDrag}
              onDragOver={handleDrag}
              onDrop={handleDrop}
            >
              <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
              <p className="text-sm text-gray-600 mb-2">
                Drag and drop files here, or 
                <label className="text-blue-600 hover:text-blue-700 cursor-pointer ml-1">
                  browse
                  <input
                    type="file"
                    multiple
                    className="hidden"
                    onChange={(e) => e.target.files && handleFiles(e.target.files)}
                  />
                </label>
              </p>
              <p className="text-xs text-gray-500">
                Supports PDF, DOC, XLS, JPG, PNG (max 50MB per file)
              </p>
            </div>

            {/* File List */}
            {files.length > 0 && (
              <div className="space-y-2">
                {files.map((file) => (
                  <div key={file.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                    {getFileIcon(file.type)}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">{file.name}</p>
                      <p className="text-xs text-gray-500">
                        {(file.size / 1024 / 1024).toFixed(2)} MB
                      </p>
                      {file.status === 'uploading' && (
                        <Progress value={file.progress} className="mt-1" />
                      )}
                    </div>
                    <div className="flex items-center space-x-2">
                      {file.status === 'complete' && (
                        <CheckCircle className="w-4 h-4 text-green-600" />
                      )}
                      {file.status === 'error' && (
                        <AlertCircle className="w-4 h-4 text-red-600" />
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => removeFile(file.id)}
                        className="h-6 w-6 p-0"
                      >
                        <X className="h-3 w-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Metadata Form */}
            <div className="grid grid-cols-1 gap-4">
              <div>
                <Label htmlFor="documentType">Document Type</Label>
                <Select value={formData.documentType} onValueChange={(value) => setFormData({...formData, documentType: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select document type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="performance_report">Performance Report</SelectItem>
                    <SelectItem value="invoice">Invoice</SelectItem>
                    <SelectItem value="contract_document">Contract Document</SelectItem>
                    <SelectItem value="compliance_certificate">Compliance Certificate</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="contractId">Contract ID</Label>
                <Input
                  id="contractId"
                  value={formData.contractId}
                  onChange={(e) => setFormData({...formData, contractId: e.target.value})}
                  placeholder="e.g., CONT-2025-001"
                />
              </div>

              <div>
                <Label htmlFor="description">Description</Label>
                <Textarea
                  id="description"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Brief description of the document..."
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="urgency">Priority Level</Label>
                <Select value={formData.urgency} onValueChange={(value) => setFormData({...formData, urgency: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="normal">Normal</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              onClick={handleSubmit}
              disabled={files.length === 0 || files.some(f => f.status === 'uploading')}
              className="w-full"
            >
              Submit Documents
            </Button>
          </CardContent>
        </Card>

        {/* Recent Submissions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentSubmissions.map((submission) => (
                <div key={submission.id} className="border rounded-lg p-3">
                  <div className="flex items-start justify-between mb-2">
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-gray-900 truncate">{submission.name}</p>
                      <p className="text-sm text-gray-500">{submission.type}</p>
                    </div>
                    {getStatusBadge(submission.status)}
                  </div>
                  <div className="text-xs text-gray-500">
                    <p>Submitted: {submission.submittedDate}</p>
                    <p>Reviewer: {submission.reviewer}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}