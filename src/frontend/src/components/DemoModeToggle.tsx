import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Badge } from '@/components/ui/badge';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Zap, Database, Info, RefreshCw } from 'lucide-react';

export default function DemoModeToggle() {
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleToggleDemo = async () => {
    setIsLoading(true);
    
    // Simulate demo mode toggle
    setTimeout(() => {
      setIsDemoMode(!isDemoMode);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <Card className="fixed bottom-4 left-4 w-80 z-40 shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-lg">
            <Zap className="h-5 w-5 text-primary" />
            Demo Mode
          </CardTitle>
          <Badge variant={isDemoMode ? "default" : "outline"}>
            {isDemoMode ? "Active" : "Inactive"}
          </Badge>
        </div>
        <CardDescription>
          Toggle demo mode with sample data for testing
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Use sample data</span>
          </div>
          <Switch
            checked={isDemoMode}
            onCheckedChange={handleToggleDemo}
            disabled={isLoading}
          />
        </div>

        {isDemoMode && (
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              Demo mode is active. You're working with sample data that won't affect your real inventory.
            </AlertDescription>
          </Alert>
        )}

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleToggleDemo}
            disabled={isLoading}
            className="flex-1"
          >
            {isLoading ? (
              <RefreshCw className="h-3 w-3 mr-1 animate-spin" />
            ) : (
              <Zap className="h-3 w-3 mr-1" />
            )}
            {isLoading ? 'Switching...' : isDemoMode ? 'Exit Demo' : 'Enter Demo'}
          </Button>
        </div>

        {isDemoMode && (
          <div className="text-xs text-muted-foreground">
            <p>Demo includes:</p>
            <ul className="list-disc list-inside mt-1 space-y-1">
              <li>Sample inventory items</li>
              <li>Mock sales data</li>
              <li>Test events and reviews</li>
              <li>Simulated team messages</li>
            </ul>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
