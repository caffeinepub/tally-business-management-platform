import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { 
  DollarSign, 
  CheckCircle2, 
  AlertCircle, 
  RefreshCw, 
  Plus,
  Trash2,
  Download
} from 'lucide-react';
import { toast } from 'sonner';
import { HelpTooltip } from './HelpTooltipSystem';

const accountingSoftware = [
  { 
    id: 'quickbooks', 
    name: 'QuickBooks', 
    logo: '/assets/generated/quickbooks-logo.dim_200x100.png',
    description: 'Popular accounting software for small businesses'
  },
  { 
    id: 'xero', 
    name: 'Xero', 
    logo: '/assets/generated/xero-logo.dim_200x100.png',
    description: 'Cloud-based accounting platform'
  },
  { 
    id: 'freshbooks', 
    name: 'FreshBooks', 
    logo: '/assets/generated/freshbooks-logo.dim_200x100.png',
    description: 'Invoicing and accounting for freelancers'
  },
];

export default function AccountingIntegration() {
  const [integrations, setIntegrations] = useState<any[]>([]);
  const [selectedSoftware, setSelectedSoftware] = useState('');
  const [apiKey, setApiKey] = useState('');
  const [companyId, setCompanyId] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleAddIntegration = async () => {
    if (!selectedSoftware || !apiKey) {
      toast.error('Please select software and enter API key');
      return;
    }

    setIsLoading(true);
    // Mock integration creation
    setTimeout(() => {
      const newIntegration = {
        id: Date.now(),
        software: selectedSoftware,
        connectionStatus: 'connected',
        lastSync: Date.now() * 1000000,
        config: JSON.stringify({ apiKey, companyId })
      };
      setIntegrations([...integrations, newIntegration]);
      toast.success(`${selectedSoftware} integration added successfully`);
      setSelectedSoftware('');
      setApiKey('');
      setCompanyId('');
      setIsLoading(false);
    }, 1000);
  };

  const handleSync = (software: string) => {
    toast.success(`Syncing data with ${software}...`);
    setTimeout(() => {
      toast.success(`${software} sync completed`);
    }, 2000);
  };

  const handleExport = (format: string) => {
    toast.success(`Exporting data in ${format} format...`);
  };

  const handleDelete = (id: number) => {
    setIntegrations(integrations.filter(i => i.id !== id));
    toast.success('Integration removed');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 p-4 bg-primary/5 rounded-2xl">
          <img 
            src="/assets/generated/accounting-integration-icon-transparent.dim_64x64.png" 
            alt="Accounting Integration" 
            className="h-12 w-12 object-contain"
          />
          <div>
            <h2 className="text-3xl font-bold text-foreground">Accounting Integration</h2>
            <p className="text-muted-foreground">Connect with popular accounting software</p>
          </div>
        </div>
      </div>

      {/* Add New Integration */}
      <Card className="shadow-soft">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Add Integration
              </CardTitle>
              <CardDescription>
                Connect your accounting software to sync financial data
              </CardDescription>
            </div>
            <HelpTooltip tooltipId="accounting-integration-help" />
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {accountingSoftware.map((software) => (
              <div
                key={software.id}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all ${
                  selectedSoftware === software.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => setSelectedSoftware(software.id)}
              >
                <div className="flex flex-col items-center text-center space-y-2">
                  <img 
                    src={software.logo} 
                    alt={software.name}
                    className="h-12 object-contain"
                  />
                  <h4 className="font-semibold">{software.name}</h4>
                  <p className="text-xs text-muted-foreground">{software.description}</p>
                </div>
              </div>
            ))}
          </div>

          {selectedSoftware && (
            <>
              <Separator />
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="api-key">API Key *</Label>
                  <Input
                    id="api-key"
                    type="password"
                    placeholder="Enter your API key"
                    value={apiKey}
                    onChange={(e) => setApiKey(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company-id">Company ID (Optional)</Label>
                  <Input
                    id="company-id"
                    placeholder="Enter your company ID"
                    value={companyId}
                    onChange={(e) => setCompanyId(e.target.value)}
                  />
                </div>
                <Button 
                  onClick={handleAddIntegration} 
                  disabled={isLoading}
                  className="w-full"
                >
                  {isLoading ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Connecting...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Connect {selectedSoftware}
                    </>
                  )}
                </Button>
              </div>
            </>
          )}
        </CardContent>
      </Card>

      {/* Connected Integrations */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <DollarSign className="h-5 w-5" />
            Connected Integrations
          </CardTitle>
          <CardDescription>
            Manage your accounting software connections
          </CardDescription>
        </CardHeader>
        <CardContent>
          {integrations.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground">
              <DollarSign className="h-12 w-12 mx-auto mb-3 opacity-50" />
              <p>No integrations connected yet</p>
              <p className="text-sm">Add your first integration above to get started</p>
            </div>
          ) : (
            <div className="space-y-4">
              {integrations.map((integration) => {
                const software = accountingSoftware.find(s => s.id === integration.software);
                const isConnected = integration.connectionStatus === 'connected';
                
                return (
                  <div
                    key={integration.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      {software && (
                        <img 
                          src={software.logo} 
                          alt={software.name}
                          className="h-8 object-contain"
                        />
                      )}
                      <div>
                        <h4 className="font-semibold capitalize">{integration.software}</h4>
                        <div className="flex items-center gap-2 mt-1">
                          <Badge variant={isConnected ? 'default' : 'destructive'}>
                            {isConnected ? (
                              <>
                                <CheckCircle2 className="h-3 w-3 mr-1" />
                                Connected
                              </>
                            ) : (
                              <>
                                <AlertCircle className="h-3 w-3 mr-1" />
                                Disconnected
                              </>
                            )}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            Last sync: {new Date(integration.lastSync / 1000000).toLocaleString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleSync(integration.software)}
                      >
                        <RefreshCw className="h-4 w-4 mr-2" />
                        Sync
                      </Button>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-destructive hover:text-destructive"
                        onClick={() => handleDelete(integration.id)}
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

      {/* Export Options */}
      <Card className="shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Download className="h-5 w-5" />
            Export Data
          </CardTitle>
          <CardDescription>
            Export financial data in accounting-compatible formats
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button variant="outline" onClick={() => handleExport('CSV')}>
              <Download className="h-4 w-4 mr-2" />
              Export as CSV
            </Button>
            <Button variant="outline" onClick={() => handleExport('Excel')}>
              <Download className="h-4 w-4 mr-2" />
              Export as Excel
            </Button>
            <Button variant="outline" onClick={() => handleExport('PDF')}>
              <Download className="h-4 w-4 mr-2" />
              Export as PDF
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
