import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Progress } from '@/components/ui/progress';
import { 
  Upload, 
  Download, 
  FileSpreadsheet, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  FileCheck,
  Database,
  Settings,
  Play
} from 'lucide-react';
import { toast } from 'sonner';

export default function DataImportExport() {
  const [importFile, setImportFile] = useState<File | null>(null);
  const [importType, setImportType] = useState<string>('inventory');
  const [exportType, setExportType] = useState<string>('inventory');
  const [exportFormat, setExportFormat] = useState<string>('csv');
  const [isImporting, setIsImporting] = useState(false);
  const [isExporting, setIsExporting] = useState(false);
  const [importProgress, setImportProgress] = useState(0);
  const [showFieldMapping, setShowFieldMapping] = useState(false);
  const [importPreview, setImportPreview] = useState<any[]>([]);

  const dataTypes = [
    { value: 'inventory', label: 'Inventory Items', icon: <Database className="h-4 w-4" /> },
    { value: 'sales', label: 'Sales Transactions', icon: <FileText className="h-4 w-4" /> },
    { value: 'employees', label: 'Employee Data', icon: <FileText className="h-4 w-4" /> },
    { value: 'customers', label: 'Customer Data', icon: <FileText className="h-4 w-4" /> },
    { value: 'accounting', label: 'Accounting Data', icon: <FileText className="h-4 w-4" /> },
    { value: 'crm', label: 'CRM Data', icon: <FileText className="h-4 w-4" /> },
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === 'text/csv' || file.type === 'application/vnd.ms-excel' || 
          file.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet') {
        setImportFile(file);
        toast.success(`File selected: ${file.name}`);
        // Simulate preview generation
        setTimeout(() => {
          setImportPreview([
            { name: 'Sample Item 1', quantity: 100, price: 29.99 },
            { name: 'Sample Item 2', quantity: 50, price: 49.99 },
            { name: 'Sample Item 3', quantity: 75, price: 19.99 },
          ]);
        }, 500);
      } else {
        toast.error('Please select a CSV or Excel file');
      }
    }
  };

  const handleImport = async () => {
    if (!importFile) {
      toast.error('Please select a file to import');
      return;
    }

    setIsImporting(true);
    setImportProgress(0);

    // Simulate import process
    const interval = setInterval(() => {
      setImportProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setIsImporting(false);
          toast.success(`Successfully imported ${importType} data from ${importFile.name}`);
          setImportFile(null);
          setImportPreview([]);
          setShowFieldMapping(false);
          return 100;
        }
        return prev + 10;
      });
    }, 300);
  };

  const handleExport = async () => {
    setIsExporting(true);

    // Simulate export process
    setTimeout(() => {
      const fileName = `tally_${exportType}_export_${Date.now()}.${exportFormat}`;
      toast.success(`Successfully exported ${exportType} data to ${fileName}`);
      setIsExporting(false);
    }, 1500);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-4">
        <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-tech">
          <FileSpreadsheet className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Data Import/Export</h1>
          <p className="text-muted-foreground">
            Unified Business Suite data management with CSV and Excel support
          </p>
        </div>
      </div>

      <Tabs defaultValue="import" className="space-y-6">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="import" className="gap-2">
            <Upload className="h-4 w-4" />
            Import Data
          </TabsTrigger>
          <TabsTrigger value="export" className="gap-2">
            <Download className="h-4 w-4" />
            Export Data
          </TabsTrigger>
        </TabsList>

        {/* Import Tab */}
        <TabsContent value="import" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Upload className="h-5 w-5" />
                Import Data from File
              </CardTitle>
              <CardDescription>
                Upload CSV or Excel files to import data into Tally. Field mapping and validation included.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Data Type Selection */}
              <div className="space-y-2">
                <Label>Data Type</Label>
                <Select value={importType} onValueChange={setImportType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {dataTypes.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center gap-2">
                          {type.icon}
                          {type.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* File Upload */}
              <div className="space-y-2">
                <Label>Select File</Label>
                <div className="flex items-center gap-4">
                  <Input
                    type="file"
                    accept=".csv,.xlsx,.xls"
                    onChange={handleFileSelect}
                    className="flex-1"
                  />
                  {importFile && (
                    <Badge variant="secondary" className="gap-2">
                      <FileCheck className="h-3 w-3" />
                      {importFile.name}
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground">
                  Supported formats: CSV, Excel (.xlsx, .xls)
                </p>
              </div>

              {/* Preview */}
              {importPreview.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Label>Data Preview</Label>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowFieldMapping(!showFieldMapping)}
                    >
                      <Settings className="h-4 w-4 mr-2" />
                      {showFieldMapping ? 'Hide' : 'Show'} Field Mapping
                    </Button>
                  </div>
                  
                  <div className="rounded-lg border overflow-hidden">
                    <div className="overflow-x-auto">
                      <table className="w-full text-sm">
                        <thead className="bg-muted">
                          <tr>
                            <th className="px-4 py-2 text-left font-medium">Name</th>
                            <th className="px-4 py-2 text-left font-medium">Quantity</th>
                            <th className="px-4 py-2 text-left font-medium">Price</th>
                          </tr>
                        </thead>
                        <tbody>
                          {importPreview.map((row, idx) => (
                            <tr key={idx} className="border-t">
                              <td className="px-4 py-2">{row.name}</td>
                              <td className="px-4 py-2">{row.quantity}</td>
                              <td className="px-4 py-2">${row.price}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  <Alert>
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    <AlertDescription>
                      Preview shows first 3 rows. Total rows to import: {importPreview.length}
                    </AlertDescription>
                  </Alert>
                </div>
              )}

              {/* Field Mapping */}
              {showFieldMapping && importPreview.length > 0 && (
                <div className="space-y-3 p-4 rounded-lg border bg-muted/50">
                  <h4 className="font-semibold flex items-center gap-2">
                    <ArrowRight className="h-4 w-4" />
                    Field Mapping
                  </h4>
                  <div className="grid gap-3">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs">CSV Column</Label>
                        <Input value="name" disabled className="bg-background" />
                      </div>
                      <div>
                        <Label className="text-xs">Tally Field</Label>
                        <Select defaultValue="name">
                          <SelectTrigger className="bg-background">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="name">Product Name</SelectItem>
                            <SelectItem value="description">Description</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label className="text-xs">CSV Column</Label>
                        <Input value="quantity" disabled className="bg-background" />
                      </div>
                      <div>
                        <Label className="text-xs">Tally Field</Label>
                        <Select defaultValue="quantity">
                          <SelectTrigger className="bg-background">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="quantity">Quantity</SelectItem>
                            <SelectItem value="stock">Stock Level</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Import Progress */}
              {isImporting && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Importing data...</span>
                    <span className="font-semibold">{importProgress}%</span>
                  </div>
                  <Progress value={importProgress} />
                </div>
              )}

              {/* Import Button */}
              <div className="flex gap-3">
                <Button
                  onClick={handleImport}
                  disabled={!importFile || isImporting}
                  className="btn-modern btn-primary"
                >
                  {isImporting ? (
                    <>
                      <Play className="h-4 w-4 mr-2 animate-spin" />
                      Importing...
                    </>
                  ) : (
                    <>
                      <Upload className="h-4 w-4 mr-2" />
                      Start Import
                    </>
                  )}
                </Button>
                {importFile && !isImporting && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      setImportFile(null);
                      setImportPreview([]);
                      setShowFieldMapping(false);
                    }}
                  >
                    Clear
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Import Tips */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Import Tips</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-success flex-shrink-0" />
                <p>Ensure your CSV/Excel file has headers in the first row</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-success flex-shrink-0" />
                <p>Use field mapping to match your columns to Tally fields</p>
              </div>
              <div className="flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 mt-0.5 text-success flex-shrink-0" />
                <p>Preview data before importing to verify accuracy</p>
              </div>
              <div className="flex items-start gap-2">
                <AlertCircle className="h-4 w-4 mt-0.5 text-warning flex-shrink-0" />
                <p>Large imports may take several minutes to process</p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Export Tab */}
        <TabsContent value="export" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Download className="h-5 w-5" />
                Export Data to File
              </CardTitle>
              <CardDescription>
                Download your business data in CSV or Excel format for backup or analysis.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Data Type Selection */}
              <div className="space-y-2">
                <Label>Data Type</Label>
                <Select value={exportType} onValueChange={setExportType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {dataTypes.map(type => (
                      <SelectItem key={type.value} value={type.value}>
                        <div className="flex items-center gap-2">
                          {type.icon}
                          {type.label}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {/* Format Selection */}
              <div className="space-y-2">
                <Label>Export Format</Label>
                <Select value={exportFormat} onValueChange={setExportFormat}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="csv">CSV (.csv)</SelectItem>
                    <SelectItem value="xlsx">Excel (.xlsx)</SelectItem>
                    <SelectItem value="xml">XML (.xml)</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              {/* Export Options */}
              <div className="space-y-3">
                <Label>Export Options</Label>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 p-3 rounded-lg border bg-muted/50">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    <span className="text-sm">Include all fields</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg border bg-muted/50">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    <span className="text-sm">Apply current filters</span>
                  </div>
                  <div className="flex items-center gap-2 p-3 rounded-lg border bg-muted/50">
                    <CheckCircle2 className="h-4 w-4 text-success" />
                    <span className="text-sm">Include metadata</span>
                  </div>
                </div>
              </div>

              {/* Export Button */}
              <Button
                onClick={handleExport}
                disabled={isExporting}
                className="btn-modern btn-primary w-full"
              >
                {isExporting ? (
                  <>
                    <Play className="h-4 w-4 mr-2 animate-spin" />
                    Exporting...
                  </>
                ) : (
                  <>
                    <Download className="h-4 w-4 mr-2" />
                    Export {exportType} Data
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* Export Templates */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Export Templates</CardTitle>
              <CardDescription>
                Pre-configured export templates for common use cases
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button variant="outline" className="w-full justify-start">
                <FileSpreadsheet className="h-4 w-4 mr-2" />
                Complete Business Backup
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <FileText className="h-4 w-4 mr-2" />
                Financial Summary Report
              </Button>
              <Button variant="outline" className="w-full justify-start">
                <Database className="h-4 w-4 mr-2" />
                Inventory Snapshot
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
