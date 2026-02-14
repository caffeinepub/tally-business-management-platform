import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Sliders, Save, RotateCcw, CheckCircle2 } from 'lucide-react';
import { toast } from 'sonner';

interface Feature {
  id: string;
  name: string;
  description: string;
  category: 'core' | 'enterprise' | 'tools' | 'analytics';
  enabled: boolean;
  icon: string;
}

const defaultFeatures: Feature[] = [
  // Core Features
  { id: 'inventory', name: 'Inventory Management', description: 'Manage products, stock levels, and AI-powered analysis', category: 'core', enabled: true, icon: '📦' },
  { id: 'pos', name: 'Point of Sale', description: 'Process transactions with Aloha POS-inspired features', category: 'core', enabled: true, icon: '💳' },
  { id: 'events', name: 'Event Management', description: 'Create and manage events with RSVP tracking', category: 'core', enabled: true, icon: '📅' },
  { id: 'reviews', name: 'Customer Reviews', description: 'Collect and manage customer feedback', category: 'core', enabled: true, icon: '⭐' },
  { id: 'employees', name: 'Employee Management', description: 'Manage staff, schedules, and time tracking', category: 'core', enabled: true, icon: '👨‍💼' },
  { id: 'loyalty', name: 'Loyalty Programs', description: 'Create and manage customer loyalty rewards', category: 'core', enabled: true, icon: '🎁' },
  
  // Enterprise Features
  { id: 'unified-dashboard', name: 'Unified Dashboard', description: 'Comprehensive business overview with customizable widgets', category: 'enterprise', enabled: true, icon: '📊' },
  { id: 'crm', name: 'CRM Management', description: 'Customer relationship management and sales pipeline', category: 'enterprise', enabled: true, icon: '👥' },
  { id: 'sage-financials', name: 'Advanced Financials', description: 'Sage Intacct-inspired financial management', category: 'enterprise', enabled: true, icon: '💼' },
  { id: 'sap-inventory', name: 'Supply Chain', description: 'SAP-inspired inventory and supply chain management', category: 'enterprise', enabled: true, icon: '🚚' },
  { id: 'acumatica-projects', name: 'Project Management', description: 'Acumatica-inspired project tracking and billing', category: 'enterprise', enabled: true, icon: '📁' },
  { id: 'salesforce-crm', name: 'Advanced CRM', description: 'Salesforce-inspired customer engagement', category: 'enterprise', enabled: true, icon: '🎯' },
  { id: 'modular-dashboard', name: 'Modular Dashboard', description: 'Odoo-inspired customizable dashboard builder', category: 'enterprise', enabled: true, icon: '📊' },
  { id: 'workflow-automation', name: 'Workflow Automation', description: 'SAP/Oracle-inspired business process automation', category: 'enterprise', enabled: true, icon: '⚙️' },
  { id: 'permissions', name: 'Enhanced Permissions', description: 'Granular role-based access control', category: 'enterprise', enabled: true, icon: '🔒' },
  { id: 'industry-modules', name: 'Industry Modules', description: 'Specialized modules for different industries', category: 'enterprise', enabled: true, icon: '🏢' },
  { id: 'ms-google-integration', name: 'Cloud Integration', description: 'Microsoft 365 and Google Workspace integration', category: 'enterprise', enabled: true, icon: '☁️' },
  
  // Tools
  { id: 'data-browser', name: 'Data Browser', description: 'Centralized access to all business data', category: 'tools', enabled: true, icon: '🗄️' },
  { id: 'import-export', name: 'Import/Export', description: 'CSV and Excel data import/export', category: 'tools', enabled: true, icon: '📤' },
  { id: 'temperature-monitoring', name: 'Temperature Monitoring', description: 'Track temperature for food safety compliance', category: 'tools', enabled: true, icon: '🌡️' },
  { id: 'food-safety', name: 'Food Safety Compliance', description: 'HACCP workflows and compliance tracking', category: 'tools', enabled: true, icon: '🛡️' },
  { id: 'kiosk-mode', name: 'Kiosk Mode', description: 'Customer-facing self-service interface', category: 'tools', enabled: true, icon: '🖥️' },
  { id: 'offline-sync', name: 'Offline Sync', description: 'Work offline with intelligent synchronization', category: 'tools', enabled: true, icon: '☁️' },
  { id: 'training-center', name: 'Training Center', description: 'Staff training and certification management', category: 'tools', enabled: true, icon: '🎓' },
  
  // Analytics
  { id: 'sales-analytics', name: 'Sales Analytics', description: 'Real-time sales performance tracking', category: 'analytics', enabled: true, icon: '📈' },
  { id: 'analytics', name: 'User Analytics', description: 'User engagement and behavior analytics', category: 'analytics', enabled: true, icon: '📊' },
];

export default function FeatureCustomization() {
  const [features, setFeatures] = useState<Feature[]>([]);
  const [hasChanges, setHasChanges] = useState(false);

  useEffect(() => {
    // Load saved configuration
    const saved = localStorage.getItem('featureConfig');
    if (saved) {
      try {
        setFeatures(JSON.parse(saved));
      } catch {
        setFeatures(defaultFeatures);
      }
    } else {
      setFeatures(defaultFeatures);
    }
  }, []);

  const handleToggle = (featureId: string) => {
    setFeatures(prev => prev.map(f => 
      f.id === featureId ? { ...f, enabled: !f.enabled } : f
    ));
    setHasChanges(true);
  };

  const handleSave = () => {
    localStorage.setItem('featureConfig', JSON.stringify(features));
    setHasChanges(false);
    toast.success('Feature configuration saved successfully');
    // Trigger storage event to update other components
    window.dispatchEvent(new Event('storage'));
  };

  const handleReset = () => {
    setFeatures(defaultFeatures);
    setHasChanges(true);
    toast.info('Configuration reset to defaults');
  };

  const getCategoryFeatures = (category: Feature['category']) => 
    features.filter(f => f.category === category);

  const enabledCount = features.filter(f => f.enabled).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-tech">
            <Sliders className="h-7 w-7 text-white" />
          </div>
          <div>
            <h2 className="text-3xl font-bold">Feature Customization</h2>
            <p className="text-muted-foreground">Enable or disable features according to your needs</p>
          </div>
        </div>
        <Badge variant="secondary" className="text-lg px-4 py-2">
          {enabledCount} / {features.length} Enabled
        </Badge>
      </div>

      <Card className="card-modern">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-primary" />
            Customize Your Experience
          </CardTitle>
          <CardDescription>
            Toggle features on or off to customize your Tally experience. Changes are saved automatically and take effect immediately.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="core" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="core">Core ({getCategoryFeatures('core').length})</TabsTrigger>
              <TabsTrigger value="enterprise">Enterprise ({getCategoryFeatures('enterprise').length})</TabsTrigger>
              <TabsTrigger value="tools">Tools ({getCategoryFeatures('tools').length})</TabsTrigger>
              <TabsTrigger value="analytics">Analytics ({getCategoryFeatures('analytics').length})</TabsTrigger>
            </TabsList>

            {(['core', 'enterprise', 'tools', 'analytics'] as const).map(category => (
              <TabsContent key={category} value={category} className="space-y-4">
                {getCategoryFeatures(category).map(feature => (
                  <Card key={feature.id} className={`transition-all ${feature.enabled ? 'border-primary/50 bg-primary/5' : 'opacity-60'}`}>
                    <CardContent className="flex items-center justify-between p-4">
                      <div className="flex items-center gap-4 flex-1">
                        <div className="text-3xl">{feature.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <Label htmlFor={feature.id} className="text-base font-semibold cursor-pointer">
                              {feature.name}
                            </Label>
                            {feature.enabled && (
                              <Badge variant="default" className="text-xs">Active</Badge>
                            )}
                          </div>
                          <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                      </div>
                      <Switch
                        id={feature.id}
                        checked={feature.enabled}
                        onCheckedChange={() => handleToggle(feature.id)}
                        className="data-[state=checked]:bg-primary"
                      />
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            ))}
          </Tabs>

          <div className="flex gap-3 mt-6 pt-6 border-t">
            <Button
              onClick={handleSave}
              disabled={!hasChanges}
              className="btn-modern btn-primary flex-1"
            >
              <Save className="h-4 w-4 mr-2" />
              Save Configuration
            </Button>
            <Button
              onClick={handleReset}
              variant="outline"
              className="btn-modern"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              Reset to Defaults
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
