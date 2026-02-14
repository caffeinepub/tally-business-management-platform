import { Download, Monitor, Apple, CheckCircle2, ExternalLink, Info } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

export default function DesktopDownload() {
  const handleDownload = (platform: 'windows' | 'mac') => {
    // In a real implementation, these would point to actual download URLs
    const downloadUrls = {
      windows: '#download-windows',
      mac: '#download-mac'
    };
    
    // For now, show an alert since this is a demonstration
    alert(`Desktop download for ${platform === 'windows' ? 'Windows' : 'macOS'} will be available soon. The desktop app provides:\n\n✓ Native desktop experience\n✓ Offline functionality\n✓ Automatic updates\n✓ All web features included\n✓ Seamless sync with web app`);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-tech">
          <Download className="h-7 w-7 text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold">Desktop App</h2>
          <p className="text-muted-foreground">Download Tally for Windows and macOS</p>
        </div>
      </div>

      {/* Info Alert */}
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>
          The desktop version provides a native app experience with offline support, automatic updates, and seamless synchronization with the web app. All features from the web version are included.
        </AlertDescription>
      </Alert>

      {/* Download Cards */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Windows Download */}
        <Card className="border-2 hover:border-primary/50 transition-colors">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <Monitor className="h-8 w-8 text-primary" />
              <Badge variant="secondary">Latest Version</Badge>
            </div>
            <CardTitle className="text-2xl">Windows</CardTitle>
            <CardDescription>For Windows 10 and later</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Native Windows application</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Automatic updates</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Offline mode support</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>System tray integration</span>
              </div>
            </div>
            <Separator />
            <Button 
              onClick={() => handleDownload('windows')}
              className="w-full btn-modern btn-primary"
              size="lg"
            >
              <Download className="h-5 w-5 mr-2" />
              Download for Windows
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Version 1.0.0 • 85 MB
            </p>
          </CardContent>
        </Card>

        {/* macOS Download */}
        <Card className="border-2 hover:border-primary/50 transition-colors">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <Apple className="h-8 w-8 text-primary" />
              <Badge variant="secondary">Latest Version</Badge>
            </div>
            <CardTitle className="text-2xl">macOS</CardTitle>
            <CardDescription>For macOS 10.15 (Catalina) and later</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Native macOS application</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Automatic updates</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Offline mode support</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Menu bar integration</span>
              </div>
            </div>
            <Separator />
            <Button 
              onClick={() => handleDownload('mac')}
              className="w-full btn-modern btn-primary"
              size="lg"
            >
              <Download className="h-5 w-5 mr-2" />
              Download for macOS
            </Button>
            <p className="text-xs text-muted-foreground text-center">
              Version 1.0.0 • 92 MB
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Features Section */}
      <Card>
        <CardHeader>
          <CardTitle>Desktop App Features</CardTitle>
          <CardDescription>Everything you need for efficient business management</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">All Web Features</h4>
                  <p className="text-sm text-muted-foreground">
                    Access all features from the web app including inventory, POS, analytics, and more
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Offline Support</h4>
                  <p className="text-sm text-muted-foreground">
                    Work without internet connection and sync automatically when online
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Automatic Updates</h4>
                  <p className="text-sm text-muted-foreground">
                    Always stay up-to-date with the latest features and security patches
                  </p>
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Seamless Sync</h4>
                  <p className="text-sm text-muted-foreground">
                    Data syncs automatically between desktop and web versions
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Native Performance</h4>
                  <p className="text-sm text-muted-foreground">
                    Optimized for desktop with faster load times and better resource management
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Demo Mode</h4>
                  <p className="text-sm text-muted-foreground">
                    Full demo mode support for training and testing without affecting real data
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Installation Instructions */}
      <Card>
        <CardHeader>
          <CardTitle>Installation Instructions</CardTitle>
          <CardDescription>Quick guide to get started with the desktop app</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* Windows Instructions */}
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Monitor className="h-5 w-5 text-primary" />
                Windows Installation
              </h4>
              <ol className="space-y-2 text-sm text-muted-foreground ml-7">
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-foreground">1.</span>
                  <span>Download the Tally installer (.exe file) for Windows</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-foreground">2.</span>
                  <span>Double-click the downloaded file to start the installation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-foreground">3.</span>
                  <span>Follow the installation wizard and accept the license agreement</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-foreground">4.</span>
                  <span>Launch Tally from the Start menu or desktop shortcut</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-foreground">5.</span>
                  <span>Log in with your Internet Identity to sync your data</span>
                </li>
              </ol>
            </div>

            <Separator />

            {/* macOS Instructions */}
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Apple className="h-5 w-5 text-primary" />
                macOS Installation
              </h4>
              <ol className="space-y-2 text-sm text-muted-foreground ml-7">
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-foreground">1.</span>
                  <span>Download the Tally installer (.dmg file) for macOS</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-foreground">2.</span>
                  <span>Open the downloaded .dmg file</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-foreground">3.</span>
                  <span>Drag the Tally app icon to your Applications folder</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-foreground">4.</span>
                  <span>Launch Tally from Applications or Spotlight search</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-semibold text-foreground">5.</span>
                  <span>Log in with your Internet Identity to sync your data</span>
                </li>
              </ol>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* System Requirements */}
      <Card>
        <CardHeader>
          <CardTitle>System Requirements</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Monitor className="h-5 w-5 text-primary" />
                Windows
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• Windows 10 or later (64-bit)</li>
                <li>• 4 GB RAM minimum (8 GB recommended)</li>
                <li>• 200 MB available disk space</li>
                <li>• Internet connection for sync</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-3 flex items-center gap-2">
                <Apple className="h-5 w-5 text-primary" />
                macOS
              </h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>• macOS 10.15 (Catalina) or later</li>
                <li>• 4 GB RAM minimum (8 GB recommended)</li>
                <li>• 200 MB available disk space</li>
                <li>• Internet connection for sync</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* FAQ */}
      <Card>
        <CardHeader>
          <CardTitle>Frequently Asked Questions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">Is the desktop app free?</h4>
            <p className="text-sm text-muted-foreground">
              Yes, the desktop app is included with your Tally account at no additional cost.
            </p>
          </div>
          <Separator />
          <div>
            <h4 className="font-semibold mb-2">Can I use both web and desktop versions?</h4>
            <p className="text-sm text-muted-foreground">
              Absolutely! Your data syncs automatically between the web and desktop versions, so you can switch seamlessly between them.
            </p>
          </div>
          <Separator />
          <div>
            <h4 className="font-semibold mb-2">How do updates work?</h4>
            <p className="text-sm text-muted-foreground">
              The desktop app checks for updates automatically and notifies you when a new version is available. Updates install in the background with minimal disruption.
            </p>
          </div>
          <Separator />
          <div>
            <h4 className="font-semibold mb-2">What happens if I'm offline?</h4>
            <p className="text-sm text-muted-foreground">
              You can continue working offline with full access to your data. Changes sync automatically when you reconnect to the internet.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Support Link */}
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription className="flex items-center justify-between">
          <span>Need help with installation or have questions?</span>
          <Button variant="link" size="sm" className="gap-2">
            Visit Help Center
            <ExternalLink className="h-4 w-4" />
          </Button>
        </AlertDescription>
      </Alert>
    </div>
  );
}
