import { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Home, MoreHorizontal } from 'lucide-react';
import HomeScreen from './HomeScreen';
import InviteLinksManager from './InviteLinksManager';
import MoreTab from './MoreTab';
import HomepageCreator from './HomepageCreator';
import FeatureCustomization from './FeatureCustomization';
import DesktopDownload from './DesktopDownload';
import MobileAppDownload from './MobileAppDownload';
import TalkBackSettings from './TalkBackSettings';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Info } from 'lucide-react';

export default function Dashboard() {
  const [activeTab, setActiveTab] = useState('home');
  const [showHomepageCreator, setShowHomepageCreator] = useState(false);

  const handleNavigate = (tabId: string) => {
    // Handle special cases that open modals
    if (tabId === 'homepage-creator') {
      setShowHomepageCreator(true);
      return;
    }
    
    setActiveTab(tabId);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomeScreen onNavigate={handleNavigate} />;
      case 'invite-links':
        return <InviteLinksManager />;
      case 'more':
        return <MoreTab onNavigate={handleNavigate} />;
      case 'feature-customization':
        return <FeatureCustomization />;
      case 'desktop-download':
        return <DesktopDownload />;
      case 'mobile-app':
        return <MobileAppDownload />;
      case 'talkback-settings':
        return <TalkBackSettings />;
      default:
        // For features not yet loaded, show a placeholder
        return (
          <Card>
            <CardHeader>
              <CardTitle>Feature: {activeTab}</CardTitle>
              <CardDescription>
                This feature is available in the full version
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Alert>
                <Info className="h-4 w-4" />
                <AlertDescription>
                  This feature is part of the comprehensive Tally business management platform.
                  Navigate back to Home or explore other available features from the More tab.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        );
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-16 z-40">
          <div className="container px-4">
            <TabsList className="w-full justify-start h-12 bg-transparent border-b-0 rounded-none p-0 gap-1 overflow-x-auto">
              <TabsTrigger 
                value="home" 
                className="rounded-t-lg rounded-b-none border-b-2 border-transparent data-[state=active]:border-primary px-6 h-11 whitespace-nowrap"
              >
                <Home className="h-4 w-4 mr-2" />
                Home
              </TabsTrigger>
              <TabsTrigger 
                value="more" 
                className="rounded-t-lg rounded-b-none border-b-2 border-transparent data-[state=active]:border-primary px-6 h-11 whitespace-nowrap"
              >
                <MoreHorizontal className="h-4 w-4 mr-2" />
                More
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        <div className="container px-4 py-8">
          <TabsContent value={activeTab} className="mt-0">
            {renderContent()}
          </TabsContent>
        </div>
      </Tabs>

      {/* Homepage Creator Modal */}
      <HomepageCreator 
        open={showHomepageCreator} 
        onOpenChange={setShowHomepageCreator} 
      />
    </div>
  );
}
