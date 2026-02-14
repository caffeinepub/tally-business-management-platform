import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  LayoutDashboard, 
  Plus, 
  GripVertical, 
  Settings, 
  Trash2, 
  BarChart3, 
  Package, 
  ShoppingCart, 
  Users, 
  TrendingUp,
  DollarSign,
  Calendar,
  Star,
  Activity
} from 'lucide-react';
import { toast } from 'sonner';

interface Widget {
  id: string;
  type: string;
  title: string;
  icon: React.ReactNode;
  size: 'small' | 'medium' | 'large';
  position: number;
}

const availableWidgets = [
  { type: 'sales', title: 'Sales Overview', icon: <DollarSign className="h-5 w-5" />, description: 'Track total sales and revenue' },
  { type: 'inventory', title: 'Inventory Status', icon: <Package className="h-5 w-5" />, description: 'Monitor stock levels' },
  { type: 'transactions', title: 'Recent Transactions', icon: <ShoppingCart className="h-5 w-5" />, description: 'View latest transactions' },
  { type: 'employees', title: 'Employee Overview', icon: <Users className="h-5 w-5" />, description: 'Staff management summary' },
  { type: 'analytics', title: 'Analytics Chart', icon: <BarChart3 className="h-5 w-5" />, description: 'Performance metrics' },
  { type: 'trends', title: 'Sales Trends', icon: <TrendingUp className="h-5 w-5" />, description: 'Sales trend analysis' },
  { type: 'calendar', title: 'Calendar Events', icon: <Calendar className="h-5 w-5" />, description: 'Upcoming events' },
  { type: 'reviews', title: 'Customer Reviews', icon: <Star className="h-5 w-5" />, description: 'Recent customer feedback' },
  { type: 'activity', title: 'Activity Feed', icon: <Activity className="h-5 w-5" />, description: 'Recent system activity' }
];

export default function ModularDashboard() {
  const [widgets, setWidgets] = useState<Widget[]>([
    { id: '1', type: 'sales', title: 'Sales Overview', icon: <DollarSign className="h-5 w-5" />, size: 'medium', position: 0 },
    { id: '2', type: 'inventory', title: 'Inventory Status', icon: <Package className="h-5 w-5" />, size: 'small', position: 1 },
    { id: '3', type: 'analytics', title: 'Analytics Chart', icon: <BarChart3 className="h-5 w-5" />, size: 'large', position: 2 }
  ]);
  const [isAddWidgetOpen, setIsAddWidgetOpen] = useState(false);

  const addWidget = (widgetType: string) => {
    const widgetTemplate = availableWidgets.find(w => w.type === widgetType);
    if (!widgetTemplate) return;

    const newWidget: Widget = {
      id: Date.now().toString(),
      type: widgetTemplate.type,
      title: widgetTemplate.title,
      icon: widgetTemplate.icon,
      size: 'medium',
      position: widgets.length
    };

    setWidgets([...widgets, newWidget]);
    setIsAddWidgetOpen(false);
    toast.success(`Added ${widgetTemplate.title} widget`);
  };

  const removeWidget = (id: string) => {
    setWidgets(widgets.filter(w => w.id !== id));
    toast.success('Widget removed');
  };

  const changeWidgetSize = (id: string, size: 'small' | 'medium' | 'large') => {
    setWidgets(widgets.map(w => w.id === id ? { ...w, size } : w));
    toast.success('Widget size updated');
  };

  const renderWidgetContent = (widget: Widget) => {
    switch (widget.type) {
      case 'sales':
        return (
          <div className="space-y-2">
            <div className="text-3xl font-bold">$12,450</div>
            <p className="text-sm text-muted-foreground">Total revenue this month</p>
            <div className="flex items-center gap-2 text-sm text-success">
              <TrendingUp className="h-4 w-4" />
              <span>+12.5% from last month</span>
            </div>
          </div>
        );
      case 'inventory':
        return (
          <div className="space-y-2">
            <div className="text-3xl font-bold">248</div>
            <p className="text-sm text-muted-foreground">Items in stock</p>
            <Badge variant="outline">12 low stock items</Badge>
          </div>
        );
      case 'analytics':
        return (
          <div className="h-40 flex items-center justify-center border-2 border-dashed border-border rounded-lg">
            <p className="text-sm text-muted-foreground">Analytics Chart Placeholder</p>
          </div>
        );
      default:
        return (
          <div className="h-32 flex items-center justify-center">
            <p className="text-sm text-muted-foreground">Widget content</p>
          </div>
        );
    }
  };

  const getSizeClass = (size: string) => {
    switch (size) {
      case 'small': return 'col-span-1';
      case 'medium': return 'col-span-2';
      case 'large': return 'col-span-3';
      default: return 'col-span-2';
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Modular Dashboard</h1>
          <p className="text-muted-foreground">
            Customize your dashboard with drag-and-drop widgets inspired by Odoo
          </p>
        </div>
        <Dialog open={isAddWidgetOpen} onOpenChange={setIsAddWidgetOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Widget
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add Widget</DialogTitle>
              <DialogDescription>
                Choose a widget to add to your dashboard
              </DialogDescription>
            </DialogHeader>
            <ScrollArea className="h-96">
              <div className="grid gap-3 p-4">
                {availableWidgets.map((widget) => (
                  <Card
                    key={widget.type}
                    className="cursor-pointer hover:border-primary/50 transition-colors"
                    onClick={() => addWidget(widget.type)}
                  >
                    <CardHeader className="p-4">
                      <div className="flex items-center gap-3">
                        <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                          {widget.icon}
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-base">{widget.title}</CardTitle>
                          <CardDescription className="text-sm">{widget.description}</CardDescription>
                        </div>
                        <Plus className="h-5 w-5 text-muted-foreground" />
                      </div>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {widgets.map((widget) => (
          <Card key={widget.id} className={`${getSizeClass(widget.size)} hover:border-primary/30 transition-colors`}>
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <GripVertical className="h-4 w-4 text-muted-foreground cursor-move" />
                  <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                    {widget.icon}
                  </div>
                  <CardTitle className="text-base">{widget.title}</CardTitle>
                </div>
                <div className="flex items-center gap-1">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => {
                      const sizes: ('small' | 'medium' | 'large')[] = ['small', 'medium', 'large'];
                      const currentIndex = sizes.indexOf(widget.size);
                      const nextSize = sizes[(currentIndex + 1) % sizes.length];
                      changeWidgetSize(widget.id, nextSize);
                    }}
                  >
                    <Settings className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => removeWidget(widget.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {renderWidgetContent(widget)}
            </CardContent>
          </Card>
        ))}
      </div>

      {widgets.length === 0 && (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-12">
            <LayoutDashboard className="h-12 w-12 text-muted-foreground mb-4" />
            <h3 className="text-lg font-semibold mb-2">No widgets added</h3>
            <p className="text-sm text-muted-foreground mb-4">Add widgets to customize your dashboard</p>
            <Button onClick={() => setIsAddWidgetOpen(true)}>
              <Plus className="h-4 w-4 mr-2" />
              Add Your First Widget
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
