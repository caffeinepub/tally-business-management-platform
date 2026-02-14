import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { 
  FileText, 
  Plus, 
  Edit, 
  Trash2, 
  Download,
  Eye,
  Copy
} from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { toast } from 'sonner';
import { HelpTooltip } from './HelpTooltipSystem';

const reportTypes = [
  { value: 'sales', label: 'Sales Report', description: 'Revenue and transaction analysis' },
  { value: 'inventory', label: 'Inventory Report', description: 'Stock levels and product data' },
  { value: 'employee', label: 'Employee Report', description: 'Staff performance and hours' },
  { value: 'loyalty', label: 'Loyalty Report', description: 'Customer rewards and engagement' },
  { value: 'financial', label: 'Financial Summary', description: 'Comprehensive financial overview' },
];

const layoutOptions = [
  { value: 'table', label: 'Table Layout' },
  { value: 'chart', label: 'Chart Layout' },
  { value: 'summary', label: 'Summary Cards' },
  { value: 'detailed', label: 'Detailed List' },
];

export default function ReportingTemplates() {
  const [templates, setTemplates] = useState<any[]>([]);
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [newTemplate, setNewTemplate] = useState({
    name: '',
    type: '',
    layout: '',
    fields: '',
  });

  const handleCreateTemplate = () => {
    if (!newTemplate.name || !newTemplate.type || !newTemplate.layout) {
      toast.error('Please fill in all required fields');
      return;
    }

    const template = {
      id: Date.now(),
      ...newTemplate,
      createdAt: Date.now() * 1000000,
      updatedAt: Date.now() * 1000000
    };
    setTemplates([...templates, template]);
    toast.success('Report template created successfully');
    setIsCreateDialogOpen(false);
    setNewTemplate({ name: '', type: '', layout: '', fields: '' });
  };

  const handleGenerateReport = (template: any) => {
    toast.success(`Generating ${template.name}...`);
    setTimeout(() => {
      toast.success('Report generated successfully');
    }, 1500);
  };

  const handleDeleteTemplate = (id: number) => {
    setTemplates(templates.filter(t => t.id !== id));
    toast.success('Template deleted');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 p-4 bg-primary/5 rounded-2xl">
          <img 
            src="/assets/generated/reporting-templates-icon-transparent.dim_64x64.png" 
            alt="Reporting Templates" 
            className="h-12 w-12 object-contain"
          />
          <div>
            <h2 className="text-3xl font-bold text-foreground">Reporting Templates</h2>
            <p className="text-muted-foreground">Create and manage custom report templates</p>
          </div>
        </div>
      </div>

      {/* Create Template Button */}
      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Your Templates</h3>
          <p className="text-sm text-muted-foreground">
            {templates.length} template{templates.length !== 1 ? 's' : ''} created
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <Plus className="h-4 w-4" />
              Create Template
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <FileText className="h-5 w-5" />
                Create Report Template
              </DialogTitle>
              <DialogDescription>
                Design a custom report template with your preferred layout and data fields
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="template-name">Template Name *</Label>
                <Input
                  id="template-name"
                  placeholder="e.g., Monthly Sales Summary"
                  value={newTemplate.name}
                  onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="report-type">Report Type *</Label>
                <Select value={newTemplate.type} onValueChange={(value) => setNewTemplate({ ...newTemplate, type: value })}>
                  <SelectTrigger id="report-type">
                    <SelectValue placeholder="Select report type" />
                  </SelectTrigger>
                  <SelectContent>
                    {reportTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        <div>
                          <div className="font-medium">{type.label}</div>
                          <div className="text-xs text-muted-foreground">{type.description}</div>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="layout">Layout Style *</Label>
                <Select value={newTemplate.layout} onValueChange={(value) => setNewTemplate({ ...newTemplate, layout: value })}>
                  <SelectTrigger id="layout">
                    <SelectValue placeholder="Select layout" />
                  </SelectTrigger>
                  <SelectContent>
                    {layoutOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="fields">Data Fields (comma-separated)</Label>
                <Textarea
                  id="fields"
                  placeholder="e.g., date, revenue, transactions, top_products"
                  value={newTemplate.fields}
                  onChange={(e) => setNewTemplate({ ...newTemplate, fields: e.target.value })}
                  rows={3}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleCreateTemplate}>
                Create Template
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Pre-built Templates */}
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Pre-built Templates</CardTitle>
              <CardDescription>
                Industry-standard report templates ready to use
              </CardDescription>
            </div>
            <HelpTooltip tooltipId="reporting-templates-help" />
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {reportTypes.map((type) => (
              <div
                key={type.value}
                className="p-4 border rounded-lg hover:border-primary/50 transition-all"
              >
                <div className="flex items-start justify-between mb-2">
                  <FileText className="h-5 w-5 text-primary" />
                  <Badge variant="secondary">Pre-built</Badge>
                </div>
                <h4 className="font-semibold mb-1">{type.label}</h4>
                <p className="text-sm text-muted-foreground mb-3">{type.description}</p>
                <Button variant="outline" size="sm" className="w-full">
                  <Eye className="h-4 w-4 mr-2" />
                  Use Template
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Custom Templates */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle>Custom Templates</CardTitle>
          <CardDescription>
            Your personalized report templates
          </CardDescription>
        </CardHeader>
        <CardContent>
          {templates.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <FileText className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No custom templates yet</p>
              <p className="text-sm">Create your first template to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {templates.map((template) => {
                const reportType = reportTypes.find(t => t.value === template.type);
                const layoutOption = layoutOptions.find(l => l.value === template.layout);
                
                return (
                  <div
                    key={template.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <FileText className="h-5 w-5 text-primary" />
                        <h4 className="font-semibold">{template.name}</h4>
                        <Badge variant="outline">{reportType?.label || template.type}</Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>Layout: {layoutOption?.label || template.layout}</span>
                        <span>•</span>
                        <span>Created: {new Date(template.createdAt / 1000000).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleGenerateReport(template)}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Generate
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button 
                        variant="ghost" 
                        size="sm" 
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDeleteTemplate(template.id)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
