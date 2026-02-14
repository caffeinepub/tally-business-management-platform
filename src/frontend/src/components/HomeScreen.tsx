import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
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
  Building2,
  Database,
  Cloud,
  Workflow,
  Shield,
  Layers,
  Calculator,
  Thermometer,
  ShieldCheck,
  Monitor,
  CloudOff,
  GraduationCap,
  ChevronRight,
  Download,
  Smartphone,
  UserPlus,
  Target,
  DollarSign,
  Truck,
  FolderKanban,
  FileText,
  CreditCard,
  BarChart,
  Sparkles,
  Settings,
  LayoutDashboard
} from 'lucide-react';
import { useState, useEffect } from 'react';

interface FeatureItemProps {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  metric?: string | number;
  metricLabel?: string;
  onClick: () => void;
  isNew?: boolean;
  category?: string;
}

function FeatureItem({ title, description, icon, metric, metricLabel, onClick, isNew }: FeatureItemProps) {
  return (
    <button
      onClick={onClick}
      className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-border hover:border-primary/30 hover:bg-muted/50 transition-all duration-200 group text-left"
    >
      <div className="h-12 w-12 rounded-lg bg-primary flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-200">
        <div className="text-white">{icon}</div>
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-base mb-0.5 group-hover:text-primary transition-colors">
            {title}
          </h3>
          {isNew && (
            <Badge className="bg-gradient-to-r from-primary to-accent text-white text-xs">
              <Sparkles className="h-3 w-3 mr-1" />
              NEW
            </Badge>
          )}
        </div>
        <p className="text-sm text-muted-foreground line-clamp-1">
          {description}
        </p>
        {metricLabel && (
          <p className="text-xs text-muted-foreground mt-1">
            {metricLabel}
          </p>
        )}
      </div>
      
      <div className="flex items-center gap-3 shrink-0">
        {metric !== undefined && (
          <Badge variant="secondary" className="font-semibold">
            {metric}
          </Badge>
        )}
        <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
      </div>
    </button>
  );
}

interface HomeScreenProps {
  onNavigate: (tabId: string) => void;
}

export default function HomeScreen({ onNavigate }: HomeScreenProps) {
  const [visibleFeatures, setVisibleFeatures] = useState<any[]>([]);

  // Load homepage layout configuration
  useEffect(() => {
    const loadLayout = () => {
      const saved = localStorage.getItem('homepageLayout');
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          const visible = parsed.filter((w: any) => w.visible).sort((a: any, b: any) => a.order - b.order);
          setVisibleFeatures(visible);
        } catch {
          setVisibleFeatures(getDefaultFeatures());
        }
      } else {
        setVisibleFeatures(getDefaultFeatures());
      }
    };

    loadLayout();
    
    // Listen for layout changes
    const handleStorageChange = () => loadLayout();
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const getDefaultFeatures = () => [
    { id: 'desktop-download', title: 'Desktop App', description: 'Download for Windows and macOS', icon: <Download className="h-6 w-6" />, category: 'downloads', isNew: true },
    { id: 'mobile-app', title: 'Mobile App', description: 'Install on iOS and Android', icon: <Smartphone className="h-6 w-6" />, category: 'downloads', isNew: true },
    { id: 'demo-market', title: 'Demo Market', description: 'Explore sample businesses', icon: <Store className="h-6 w-6" />, category: 'core' },
    { id: 'unified-dashboard', title: 'Unified Dashboard', description: 'Business overview', icon: <LayoutDashboard className="h-6 w-6" />, category: 'core' },
    { id: 'inventory', title: 'Inventory', description: 'Manage products', icon: <Package className="h-6 w-6" />, category: 'core' },
    { id: 'pos', title: 'Point of Sale', description: 'Process transactions', icon: <ShoppingCart className="h-6 w-6" />, category: 'core' },
    { id: 'dashboard', title: 'Business Dashboard', description: 'Key metrics', icon: <Building2 className="h-6 w-6" />, category: 'core' },
    { id: 'sales-analytics', title: 'Sales Analytics', description: 'Live sales tracking', icon: <TrendingUp className="h-6 w-6" />, category: 'analytics' },
    { id: 'analytics', title: 'User Analytics', description: 'Engagement metrics', icon: <BarChart3 className="h-6 w-6" />, category: 'analytics' },
    { id: 'employees', title: 'Employees', description: 'Staff management', icon: <Users className="h-6 w-6" />, category: 'management' },
    { id: 'loyalty', title: 'Loyalty Programs', description: 'Customer rewards', icon: <Gift className="h-6 w-6" />, category: 'management' },
    { id: 'events', title: 'Events', description: 'Event management', icon: <Calendar className="h-6 w-6" />, category: 'management' },
    { id: 'reviews', title: 'Reviews', description: 'Customer feedback', icon: <Star className="h-6 w-6" />, category: 'management' },
    { id: 'rippling-onboarding', title: 'Employee Onboarding', description: 'Automated workflows', icon: <UserPlus className="h-6 w-6" />, category: 'enterprise', isNew: true },
    { id: 'crm', title: 'CRM', description: 'Customer relationships', icon: <Target className="h-6 w-6" />, category: 'enterprise' },
    { id: 'accounting', title: 'Accounting', description: 'Financial integration', icon: <DollarSign className="h-6 w-6" />, category: 'enterprise' },
    { id: 'data-browser', title: 'Data Browser', description: 'Unified data access', icon: <Database className="h-6 w-6" />, category: 'enterprise' },
    { id: 'workflow-automation', title: 'Workflow Automation', description: 'Automate processes', icon: <Workflow className="h-6 w-6" />, category: 'enterprise' },
    { id: 'modular-dashboard', title: 'Modular Dashboard', description: 'Customizable widgets', icon: <Layers className="h-6 w-6" />, category: 'enterprise' },
    { id: 'kiosk-mode', title: 'Kiosk Mode', description: 'Customer self-service', icon: <Monitor className="h-6 w-6" />, category: 'tools', isNew: true },
    { id: 'training-center', title: 'Training Center', description: 'Staff training', icon: <GraduationCap className="h-6 w-6" />, category: 'tools', isNew: true },
    { id: 'offline-sync', title: 'Offline Sync', description: 'Work offline', icon: <CloudOff className="h-6 w-6" />, category: 'tools', isNew: true },
    { id: 'calculator', title: 'Calculator', description: 'Quick calculations', icon: <Calculator className="h-6 w-6" />, category: 'tools', isNew: true },
    { id: 'temperature-monitoring', title: 'Temperature', description: 'Monitor temps', icon: <Thermometer className="h-6 w-6" />, category: 'tools', isNew: true },
    { id: 'food-safety', title: 'Food Safety', description: 'Compliance tracking', icon: <ShieldCheck className="h-6 w-6" />, category: 'tools', isNew: true },
  ];

  const features = visibleFeatures.length > 0 ? visibleFeatures : getDefaultFeatures();

  return (
    <div className="space-y-8 animate-fade-in max-w-7xl mx-auto">
      {/* Hero Section */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-primary/20 bg-gradient-to-br from-primary/5 via-accent/5 to-background p-8 md:p-12">
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
          <div className="shrink-0">
            <div className="h-24 w-24 rounded-2xl bg-primary flex items-center justify-center animate-scale-in">
              <span className="text-5xl">👆🏽</span>
            </div>
          </div>
          
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold mb-3">
              Welcome to Tally
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              Your comprehensive business management platform with enterprise-grade features
            </p>
            <div className="flex flex-wrap gap-3 justify-center md:justify-start">
              <Button onClick={() => onNavigate('tutorial')} variant="default" size="lg">
                <GraduationCap className="h-5 w-5 mr-2" />
                Start Tutorial
              </Button>
              <Button onClick={() => onNavigate('more')} variant="outline" size="lg">
                <Settings className="h-5 w-5 mr-2" />
                Customize
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="h-8 w-1 bg-primary rounded-full" />
            <h2 className="text-2xl font-bold">Features</h2>
          </div>
          <Button onClick={() => onNavigate('homepage-creator')} variant="outline" size="sm">
            <LayoutDashboard className="h-4 w-4 mr-2" />
            Customize Layout
          </Button>
        </div>
        <div className="space-y-3">
          {features.map((feature) => (
            <FeatureItem
              key={feature.id}
              {...feature}
              onClick={() => onNavigate(feature.id)}
            />
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Button
          onClick={() => onNavigate('more')}
          variant="outline"
          className="h-auto py-6 flex flex-col items-center gap-2"
        >
          <Settings className="h-8 w-8" />
          <span className="font-semibold">More Features</span>
          <span className="text-xs text-muted-foreground">Access all tools</span>
        </Button>
        <Button
          onClick={() => onNavigate('feature-customization')}
          variant="outline"
          className="h-auto py-6 flex flex-col items-center gap-2"
        >
          <Shield className="h-8 w-8" />
          <span className="font-semibold">Feature Settings</span>
          <span className="text-xs text-muted-foreground">Enable/disable features</span>
        </Button>
        <Button
          onClick={() => onNavigate('invite-links')}
          variant="outline"
          className="h-auto py-6 flex flex-col items-center gap-2"
        >
          <Users className="h-8 w-8" />
          <span className="font-semibold">Invite Links</span>
          <span className="text-xs text-muted-foreground">Manage invitations</span>
        </Button>
      </div>
    </div>
  );
}
