import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { 
  Store, 
  UtensilsCrossed, 
  Briefcase, 
  ShoppingBag, 
  Heart, 
  Factory, 
  GraduationCap, 
  Building2,
  CheckCircle2,
  Settings
} from 'lucide-react';
import { toast } from 'sonner';

interface IndustryModule {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  features: string[];
  enabled: boolean;
  category: string;
}

export default function IndustryModules() {
  const [modules, setModules] = useState<IndustryModule[]>([
    {
      id: 'retail',
      name: 'Retail',
      description: 'Specialized tools for retail operations',
      icon: <Store className="h-6 w-6" />,
      category: 'Commerce',
      enabled: true,
      features: [
        'Advanced inventory management',
        'Multi-location support',
        'Customer loyalty programs',
        'Merchandising tools',
        'Seasonal planning'
      ]
    },
    {
      id: 'restaurant',
      name: 'Restaurant & Hospitality',
      description: 'Complete restaurant management solution',
      icon: <UtensilsCrossed className="h-6 w-6" />,
      category: 'Hospitality',
      enabled: false,
      features: [
        'Table management',
        'Menu management',
        'Kitchen display system',
        'Reservation system',
        'Food safety compliance'
      ]
    },
    {
      id: 'services',
      name: 'Professional Services',
      description: 'Tools for service-based businesses',
      icon: <Briefcase className="h-6 w-6" />,
      category: 'Services',
      enabled: false,
      features: [
        'Appointment scheduling',
        'Service tracking',
        'Client management',
        'Project-based billing',
        'Resource allocation'
      ]
    },
    {
      id: 'ecommerce',
      name: 'E-commerce',
      description: 'Online store management and fulfillment',
      icon: <ShoppingBag className="h-6 w-6" />,
      category: 'Commerce',
      enabled: false,
      features: [
        'Online order management',
        'Shipping integration',
        'Digital marketing tools',
        'Customer analytics',
        'Multi-channel selling'
      ]
    },
    {
      id: 'healthcare',
      name: 'Healthcare',
      description: 'Healthcare practice management',
      icon: <Heart className="h-6 w-6" />,
      category: 'Healthcare',
      enabled: false,
      features: [
        'Patient management',
        'Appointment scheduling',
        'Compliance tracking',
        'Billing workflows',
        'Medical records'
      ]
    },
    {
      id: 'manufacturing',
      name: 'Manufacturing',
      description: 'Production and supply chain management',
      icon: <Factory className="h-6 w-6" />,
      category: 'Manufacturing',
      enabled: false,
      features: [
        'Production planning',
        'Quality control',
        'Supply chain management',
        'Equipment maintenance',
        'Bill of materials'
      ]
    }
  ]);

  const toggleModule = (id: string) => {
    setModules(modules.map(m => 
      m.id === id ? { ...m, enabled: !m.enabled } : m
    ));
    const module = modules.find(m => m.id === id);
    toast.success(`${module?.name} module ${module?.enabled ? 'disabled' : 'enabled'}`);
  };

  const enabledCount = modules.filter(m => m.enabled).length;

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Industry-Specific Modules</h1>
          <p className="text-muted-foreground">
            Activate specialized features tailored to your business type
          </p>
        </div>
        <Badge variant="outline" className="text-base px-4 py-2">
          {enabledCount} / {modules.length} Active
        </Badge>
      </div>

      <Card className="border-primary/20 bg-primary/5">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            Industry Module System
          </CardTitle>
          <CardDescription>
            Select and activate the modules that match your business needs. Each module provides 
            specialized workflows, dashboards, and features designed for specific industries.
          </CardDescription>
        </CardHeader>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        {modules.map((module) => (
          <Card 
            key={module.id} 
            className={`hover:border-primary/30 transition-colors ${
              module.enabled ? 'border-primary/50 bg-primary/5' : ''
            }`}
          >
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`h-12 w-12 rounded-lg flex items-center justify-center ${
                    module.enabled ? 'bg-primary text-primary-foreground' : 'bg-primary/10'
                  }`}>
                    {module.icon}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <CardTitle className="text-lg">{module.name}</CardTitle>
                      {module.enabled && (
                        <Badge variant="default" className="gap-1">
                          <CheckCircle2 className="h-3 w-3" />
                          Active
                        </Badge>
                      )}
                    </div>
                    <CardDescription>{module.description}</CardDescription>
                    <Badge variant="outline" className="mt-2">{module.category}</Badge>
                  </div>
                </div>
                <Switch
                  checked={module.enabled}
                  onCheckedChange={() => toggleModule(module.id)}
                />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-sm font-medium mb-2">Key Features:</p>
                <ul className="space-y-1">
                  {module.features.map((feature, index) => (
                    <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                      <div className="h-1 w-1 rounded-full bg-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
              {module.enabled && (
                <Button variant="outline" size="sm" className="w-full mt-4">
                  <Settings className="h-4 w-4 mr-2" />
                  Configure Module
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
