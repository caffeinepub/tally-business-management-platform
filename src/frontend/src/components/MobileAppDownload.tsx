import { useState, useEffect } from 'react';
import { Smartphone, Download, X, Apple, Chrome, Info, CheckCircle2, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Separator } from '@/components/ui/separator';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

export default function MobileAppDownload() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isAndroid, setIsAndroid] = useState(false);
  const [showIOSInstructions, setShowIOSInstructions] = useState(false);

  useEffect(() => {
    // Detect platform
    const userAgent = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(userAgent);
    const isAndroidDevice = /android/.test(userAgent);
    
    setIsIOS(isIOSDevice);
    setIsAndroid(isAndroidDevice);

    // Check if already installed
    if (window.matchMedia('(display-mode: standalone)').matches) {
      setIsInstalled(true);
    }

    // Listen for beforeinstallprompt event (Android/Chrome)
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Listen for app installed event
    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) {
      if (isIOS) {
        setShowIOSInstructions(true);
      }
      return;
    }

    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    
    if (outcome === 'accepted') {
      setDeferredPrompt(null);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-tech">
          <Smartphone className="h-7 w-7 text-white" />
        </div>
        <div>
          <h2 className="text-3xl font-bold">Mobile App</h2>
          <p className="text-muted-foreground">Install Tally on your mobile device</p>
        </div>
      </div>

      {/* Installation Status */}
      {isInstalled ? (
        <Alert className="border-green-500/50 bg-green-500/10">
          <CheckCircle2 className="h-4 w-4 text-green-500" />
          <AlertDescription className="text-green-700 dark:text-green-400">
            Tally is already installed on your device! You can access it from your home screen.
          </AlertDescription>
        </Alert>
      ) : (
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Install Tally as a mobile app for the best experience with offline support, push notifications, and quick access from your home screen.
          </AlertDescription>
        </Alert>
      )}

      {/* iOS Instructions Card */}
      {isIOS && !isInstalled && (
        <Card className="border-2 border-primary/50">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <Apple className="h-8 w-8 text-primary" />
              <Badge variant="secondary">iOS / Safari</Badge>
            </div>
            <CardTitle className="text-2xl">Install on iPhone/iPad</CardTitle>
            <CardDescription>Follow these steps to add Tally to your home screen</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary">
                  1
                </div>
                <div>
                  <p className="font-semibold mb-1">Open in Safari</p>
                  <p className="text-sm text-muted-foreground">
                    Make sure you're viewing this page in Safari browser (not Chrome or other browsers)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary">
                  2
                </div>
                <div>
                  <p className="font-semibold mb-1">Tap the Share button</p>
                  <p className="text-sm text-muted-foreground">
                    Tap the <span className="inline-flex items-center px-1.5 py-0.5 rounded bg-muted text-xs font-mono">
                      <ExternalLink className="h-3 w-3" />
                    </span> share icon at the bottom of the screen (or top on iPad)
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary">
                  3
                </div>
                <div>
                  <p className="font-semibold mb-1">Select "Add to Home Screen"</p>
                  <p className="text-sm text-muted-foreground">
                    Scroll down and tap "Add to Home Screen" option
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-bold text-primary">
                  4
                </div>
                <div>
                  <p className="font-semibold mb-1">Confirm installation</p>
                  <p className="text-sm text-muted-foreground">
                    Tap "Add" in the top right corner to install Tally on your home screen
                  </p>
                </div>
              </div>
            </div>

            <Separator />

            <div className="bg-muted/50 rounded-lg p-4">
              <p className="text-sm font-semibold mb-2">💡 Pro Tip</p>
              <p className="text-sm text-muted-foreground">
                Once installed, Tally will work like a native app with offline support and can be launched directly from your home screen!
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Android Install Button */}
      {isAndroid && !isInstalled && deferredPrompt && (
        <Card className="border-2 border-primary/50">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <Chrome className="h-8 w-8 text-primary" />
              <Badge variant="secondary">Android / Chrome</Badge>
            </div>
            <CardTitle className="text-2xl">Install on Android</CardTitle>
            <CardDescription>One-tap installation for Android devices</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Works offline after installation</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Automatic updates</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Push notifications support</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <CheckCircle2 className="h-4 w-4 text-green-500" />
                <span>Quick access from home screen</span>
              </div>
            </div>
            <Separator />
            <Button 
              onClick={handleInstallClick}
              className="w-full btn-modern btn-primary"
              size="lg"
            >
              <Download className="h-5 w-5 mr-2" />
              Install Tally App
            </Button>
          </CardContent>
        </Card>
      )}

      {/* Generic Instructions for Other Browsers */}
      {!isIOS && !isAndroid && !isInstalled && (
        <Card className="border-2">
          <CardHeader>
            <div className="flex items-center justify-between mb-2">
              <Smartphone className="h-8 w-8 text-primary" />
              <Badge variant="secondary">Mobile Browser</Badge>
            </div>
            <CardTitle className="text-2xl">Install on Mobile</CardTitle>
            <CardDescription>Add Tally to your home screen for quick access</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <Alert>
              <Info className="h-4 w-4" />
              <AlertDescription>
                To install Tally as an app, use your browser's "Add to Home Screen" or "Install App" option from the menu.
              </AlertDescription>
            </Alert>
            
            <div className="space-y-3">
              <p className="text-sm font-semibold">General steps:</p>
              <ol className="space-y-2 text-sm text-muted-foreground ml-4">
                <li>1. Open your browser's menu (usually three dots or lines)</li>
                <li>2. Look for "Add to Home Screen" or "Install App"</li>
                <li>3. Follow the prompts to install</li>
                <li>4. Launch Tally from your home screen</li>
              </ol>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Features Section */}
      <Card>
        <CardHeader>
          <CardTitle>Mobile App Features</CardTitle>
          <CardDescription>Everything you need on the go</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Offline Support</h4>
                  <p className="text-sm text-muted-foreground">
                    Work without internet and sync automatically when back online
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Push Notifications</h4>
                  <p className="text-sm text-muted-foreground">
                    Get instant alerts for important business updates
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Camera Integration</h4>
                  <p className="text-sm text-muted-foreground">
                    Scan barcodes, capture receipts, and use AR measurements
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
                  <h4 className="font-semibold mb-1">Quick Access</h4>
                  <p className="text-sm text-muted-foreground">
                    Launch directly from home screen like a native app
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Full Features</h4>
                  <p className="text-sm text-muted-foreground">
                    Access all Tally features including POS, inventory, and analytics
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <h4 className="font-semibold mb-1">Legacy Support</h4>
                  <p className="text-sm text-muted-foreground">
                    Works on older mobile devices with graceful degradation
                  </p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Compatibility Section */}
      <Card>
        <CardHeader>
          <CardTitle>Device Compatibility</CardTitle>
          <CardDescription>Tally works on a wide range of devices</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Apple className="h-5 w-5 text-primary" />
                iOS Devices
              </h4>
              <p className="text-sm text-muted-foreground mb-2">
                Compatible with iPhone and iPad running iOS 11.3 or later
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground ml-4">
                <li>• iPhone 5s and newer</li>
                <li>• iPad Air and newer</li>
                <li>• iPad mini 2 and newer</li>
                <li>• iPod touch (6th generation) and newer</li>
              </ul>
            </div>

            <Separator />

            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Chrome className="h-5 w-5 text-primary" />
                Android Devices
              </h4>
              <p className="text-sm text-muted-foreground mb-2">
                Compatible with Android devices running Android 5.0 (Lollipop) or later
              </p>
              <ul className="space-y-1 text-sm text-muted-foreground ml-4">
                <li>• Chrome browser version 40+</li>
                <li>• Samsung Internet browser</li>
                <li>• Firefox for Android</li>
                <li>• Edge for Android</li>
              </ul>
            </div>

            <Separator />

            <div>
              <h4 className="font-semibold mb-2 flex items-center gap-2">
                <Smartphone className="h-5 w-5 text-primary" />
                Legacy Device Support
              </h4>
              <p className="text-sm text-muted-foreground">
                Tally is optimized for older devices with simplified animations, reduced memory usage, and graceful feature degradation. Even if your device doesn't support full PWA installation, you can still use Tally through your mobile browser with most features available.
              </p>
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
            <h4 className="font-semibold mb-2">Do I need to download from an app store?</h4>
            <p className="text-sm text-muted-foreground">
              No! Tally uses Progressive Web App (PWA) technology, so you can install it directly from your browser without visiting an app store.
            </p>
          </div>
          <Separator />
          <div>
            <h4 className="font-semibold mb-2">Will it work on my older phone?</h4>
            <p className="text-sm text-muted-foreground">
              Yes! Tally is optimized for legacy devices with simplified animations and reduced resource usage. Even older phones can run Tally smoothly.
            </p>
          </div>
          <Separator />
          <div>
            <h4 className="font-semibold mb-2">How much storage does it use?</h4>
            <p className="text-sm text-muted-foreground">
              The app uses minimal storage (typically under 10 MB) and caches only essential data for offline use.
            </p>
          </div>
          <Separator />
          <div>
            <h4 className="font-semibold mb-2">Can I uninstall it easily?</h4>
            <p className="text-sm text-muted-foreground">
              Yes! You can uninstall Tally just like any other app by long-pressing the icon and selecting "Remove" or "Uninstall".
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
