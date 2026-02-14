import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  TrendingUp, 
  Users, 
  Gift, 
  Calendar, 
  Star, 
  MessageSquare, 
  Search,
  BarChart3,
  Store,
  Activity,
  DollarSign,
  UserPlus,
  FileText,
  Building2,
  Database,
  FileSpreadsheet,
  Cloud,
  Workflow,
  Shield,
  Layers,
  Briefcase,
  Truck,
  FolderKanban,
  Target,
  Calculator,
  Thermometer,
  ShieldCheck,
  Monitor,
  CloudOff,
  GraduationCap,
  GripVertical,
  Eye,
  EyeOff,
  RotateCcw,
  Save,
  Settings,
  Info,
  Sparkles,
  Download,
  Smartphone
} from 'lucide-react';
import { toast } from 'sonner';

interface WidgetConfig {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  category: 'core' | 'analytics' | 'management' | 'enterprise' | 'tools' | 'downloads';
  visible: boolean;
  order: number;
  isNew?: boolean;
}

interface HomepageCreatorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

const defaultWidgets: WidgetConfig[] = [
  // Downloads & Apps (Featured at top)
  { id: 'desktop-download', title: 'Desktop App', description: 'Download for Windows and macOS', icon: <Download className="h-5 w-5" />, category: 'downloads', visible: true, order: 0, isNew: true },
  { id: 'mobile-app', title: 'Mobile App', description: 'Install on iOS and Android', icon: <Smartphone className="h-5 w-5" />, category: 'downloads', visible: true, order: 1, isNew: true },
  
  // Core Features
  { id: 'demo-market', title: 'Demo Market', description: 'Explore sample businesses', icon: <Store className="h-5 w-5" />, category: 'core', visible: true, order: 2 },
  { id: 'unified-dashboard', title: 'Unified Dashboard', description: 'Business overview', icon: <LayoutDashboard className="h-5 w-5" />, category: 'core', visible: true, order: 3 },
  { id: 'inventory', title: 'Inventory', description: 'Manage products', icon: <Package className="h-5 w-5" />, category: 'core', visible: true, order: 4 },
  { id: 'pos', title: 'Point of Sale', description: 'Process transactions', icon: <ShoppingCart className="h-5 w-5" />, category: 'core', visible: true, order: 5 },
  { id: 'dashboard', title: 'Business Dashboard', description: 'Key metrics', icon: <Building2 className="h-5 w-5" />, category: 'core', visible: true, order: 6 },
  
  // Analytics
  { id: 'sales-analytics', title: 'Sales Analytics', description: 'Live sales tracking', icon: <TrendingUp className="h-5 w-5" />, category: 'analytics', visible: true, order: 7 },
  { id: 'analytics', title: 'User Analytics', description: 'Engagement metrics', icon: <BarChart3 className="h-5 w-5" />, category: 'analytics', visible: true, order: 8 },
  
  // Management
  { id: 'employees', title: 'Employees', description: 'Staff management', icon: <Users className="h-5 w-5" />, category: 'management', visible: true, order: 9 },
  { id: 'loyalty', title: 'Loyalty Programs', description: 'Customer rewards', icon: <Gift className="h-5 w-5" />, category: 'management', visible: true, order: 10 },
  { id: 'events', title: 'Events', description: 'Event management', icon: <Calendar className="h-5 w-5" />, category: 'management', visible: true, order: 11 },
  { id: 'reviews', title: 'Reviews', description: 'Customer feedback', icon: <Star className="h-5 w-5" />, category: 'management', visible: true, order: 12 },
  
  // Enterprise Features
  { id: 'rippling-onboarding', title: 'Employee Onboarding', description: 'Automated workflows', icon: <UserPlus className="h-5 w-5" />, category: 'enterprise', visible: true, order: 13, isNew: true },
  { id: 'crm', title: 'CRM', description: 'Customer relationships', icon: <Target className="h-5 w-5" />, category: 'enterprise', visible: true, order: 14 },
  { id: 'accounting', title: 'Accounting', description: 'Financial integration', icon: <DollarSign className="h-5 w-5" />, category: 'enterprise', visible: true, order: 15 },
  { id: 'data-browser', title: 'Data Browser', description: 'Unified data access', icon: <Database className="h-5 w-5" />, category: 'enterprise', visible: true, order: 16 },
  { id: 'workflow-automation', title: 'Workflow Automation', description: 'Automate processes', icon: <Workflow className="h-5 w-5" />, category: 'enterprise', visible: true, order: 17 },
  { id: 'modular-dashboard', title: 'Modular Dashboard', description: 'Customizable widgets', icon: <Layers className="h-5 w-5" />, category: 'enterprise', visible: true, order: 18 },
  
  // Tools
  { id: 'kiosk-mode', title: 'Kiosk Mode', description: 'Customer self-service', icon: <Monitor className="h-5 w-5" />, category: 'tools', visible: true, order: 19, isNew: true },
  { id: 'training-center', title: 'Training Center', description: 'Staff training', icon: <GraduationCap className="h-5 w-5" />, category: 'tools', visible: true, order: 20, isNew: true },
  { id: 'offline-sync', title: 'Offline Sync', description: 'Work offline', icon: <CloudOff className="h-5 w-5" />, category: 'tools', visible: true, order: 21, isNew: true },
  { id: 'calculator', title: 'Calculator', description: 'Quick calculations', icon: <Calculator className="h-5 w-5" />, category: 'tools', visible: true, order: 22, isNew: true },
  { id: 'temperature-monitoring', title: 'Temperature', description: 'Monitor temps', icon: <Thermometer className="h-5 w-5" />, category: 'tools', visible: true, order: 23, isNew: true },
  { id: 'food-safety', title: 'Food Safety', description: 'Compliance tracking', icon: <ShieldCheck className="h-5 w-5" />, category: 'tools', visible: true, order: 24, isNew: true },
];

export default function HomepageCreator({ open, onOpenChange }: HomepageCreatorProps) {
  const [widgets, setWidgets] = useState<WidgetConfig[]>([]);
  const [draggedWidget, setDraggedWidget] = useState<string | null>(null);
  const [previewMode, setPreviewMode] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);

  // Load saved configuration on mount
  useEffect(() => {
    const saved = localStorage.getItem('homepageLayout');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Merge with default widgets to ensure new features are included
        const mergedWidgets = [...defaultWidgets];
        parsed.forEach((savedWidget: WidgetConfig) => {
          const index = mergedWidgets.findIndex(w => w.id === savedWidget.id);
          if (index !== -1) {
            mergedWidgets[index] = { ...mergedWidgets[index], ...savedWidget };
          }
        });
        setWidgets(mergedWidgets);
      } catch {
        setWidgets([...defaultWidgets]);
      }
    } else {
      setWidgets([...defaultWidgets]);
    }
  }, []);

  const handleDragStart = (widgetId: string) => {
    setDraggedWidget(widgetId);
  };

  const handleDragOver = (e: React.DragEvent, targetId: string) => {
    e.preventDefault();
    if (!draggedWidget || draggedWidget === targetId) return;

    const draggedIndex = widgets.findIndex(w => w.id === draggedWidget);
    const targetIndex = widgets.findIndex(w => w.id === targetId);

    if (draggedIndex === -1 || targetIndex === -1) return;

    const newWidgets = [...widgets];
    const [removed] = newWidgets.splice(draggedIndex, 1);
    newWidgets.splice(targetIndex, 0, removed);

    // Update order
    newWidgets.forEach((widget, index) => {
      widget.order = index;
    });

    setWidgets(newWidgets);
    setHasChanges(true);
  };

  const handleDragEnd = () => {
    setDraggedWidget(null);
  };

  const toggleWidgetVisibility = (widgetId: string) => {
    setWidgets(prev => prev.map(w => 
      w.id === widgetId ? { ...w, visible: !w.visible } : w
    ));
    setHasChanges(true);
  };

  const saveLayout = () => {
    localStorage.setItem('homepageLayout', JSON.stringify(widgets));
    toast.success('Homepage layout saved successfully!');
    setHasChanges(false);
  };

  const resetToDefault = () => {
    setWidgets([...defaultWidgets]);
    localStorage.removeItem('homepageLayout');
    toast.success('Homepage layout reset to default');
    setHasChanges(false);
  };

  const getCategoryWidgets = (category: string) => {
    return widgets.filter(w => w.category === category).sort((a, b) => a.order - b.order);
  };

  const visibleWidgets = widgets.filter(w => w.visible).sort((a, b) => a.order - b.order);

  const renderWidgetCard = (widget: WidgetConfig) => (
    <Card
      key={widget.id}
      draggable
      onDragStart={() => handleDragStart(widget.id)}
      onDragOver={(e) => handleDragOver(e, widget.id)}
      onDragEnd={handleDragEnd}
      className={`cursor-move transition-all ${
        draggedWidget === widget.id ? 'opacity-50' : ''
      } ${!widget.visible ? 'opacity-60' : ''}`}
    >
      <CardContent className="p-4 flex items-center gap-4">
        <GripVertical className="h-5 w-5 text-muted-foreground shrink-0" />
        <div className="h-10 w-10 rounded-lg gradient-primary flex items-center justify-center shrink-0">
          <div className="text-white">{widget.icon}</div>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <h4 className="font-semibold">{widget.title}</h4>
            {widget.isNew && (
              <Badge className="bg-gradient-to-r from-primary to-accent text-white">
                <Sparkles className="h-3 w-3 mr-1" />
                NEW
              </Badge>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{widget.description}</p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <Badge variant="outline">Order: {widget.order + 1}</Badge>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleWidgetVisibility(widget.id)}
          >
            {widget.visible ? (
              <Eye className="h-4 w-4" />
            ) : (
              <EyeOff className="h-4 w-4" />
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden flex flex-col">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <LayoutDashboard className="h-5 w-5" />
            Homepage Creator
          </DialogTitle>
          <DialogDescription>
            Customize your home screen layout by reordering widgets and toggling visibility. Changes are saved per user.
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue="customize" className="flex-1 overflow-hidden flex flex-col">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="customize">
              <Settings className="h-4 w-4 mr-2" />
              Customize
            </TabsTrigger>
            <TabsTrigger value="preview" onClick={() => setPreviewMode(true)}>
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </TabsTrigger>
          </TabsList>

          <TabsContent value="customize" className="flex-1 overflow-y-auto mt-4 space-y-6">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                Drag widgets to reorder them. Use the eye icon to show/hide widgets. Only visible widgets will appear on your homepage.
              </AlertDescription>
            </Alert>

            {/* Downloads & Apps */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <div className="h-1 w-8 bg-gradient-to-r from-primary to-accent rounded-full" />
                Downloads & Apps
                <Badge className="bg-gradient-to-r from-primary to-accent text-white">Featured</Badge>
              </h3>
              <div className="space-y-2">
                {getCategoryWidgets('downloads').map(renderWidgetCard)}
              </div>
            </div>

            {/* Core Features */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <div className="h-1 w-8 bg-primary rounded-full" />
                Core Features
              </h3>
              <div className="space-y-2">
                {getCategoryWidgets('core').map(renderWidgetCard)}
              </div>
            </div>

            {/* Analytics */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <div className="h-1 w-8 bg-success rounded-full" />
                Analytics & Insights
              </h3>
              <div className="space-y-2">
                {getCategoryWidgets('analytics').map(renderWidgetCard)}
              </div>
            </div>

            {/* Management */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <div className="h-1 w-8 bg-warning rounded-full" />
                Management Tools
              </h3>
              <div className="space-y-2">
                {getCategoryWidgets('management').map(renderWidgetCard)}
              </div>
            </div>

            {/* Enterprise */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <div className="h-1 w-8 bg-accent rounded-full" />
                Enterprise Features
              </h3>
              <div className="space-y-2">
                {getCategoryWidgets('enterprise').map(renderWidgetCard)}
              </div>
            </div>

            {/* Tools */}
            <div>
              <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                <div className="h-1 w-8 bg-primary rounded-full" />
                Tools & Utilities
              </h3>
              <div className="space-y-2">
                {getCategoryWidgets('tools').map(renderWidgetCard)}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="preview" className="flex-1 overflow-y-auto mt-4">
            <Alert className="mb-4">
              <Eye className="h-4 w-4" />
              <AlertDescription>
                This is how your homepage will look with the current configuration. Only visible widgets are shown.
              </AlertDescription>
            </Alert>

            <div className="space-y-3">
              {visibleWidgets.map((widget) => (
                <Card key={widget.id} className="border-2 hover:border-primary/30 transition-colors">
                  <CardContent className="p-4 flex items-center gap-4">
                    <div className="h-12 w-12 rounded-lg gradient-primary flex items-center justify-center shrink-0">
                      <div className="text-white">{widget.icon}</div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold">{widget.title}</h4>
                        {widget.isNew && (
                          <Badge className="bg-gradient-to-r from-primary to-accent text-white">
                            <Sparkles className="h-3 w-3 mr-1" />
                            NEW
                          </Badge>
                        )}
                      </div>
                      <p className="text-sm text-muted-foreground">{widget.description}</p>
                    </div>
                    <Badge variant="secondary">Position: {widget.order + 1}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>

            {visibleWidgets.length === 0 && (
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  No widgets are currently visible. Go to the Customize tab to show some widgets.
                </AlertDescription>
              </Alert>
            )}
          </TabsContent>
        </Tabs>

        <DialogFooter className="flex items-center justify-between gap-2 pt-4 border-t">
          <div className="flex items-center gap-2">
            {hasChanges && (
              <Badge variant="outline" className="text-warning">
                Unsaved Changes
              </Badge>
            )}
            <span className="text-sm text-muted-foreground">
              {visibleWidgets.length} of {widgets.length} widgets visible
            </span>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" onClick={resetToDefault}>
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Default
            </Button>
            <Button onClick={saveLayout} disabled={!hasChanges}>
              <Save className="h-4 w-4 mr-2" />
              Save Layout
            </Button>
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
