import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';
import { 
  Cloud, 
  Calendar, 
  Users, 
  FileText, 
  Mail, 
  Video, 
  CheckCircle2, 
  XCircle, 
  RefreshCw,
  Link as LinkIcon,
  Unlink,
  Info
} from 'lucide-react';
import { toast } from 'sonner';

interface IntegrationService {
  id: string;
  name: string;
  provider: 'microsoft' | 'google';
  icon: React.ReactNode;
  description: string;
  features: string[];
  connected: boolean;
}

export default function MicrosoftGoogleIntegration() {
  const [activeTab, setActiveTab] = useState<'microsoft' | 'google'>('microsoft');
  const [connecting, setConnecting] = useState<string | null>(null);

  const microsoftServices: IntegrationService[] = [
    {
      id: 'outlook',
      name: 'Outlook',
      provider: 'microsoft',
      icon: <Mail className="h-5 w-5" />,
      description: 'Email integration for customer communication',
      features: ['Email sync', 'Contact management', 'Calendar integration'],
      connected: false
    },
    {
      id: 'teams',
      name: 'Microsoft Teams',
      provider: 'microsoft',
      icon: <Users className="h-5 w-5" />,
      description: 'Team collaboration and communication',
      features: ['Chat integration', 'Meeting scheduling', 'File sharing'],
      connected: false
    },
    {
      id: 'sharepoint',
      name: 'SharePoint',
      provider: 'microsoft',
      icon: <FileText className="h-5 w-5" />,
      description: 'Document management and storage',
      features: ['Document sync', 'Version control', 'Team collaboration'],
      connected: false
    },
    {
      id: 'onedrive',
      name: 'OneDrive',
      provider: 'microsoft',
      icon: <Cloud className="h-5 w-5" />,
      description: 'Cloud file storage and synchronization',
      features: ['File backup', 'Cross-device sync', 'Sharing capabilities'],
      connected: false
    },
    {
      id: 'calendar',
      name: 'Microsoft Calendar',
      provider: 'microsoft',
      icon: <Calendar className="h-5 w-5" />,
      description: 'Calendar and event synchronization',
      features: ['Event sync', 'Meeting scheduling', 'Reminders'],
      connected: false
    }
  ];

  const googleServices: IntegrationService[] = [
    {
      id: 'gmail',
      name: 'Gmail',
      provider: 'google',
      icon: <Mail className="h-5 w-5" />,
      description: 'Email integration for business communication',
      features: ['Email sync', 'Contact management', 'Labels and filters'],
      connected: false
    },
    {
      id: 'google-calendar',
      name: 'Google Calendar',
      provider: 'google',
      icon: <Calendar className="h-5 w-5" />,
      description: 'Calendar and event management',
      features: ['Event sync', 'Meeting scheduling', 'Shared calendars'],
      connected: false
    },
    {
      id: 'google-drive',
      name: 'Google Drive',
      provider: 'google',
      icon: <Cloud className="h-5 w-5" />,
      description: 'Cloud storage and file management',
      features: ['File storage', 'Real-time collaboration', 'Sharing'],
      connected: false
    },
    {
      id: 'google-contacts',
      name: 'Google Contacts',
      provider: 'google',
      icon: <Users className="h-5 w-5" />,
      description: 'Contact synchronization and management',
      features: ['Contact sync', 'Group management', 'Auto-updates'],
      connected: false
    },
    {
      id: 'google-meet',
      name: 'Google Meet',
      provider: 'google',
      icon: <Video className="h-5 w-5" />,
      description: 'Video conferencing integration',
      features: ['Meeting scheduling', 'Video calls', 'Screen sharing'],
      connected: false
    }
  ];

  const handleConnect = async (serviceId: string) => {
    setConnecting(serviceId);
    
    // Simulate connection process
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    toast.success(`Successfully connected to ${serviceId}`);
    setConnecting(null);
  };

  const handleDisconnect = async (serviceId: string) => {
    toast.success(`Disconnected from ${serviceId}`);
  };

  const handleSync = async (serviceId: string) => {
    toast.success(`Syncing ${serviceId}...`);
  };

  const renderServiceCard = (service: IntegrationService) => (
    <Card key={service.id} className="hover:border-primary/30 transition-colors">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
              {service.icon}
            </div>
            <div>
              <CardTitle className="text-lg">{service.name}</CardTitle>
              <CardDescription className="text-sm mt-1">
                {service.description}
              </CardDescription>
            </div>
          </div>
          {service.connected ? (
            <Badge variant="default" className="gap-1">
              <CheckCircle2 className="h-3 w-3" />
              Connected
            </Badge>
          ) : (
            <Badge variant="outline" className="gap-1">
              <XCircle className="h-3 w-3" />
              Not Connected
            </Badge>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-sm font-medium mb-2">Features:</p>
          <ul className="space-y-1">
            {service.features.map((feature, index) => (
              <li key={index} className="text-sm text-muted-foreground flex items-center gap-2">
                <div className="h-1 w-1 rounded-full bg-primary" />
                {feature}
              </li>
            ))}
          </ul>
        </div>
        
        <div className="flex gap-2">
          {service.connected ? (
            <>
              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSync(service.id)}
                className="flex-1"
              >
                <RefreshCw className="h-4 w-4 mr-2" />
                Sync Now
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={() => handleDisconnect(service.id)}
              >
                <Unlink className="h-4 w-4 mr-2" />
                Disconnect
              </Button>
            </>
          ) : (
            <Button
              onClick={() => handleConnect(service.id)}
              disabled={connecting === service.id}
              className="w-full"
              size="sm"
            >
              {connecting === service.id ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Connecting...
                </>
              ) : (
                <>
                  <LinkIcon className="h-4 w-4 mr-2" />
                  Connect
                </>
              )}
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold mb-2">Microsoft & Google Integration</h1>
        <p className="text-muted-foreground">
          Connect your Microsoft 365 and Google Workspace accounts for seamless data synchronization
        </p>
      </div>

      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          Enterprise-grade integrations inspired by Microsoft Dynamics 365 and Google Workspace. 
          Connect your accounts to sync calendars, contacts, documents, and enable team collaboration.
        </AlertDescription>
      </Alert>

      <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as 'microsoft' | 'google')}>
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="microsoft" className="gap-2">
            <img src="/assets/generated/microsoft-365-logo-transparent.dim_200x100.png" alt="Microsoft" className="h-5 w-auto" />
            Microsoft 365
          </TabsTrigger>
          <TabsTrigger value="google" className="gap-2">
            <img src="/assets/generated/google-workspace-logo-transparent.dim_200x100.png" alt="Google" className="h-5 w-auto" />
            Google Workspace
          </TabsTrigger>
        </TabsList>

        <TabsContent value="microsoft" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Microsoft 365 Integration</CardTitle>
              <CardDescription>
                Connect your Microsoft 365 account to enable seamless integration with Outlook, Teams, SharePoint, and OneDrive
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div>
                  <Label htmlFor="ms-client-id">Client ID</Label>
                  <Input id="ms-client-id" placeholder="Enter your Microsoft Client ID" />
                </div>
                <div>
                  <Label htmlFor="ms-client-secret">Client Secret</Label>
                  <Input id="ms-client-secret" type="password" placeholder="Enter your Client Secret" />
                </div>
                <Button className="w-full">
                  <LinkIcon className="h-4 w-4 mr-2" />
                  Authorize Microsoft 365
                </Button>
              </div>
            </CardContent>
          </Card>

          <Separator />

          <div>
            <h3 className="text-xl font-semibold mb-4">Available Services</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {microsoftServices.map(renderServiceCard)}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="google" className="space-y-6 mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Google Workspace Integration</CardTitle>
              <CardDescription>
                Connect your Google Workspace account to enable integration with Gmail, Calendar, Drive, and Meet
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4">
                <div>
                  <Label htmlFor="google-client-id">Client ID</Label>
                  <Input id="google-client-id" placeholder="Enter your Google Client ID" />
                </div>
                <div>
                  <Label htmlFor="google-client-secret">Client Secret</Label>
                  <Input id="google-client-secret" type="password" placeholder="Enter your Client Secret" />
                </div>
                <Button className="w-full">
                  <LinkIcon className="h-4 w-4 mr-2" />
                  Authorize Google Workspace
                </Button>
              </div>
            </CardContent>
          </Card>

          <Separator />

          <div>
            <h3 className="text-xl font-semibold mb-4">Available Services</h3>
            <div className="grid gap-4 md:grid-cols-2">
              {googleServices.map(renderServiceCard)}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
