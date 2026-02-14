import { HelpCircle } from 'lucide-react';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';

interface HelpTooltipProps {
  tooltipId: string;
}

const tooltipContent: Record<string, string> = {
  'netsuite-dashboard-help': 'The unified dashboard provides a comprehensive overview of all your business operations, including sales, inventory, employees, and financial metrics. Customize widgets and refresh data in real-time.',
  'crm-management-help': 'Manage customer relationships, track leads through the sales pipeline, and analyze customer lifetime value. Add new customers, track interactions, and monitor conversion rates.',
  'accounting-integration-help': 'Connect your accounting software to automatically sync financial data. Supports QuickBooks, Xero, and FreshBooks with bi-directional data synchronization.',
  'reporting-templates-help': 'Create custom report templates with drag-and-drop functionality. Choose from pre-built templates or design your own with specific data fields and layouts.',
  'customer-portal-orders-help': 'Track your order status in real-time, view delivery updates, and access tracking numbers. Contact support if you have any questions about your orders.',
  'advanced-reporting-help': 'Build complex reports with multiple data sources, custom calculations, and advanced filtering. Schedule automated report generation and delivery.',
  'inventory-enterprise-help': 'Enterprise-grade inventory management with multi-location tracking, automated reordering, and advanced analytics. Integrate with accounting for real-time valuation.',
};

export function HelpTooltip({ tooltipId }: HelpTooltipProps) {
  const content = tooltipContent[tooltipId] || 'Help information for this feature.';

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <button className="inline-flex items-center justify-center h-8 w-8 rounded-full hover:bg-muted transition-colors">
            <HelpCircle className="h-4 w-4 text-muted-foreground" />
          </button>
        </TooltipTrigger>
        <TooltipContent className="max-w-xs">
          <p className="text-sm">{content}</p>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
}
