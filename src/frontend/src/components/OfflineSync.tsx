import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  CloudOff, 
  Cloud, 
  RefreshCw, 
  CheckCircle2, 
  AlertCircle,
  Database,
  Upload,
  Download,
  Wifi,
  WifiOff
} from 'lucide-react';
import { toast } from 'sonner';

interface PendingChange {
  id: string;
  type: 'create' | 'update' | 'delete';
  entity: string;
  data: any;
  timestamp: number;
}

export default function OfflineSync() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [pendingChanges, setPendingChanges] = useState<PendingChange[]>([]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(0);
  const [lastSyncTime, setLastSyncTime] = useState<Date | null>(null);
  const [offlineData, setOfflineData] = useState({
    items: 0,
    transactions: 0,
    events: 0,
    employees: 0
  });

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      toast.success('Connection restored');
      autoSync();
    };

    const handleOffline = () => {
      setIsOnline(false);
      toast.warning('Working offline - changes will sync when connection is restored');
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    // Load pending changes from localStorage
    loadPendingChanges();
    loadOfflineData();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const loadPendingChanges = () => {
    try {
      const stored = localStorage.getItem('pendingChanges');
      if (stored) {
        setPendingChanges(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Failed to load pending changes:', error);
    }
  };

  const loadOfflineData = () => {
    try {
      const items = localStorage.getItem('offline_items');
      const transactions = localStorage.getItem('offline_transactions');
      const events = localStorage.getItem('offline_events');
      const employees = localStorage.getItem('offline_employees');

      setOfflineData({
        items: items ? JSON.parse(items).length : 0,
        transactions: transactions ? JSON.parse(transactions).length : 0,
        events: events ? JSON.parse(events).length : 0,
        employees: employees ? JSON.parse(employees).length : 0
      });
    } catch (error) {
      console.error('Failed to load offline data:', error);
    }
  };

  const savePendingChange = (change: Omit<PendingChange, 'id' | 'timestamp'>) => {
    const newChange: PendingChange = {
      ...change,
      id: `${Date.now()}-${Math.random()}`,
      timestamp: Date.now()
    };

    const updated = [...pendingChanges, newChange];
    setPendingChanges(updated);
    localStorage.setItem('pendingChanges', JSON.stringify(updated));
    toast.info('Change queued for sync');
  };

  const autoSync = async () => {
    if (pendingChanges.length > 0 && isOnline) {
      await syncChanges();
    }
  };

  const syncChanges = async () => {
    if (!isOnline) {
      toast.error('Cannot sync while offline');
      return;
    }

    setIsSyncing(true);
    setSyncProgress(0);

    try {
      const total = pendingChanges.length;
      
      for (let i = 0; i < pendingChanges.length; i++) {
        const change = pendingChanges[i];
        
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 500));
        
        // Update progress
        setSyncProgress(((i + 1) / total) * 100);
      }

      // Clear pending changes
      setPendingChanges([]);
      localStorage.removeItem('pendingChanges');
      setLastSyncTime(new Date());
      
      toast.success(`Successfully synced ${total} change${total !== 1 ? 's' : ''}`);
    } catch (error) {
      toast.error('Sync failed - will retry later');
      console.error('Sync error:', error);
    } finally {
      setIsSyncing(false);
      setSyncProgress(0);
    }
  };

  const clearOfflineData = () => {
    if (confirm('Are you sure you want to clear all offline data? This cannot be undone.')) {
      localStorage.removeItem('offline_items');
      localStorage.removeItem('offline_transactions');
      localStorage.removeItem('offline_events');
      localStorage.removeItem('offline_employees');
      loadOfflineData();
      toast.success('Offline data cleared');
    }
  };

  const downloadOfflineData = () => {
    try {
      const data = {
        items: localStorage.getItem('offline_items'),
        transactions: localStorage.getItem('offline_transactions'),
        events: localStorage.getItem('offline_events'),
        employees: localStorage.getItem('offline_employees'),
        pendingChanges: localStorage.getItem('pendingChanges')
      };

      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `offline-data-${Date.now()}.json`;
      a.click();
      URL.revokeObjectURL(url);
      
      toast.success('Offline data downloaded');
    } catch (error) {
      toast.error('Failed to download data');
      console.error(error);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-tech">
          {isOnline ? <Cloud className="h-7 w-7 text-white" /> : <CloudOff className="h-7 w-7 text-white" />}
        </div>
        <div>
          <h2 className="text-3xl font-bold">Offline Sync</h2>
          <p className="text-muted-foreground">Work without connectivity and sync changes later</p>
        </div>
      </div>

      {/* Connection Status */}
      <Card className={isOnline ? 'border-success/50 bg-success/5' : 'border-warning/50 bg-warning/5'}>
        <CardContent className="py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {isOnline ? (
                <>
                  <Wifi className="h-6 w-6 text-success" />
                  <div>
                    <p className="font-semibold text-success">Online</p>
                    <p className="text-sm text-muted-foreground">Connected to server</p>
                  </div>
                </>
              ) : (
                <>
                  <WifiOff className="h-6 w-6 text-warning" />
                  <div>
                    <p className="font-semibold text-warning">Offline</p>
                    <p className="text-sm text-muted-foreground">Working in offline mode</p>
                  </div>
                </>
              )}
            </div>
            {lastSyncTime && (
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Last sync</p>
                <p className="font-semibold">{lastSyncTime.toLocaleTimeString()}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Sync Status */}
      {isSyncing && (
        <Card>
          <CardContent className="py-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <RefreshCw className="h-5 w-5 animate-spin text-primary" />
                  <span className="font-semibold">Syncing changes...</span>
                </div>
                <span className="text-sm text-muted-foreground">{Math.round(syncProgress)}%</span>
              </div>
              <Progress value={syncProgress} />
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pending Changes */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Pending Changes</CardTitle>
              <CardDescription>Changes waiting to be synced to server</CardDescription>
            </div>
            <Badge variant={pendingChanges.length > 0 ? 'default' : 'secondary'}>
              {pendingChanges.length} pending
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          {pendingChanges.length === 0 ? (
            <div className="text-center py-8">
              <CheckCircle2 className="h-12 w-12 mx-auto text-success mb-3" />
              <p className="text-muted-foreground">All changes synced</p>
            </div>
          ) : (
            <>
              <ScrollArea className="h-[300px] mb-4">
                <div className="space-y-2">
                  {pendingChanges.map((change) => (
                    <div
                      key={change.id}
                      className="flex items-center justify-between p-3 rounded-lg border bg-card"
                    >
                      <div className="flex items-center gap-3">
                        <Badge variant="outline">{change.type}</Badge>
                        <div>
                          <p className="font-medium">{change.entity}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(change.timestamp).toLocaleString()}
                          </p>
                        </div>
                      </div>
                      <AlertCircle className="h-5 w-5 text-warning" />
                    </div>
                  ))}
                </div>
              </ScrollArea>
              <Button 
                className="w-full" 
                onClick={syncChanges}
                disabled={!isOnline || isSyncing}
              >
                <Upload className="h-4 w-4 mr-2" />
                Sync Now
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {/* Offline Data Storage */}
      <Card>
        <CardHeader>
          <CardTitle>Offline Data Storage</CardTitle>
          <CardDescription>Data cached locally for offline access</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="p-4 rounded-lg border bg-card text-center">
                <Database className="h-8 w-8 mx-auto mb-2 text-primary" />
                <p className="text-2xl font-bold">{offlineData.items}</p>
                <p className="text-sm text-muted-foreground">Items</p>
              </div>
              <div className="p-4 rounded-lg border bg-card text-center">
                <Database className="h-8 w-8 mx-auto mb-2 text-accent" />
                <p className="text-2xl font-bold">{offlineData.transactions}</p>
                <p className="text-sm text-muted-foreground">Transactions</p>
              </div>
              <div className="p-4 rounded-lg border bg-card text-center">
                <Database className="h-8 w-8 mx-auto mb-2 text-success" />
                <p className="text-2xl font-bold">{offlineData.events}</p>
                <p className="text-sm text-muted-foreground">Events</p>
              </div>
              <div className="p-4 rounded-lg border bg-card text-center">
                <Database className="h-8 w-8 mx-auto mb-2 text-warning" />
                <p className="text-2xl font-bold">{offlineData.employees}</p>
                <p className="text-sm text-muted-foreground">Employees</p>
              </div>
            </div>

            <div className="flex gap-3">
              <Button variant="outline" className="flex-1" onClick={downloadOfflineData}>
                <Download className="h-4 w-4 mr-2" />
                Export Data
              </Button>
              <Button variant="outline" className="flex-1" onClick={clearOfflineData}>
                Clear Cache
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Info Alert */}
      <Alert>
        <AlertCircle className="h-4 w-4" />
        <AlertDescription>
          <strong>How it works:</strong> When offline, all changes are stored locally and automatically synced when connection is restored. 
          You can continue working without interruption.
        </AlertDescription>
      </Alert>
    </div>
  );
}
