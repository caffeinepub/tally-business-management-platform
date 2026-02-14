import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Thermometer, TrendingUp, TrendingDown, AlertTriangle, CheckCircle, Plus, Camera } from 'lucide-react';
import { toast } from 'sonner';

interface TemperatureReading {
  id: string;
  location: string;
  temperature: number;
  unit: string;
  timestamp: Date;
  status: 'normal' | 'warning' | 'critical';
  notes?: string;
}

export default function TemperatureMonitoring() {
  const [readings, setReadings] = useState<TemperatureReading[]>([
    {
      id: '1',
      location: 'Walk-in Cooler',
      temperature: 38,
      unit: '°F',
      timestamp: new Date(),
      status: 'normal',
      notes: 'Regular check'
    },
    {
      id: '2',
      location: 'Freezer Unit 1',
      temperature: 5,
      unit: '°F',
      timestamp: new Date(Date.now() - 3600000),
      status: 'normal'
    },
    {
      id: '3',
      location: 'Hot Holding Station',
      temperature: 145,
      unit: '°F',
      timestamp: new Date(Date.now() - 7200000),
      status: 'warning',
      notes: 'Slightly below optimal'
    }
  ]);

  const [newReading, setNewReading] = useState({
    location: '',
    temperature: '',
    unit: '°F',
    notes: ''
  });

  const [alertThresholds, setAlertThresholds] = useState({
    coolerMin: 32,
    coolerMax: 40,
    freezerMin: -10,
    freezerMax: 10,
    hotHoldingMin: 135,
    hotHoldingMax: 165
  });

  const getTemperatureStatus = (temp: number, location: string): 'normal' | 'warning' | 'critical' => {
    if (location.toLowerCase().includes('cooler')) {
      if (temp < alertThresholds.coolerMin || temp > alertThresholds.coolerMax) return 'critical';
      if (temp < alertThresholds.coolerMin + 2 || temp > alertThresholds.coolerMax - 2) return 'warning';
    } else if (location.toLowerCase().includes('freezer')) {
      if (temp < alertThresholds.freezerMin || temp > alertThresholds.freezerMax) return 'critical';
      if (temp < alertThresholds.freezerMin + 2 || temp > alertThresholds.freezerMax - 2) return 'warning';
    } else if (location.toLowerCase().includes('hot')) {
      if (temp < alertThresholds.hotHoldingMin) return 'critical';
      if (temp < alertThresholds.hotHoldingMin + 5) return 'warning';
    }
    return 'normal';
  };

  const handleAddReading = () => {
    if (!newReading.location || !newReading.temperature) {
      toast.error('Please fill in location and temperature');
      return;
    }

    const temp = parseFloat(newReading.temperature);
    const status = getTemperatureStatus(temp, newReading.location);

    const reading: TemperatureReading = {
      id: Date.now().toString(),
      location: newReading.location,
      temperature: temp,
      unit: newReading.unit,
      timestamp: new Date(),
      status,
      notes: newReading.notes
    };

    setReadings(prev => [reading, ...prev]);
    setNewReading({ location: '', temperature: '', unit: '°F', notes: '' });

    if (status === 'critical') {
      toast.error(`Critical temperature alert for ${reading.location}!`);
    } else if (status === 'warning') {
      toast.warning(`Temperature warning for ${reading.location}`);
    } else {
      toast.success('Temperature reading recorded');
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-green-500 bg-green-500/10 border-green-500/20';
      case 'warning': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'critical': return 'text-red-500 bg-red-500/10 border-red-500/20';
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'normal': return <CheckCircle className="h-4 w-4" />;
      case 'warning': return <AlertTriangle className="h-4 w-4" />;
      case 'critical': return <AlertTriangle className="h-4 w-4" />;
      default: return <Thermometer className="h-4 w-4" />;
    }
  };

  const criticalReadings = readings.filter(r => r.status === 'critical');
  const warningReadings = readings.filter(r => r.status === 'warning');

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-tech">
          <img 
            src="/assets/generated/temperature-monitoring-icon-transparent.dim_64x64.png"
            alt="Temperature Monitoring"
            className="h-7 w-7"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold">Temperature Monitoring</h2>
          <p className="text-muted-foreground">Track and manage temperature data for food safety compliance</p>
        </div>
      </div>

      {/* Alerts */}
      {criticalReadings.length > 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>{criticalReadings.length} Critical Alert{criticalReadings.length > 1 ? 's' : ''}</strong>
            {' - '}Immediate action required for: {criticalReadings.map(r => r.location).join(', ')}
          </AlertDescription>
        </Alert>
      )}

      {warningReadings.length > 0 && (
        <Alert className="border-yellow-500/50 bg-yellow-500/5">
          <AlertTriangle className="h-4 w-4 text-yellow-500" />
          <AlertDescription>
            <strong className="text-yellow-600">{warningReadings.length} Warning{warningReadings.length > 1 ? 's' : ''}</strong>
            {' - '}Monitor closely: {warningReadings.map(r => r.location).join(', ')}
          </AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue="current" className="space-y-6">
        <TabsList>
          <TabsTrigger value="current">Current Readings</TabsTrigger>
          <TabsTrigger value="add">Add Reading</TabsTrigger>
          <TabsTrigger value="settings">Alert Settings</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        {/* Current Readings */}
        <TabsContent value="current" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Temperature Readings</CardTitle>
              <CardDescription>Real-time temperature monitoring across all locations</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-3">
                  {readings.map((reading) => (
                    <Card key={reading.id} className={`border-2 ${getStatusColor(reading.status)}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-semibold">{reading.location}</h4>
                              <Badge variant="outline" className={getStatusColor(reading.status)}>
                                {getStatusIcon(reading.status)}
                                <span className="ml-1 capitalize">{reading.status}</span>
                              </Badge>
                            </div>
                            <div className="text-3xl font-bold mb-1">
                              {reading.temperature}{reading.unit}
                            </div>
                            <div className="text-sm text-muted-foreground">
                              {reading.timestamp.toLocaleString()}
                            </div>
                            {reading.notes && (
                              <div className="text-sm mt-2 text-muted-foreground">
                                Note: {reading.notes}
                              </div>
                            )}
                          </div>
                          <Thermometer className={`h-8 w-8 ${
                            reading.status === 'critical' ? 'text-red-500' :
                            reading.status === 'warning' ? 'text-yellow-500' :
                            'text-green-500'
                          }`} />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Add Reading */}
        <TabsContent value="add" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Record Temperature Reading</CardTitle>
              <CardDescription>Manually enter or capture temperature data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="location">Location</Label>
                <Input
                  id="location"
                  placeholder="e.g., Walk-in Cooler, Freezer Unit 1"
                  value={newReading.location}
                  onChange={(e) => setNewReading(prev => ({ ...prev, location: e.target.value }))}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="temperature">Temperature</Label>
                  <Input
                    id="temperature"
                    type="number"
                    placeholder="Enter temperature"
                    value={newReading.temperature}
                    onChange={(e) => setNewReading(prev => ({ ...prev, temperature: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="unit">Unit</Label>
                  <select
                    id="unit"
                    className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm"
                    value={newReading.unit}
                    onChange={(e) => setNewReading(prev => ({ ...prev, unit: e.target.value }))}
                  >
                    <option value="°F">°F (Fahrenheit)</option>
                    <option value="°C">°C (Celsius)</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="notes">Notes (Optional)</Label>
                <Input
                  id="notes"
                  placeholder="Add any relevant notes"
                  value={newReading.notes}
                  onChange={(e) => setNewReading(prev => ({ ...prev, notes: e.target.value }))}
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={handleAddReading} className="flex-1">
                  <Plus className="h-4 w-4 mr-2" />
                  Add Reading
                </Button>
                <Button variant="outline">
                  <Camera className="h-4 w-4 mr-2" />
                  Capture from Camera
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Alert Settings */}
        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Alert Thresholds</CardTitle>
              <CardDescription>Configure temperature alert ranges for different zones</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <h4 className="font-semibold">Cooler (Refrigeration)</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Minimum (°F)</Label>
                    <Input
                      type="number"
                      value={alertThresholds.coolerMin}
                      onChange={(e) => setAlertThresholds(prev => ({ ...prev, coolerMin: parseFloat(e.target.value) }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Maximum (°F)</Label>
                    <Input
                      type="number"
                      value={alertThresholds.coolerMax}
                      onChange={(e) => setAlertThresholds(prev => ({ ...prev, coolerMax: parseFloat(e.target.value) }))}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">Freezer</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Minimum (°F)</Label>
                    <Input
                      type="number"
                      value={alertThresholds.freezerMin}
                      onChange={(e) => setAlertThresholds(prev => ({ ...prev, freezerMin: parseFloat(e.target.value) }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Maximum (°F)</Label>
                    <Input
                      type="number"
                      value={alertThresholds.freezerMax}
                      onChange={(e) => setAlertThresholds(prev => ({ ...prev, freezerMax: parseFloat(e.target.value) }))}
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold">Hot Holding</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Minimum (°F)</Label>
                    <Input
                      type="number"
                      value={alertThresholds.hotHoldingMin}
                      onChange={(e) => setAlertThresholds(prev => ({ ...prev, hotHoldingMin: parseFloat(e.target.value) }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Maximum (°F)</Label>
                    <Input
                      type="number"
                      value={alertThresholds.hotHoldingMax}
                      onChange={(e) => setAlertThresholds(prev => ({ ...prev, hotHoldingMax: parseFloat(e.target.value) }))}
                    />
                  </div>
                </div>
              </div>

              <Button onClick={() => toast.success('Alert settings saved')}>
                Save Settings
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Analytics */}
        <TabsContent value="analytics" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Total Readings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">{readings.length}</div>
                <p className="text-xs text-muted-foreground mt-1">All time</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Critical Alerts</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-red-500">{criticalReadings.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Requires immediate action</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardTitle className="text-sm font-medium">Warnings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-yellow-500">{warningReadings.length}</div>
                <p className="text-xs text-muted-foreground mt-1">Monitor closely</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Temperature Trends</CardTitle>
              <CardDescription>Historical temperature data and patterns</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-64 flex items-center justify-center text-muted-foreground">
                <div className="text-center">
                  <TrendingUp className="h-12 w-12 mx-auto mb-2 opacity-50" />
                  <p>Temperature trend charts will appear here</p>
                  <p className="text-sm">Collect more data to see patterns</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
