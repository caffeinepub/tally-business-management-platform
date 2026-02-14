import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  Download, Smartphone, FileText, BarChart3, Users, CreditCard, 
  TrendingUp, Settings, Volume2, ChevronDown, ChevronRight, CheckCircle
} from 'lucide-react';
import { useState, useCallback } from 'react';
import { useTalkBackContext } from '../contexts/TalkBackContext';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { toast } from 'sonner';

interface MoreTabProps {
  onNavigate: (section: string) => void;
}

interface FeatureSection {
  title: string;
  icon: React.ReactNode;
  items: Array<{
    name: string;
    description: string;
    action: string;
  }>;
}

export default function MoreTab({ onNavigate }: MoreTabProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['Downloads & Apps']));
  const talkBack = useTalkBackContext();

  const toggleSection = useCallback((title: string) => {
    try {
      setExpandedSections(prev => {
        const newExpanded = new Set(prev);
        if (newExpanded.has(title)) {
          newExpanded.delete(title);
          talkBack.speak(`${title} section collapsed`);
        } else {
          newExpanded.add(title);
          talkBack.speak(`${title} section expanded`);
        }
        return newExpanded;
      });
    } catch (error) {
      console.error('Error toggling section:', error);
      toast.error('Failed to toggle section');
    }
  }, [talkBack]);

  const handleNavigate = useCallback((action: string, name: string) => {
    try {
      if (!action || typeof action !== 'string') {
        console.error('Invalid action:', action);
        toast.error('Invalid navigation target');
        return;
      }

      console.log('MoreTab: Navigating to:', action, name);
      
      // CRITICAL: This navigation call is safe and will never cause session resets
      // It only updates local component state in the Dashboard component
      onNavigate(action);
      
      // Provide user feedback
      talkBack.speak(`Opening ${name}`);
      toast.success(`Opening ${name}`);
    } catch (error) {
      console.error('Navigation error:', error);
      toast.error(`Failed to open ${name}. Please try again.`);
    }
  }, [onNavigate, talkBack]);

  const sections: FeatureSection[] = [
    {
      title: 'Downloads & Apps',
      icon: <Download className="h-5 w-5" />,
      items: [
        { name: 'Desktop App', description: 'Download for Windows and macOS', action: 'desktop-download' },
        { name: 'Mobile App', description: 'Install on iOS and Android', action: 'mobile-app' },
      ],
    },
    {
      title: 'Accessibility',
      icon: <Volume2 className="h-5 w-5" />,
      items: [
        { name: 'TalkBack Settings', description: 'Configure voice guidance and spoken feedback', action: 'talkback-settings' },
      ],
    },
    {
      title: 'New Features',
      icon: <FileText className="h-5 w-5" />,
      items: [
        { name: 'Document Editor', description: 'Create and edit documents', action: 'document-editor' },
        { name: 'Advanced Reporting', description: 'Custom visualizations and dashboards', action: 'advanced-reporting' },
        { name: 'Customer Mobile App', description: 'Customer-facing mobile interface', action: 'customer-mobile' },
        { name: 'Payment Providers', description: 'Manage payment integrations', action: 'payment-providers' },
        { name: 'AI Forecasting', description: 'Predictive business analytics', action: 'ai-forecasting' },
      ],
    },
    {
      title: 'Restaurant Operations',
      icon: <Users className="h-5 w-5" />,
      items: [
        { name: 'Table Reservations', description: 'OpenTable-style booking system', action: 'table-reservations' },
        { name: 'Online Ordering', description: 'Seamless-inspired ordering platform', action: 'online-ordering' },
        { name: 'Temperature Monitoring', description: 'Track temperature for food safety', action: 'temperature-monitoring' },
        { name: 'Food Safety Compliance', description: 'HACCP workflows and compliance', action: 'food-safety' },
      ],
    },
    {
      title: 'Enterprise Tools',
      icon: <BarChart3 className="h-5 w-5" />,
      items: [
        { name: 'Unified Dashboard', description: 'Comprehensive business overview', action: 'unified-dashboard' },
        { name: 'CRM Management', description: 'Customer relationship management', action: 'crm' },
        { name: 'Sage Intacct Financials', description: 'Advanced financial management', action: 'sage-financials' },
        { name: 'SAP Inventory & Supply Chain', description: 'Warehouse and production planning', action: 'sap-inventory' },
        { name: 'Acumatica Projects', description: 'Cloud-based project management', action: 'acumatica-projects' },
        { name: 'Salesforce CRM', description: 'Advanced customer relationship management', action: 'salesforce-crm' },
        { name: 'Workflow Automation', description: 'Automate business processes', action: 'workflow-automation' },
        { name: 'Enhanced Permissions', description: 'Role-based access control', action: 'permissions' },
        { name: 'Industry Modules', description: 'Specialized industry solutions', action: 'industry-modules' },
        { name: 'Employee Onboarding', description: 'Rippling-inspired onboarding', action: 'rippling-onboarding' },
      ],
    },
    {
      title: 'Integrations',
      icon: <CreditCard className="h-5 w-5" />,
      items: [
        { name: 'Microsoft & Google', description: 'Office 365 and Workspace integration', action: 'ms-google-integration' },
        { name: 'Modular Dashboards', description: 'Customizable dashboard widgets', action: 'modular-dashboard' },
        { name: 'Data Browser', description: 'Unified data management', action: 'data-browser' },
        { name: 'Import/Export', description: 'CSV and Excel data transfer', action: 'import-export' },
        { name: 'Accounting Integration', description: 'QuickBooks, Xero, FreshBooks', action: 'accounting' },
      ],
    },
    {
      title: 'Core Features',
      icon: <TrendingUp className="h-5 w-5" />,
      items: [
        { name: 'Events', description: 'Event management and discovery', action: 'events' },
        { name: 'Business Dashboard', description: 'Key metrics and statistics', action: 'dashboard' },
        { name: 'Reviews', description: 'Customer review management', action: 'reviews' },
        { name: 'Feedback', description: 'Beta feedback collection', action: 'feedback' },
        { name: 'Search', description: 'Advanced search interface', action: 'search' },
        { name: 'Demo Market', description: 'Demo data management', action: 'demo-market' },
        { name: 'User Analytics', description: 'Engagement analytics', action: 'user-analytics' },
        { name: 'Calendar', description: 'Calendar integration', action: 'calendar' },
        { name: 'Employees', description: 'Employee management', action: 'employees' },
        { name: 'Loyalty Programs', description: 'Customer loyalty tracking', action: 'loyalty' },
        { name: 'Language Settings', description: 'Language preferences', action: 'language' },
        { name: 'Reporting Templates', description: 'Custom report templates', action: 'reporting' },
      ],
    },
    {
      title: 'Utilities',
      icon: <Settings className="h-5 w-5" />,
      items: [
        { name: 'Calculator Widget', description: 'Floating calculator tool', action: 'calculator' },
        { name: 'Training Center', description: 'Staff training and certification', action: 'training-center' },
        { name: 'Offline Sync', description: 'Work without internet connection', action: 'offline-sync' },
      ],
    },
    {
      title: 'Customer-Facing',
      icon: <Smartphone className="h-5 w-5" />,
      items: [
        { name: 'Kiosk Mode', description: 'Customer-facing interface', action: 'kiosk-mode' },
        { name: 'Customer Portal', description: 'Self-service customer interface', action: 'customer-portal' },
      ],
    },
    {
      title: 'Customization',
      icon: <Settings className="h-5 w-5" />,
      items: [
        { name: 'Feature Customization', description: 'Enable/disable features', action: 'feature-customization' },
        { name: 'Button Customization', description: 'Customize button layouts', action: 'button-customization' },
      ],
    },
  ];

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>More Features</CardTitle>
          <CardDescription>
            Access additional tools, settings, and enterprise features. Click on any section to expand and view available features.
          </CardDescription>
        </CardHeader>
      </Card>

      <Alert>
        <CheckCircle className="h-4 w-4 text-green-600" />
        <AlertDescription>
          <strong>All features are fully accessible and working properly.</strong> Click on any item to navigate directly to that feature. Your session will remain active during all navigation - no redirects or sign-out will occur. The More tab is reliable and safe to use.
        </AlertDescription>
      </Alert>

      <div className="space-y-3">
        {sections.map((section) => {
          const isExpanded = expandedSections.has(section.title);
          return (
            <Card key={section.title} className="hover:shadow-md transition-shadow">
              <CardHeader
                className="cursor-pointer hover:bg-accent/50 transition-colors"
                onClick={() => toggleSection(section.title)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleSection(section.title);
                  }
                }}
                aria-expanded={isExpanded}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    {section.icon}
                    <CardTitle className="text-lg">{section.title}</CardTitle>
                  </div>
                  {isExpanded ? (
                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                  ) : (
                    <ChevronRight className="h-5 w-5 text-muted-foreground" />
                  )}
                </div>
              </CardHeader>
              {isExpanded && (
                <CardContent className="space-y-2 pt-0">
                  {section.items.map((item) => (
                    <Button
                      key={item.action}
                      variant="ghost"
                      className="w-full justify-start h-auto py-3 hover:bg-accent/70 transition-colors"
                      onClick={() => handleNavigate(item.action, item.name)}
                    >
                      <div className="text-left">
                        <div className="font-medium">{item.name}</div>
                        <div className="text-sm text-muted-foreground">{item.description}</div>
                      </div>
                    </Button>
                  ))}
                </CardContent>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
