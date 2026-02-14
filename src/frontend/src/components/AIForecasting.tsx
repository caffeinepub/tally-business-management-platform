import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { LineChart, Line, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { Brain, TrendingUp, AlertCircle, Lightbulb, RefreshCw } from 'lucide-react';
import { toast } from 'sonner';

export default function AIForecasting() {
  const [forecastPeriod, setForecastPeriod] = useState<'week' | 'month' | 'quarter'>('month');
  const [isGenerating, setIsGenerating] = useState(false);

  // Sample historical and forecast data
  const salesForecastData = [
    { period: 'Week 1', actual: 4000, forecast: null, confidence: null },
    { period: 'Week 2', actual: 3000, forecast: null, confidence: null },
    { period: 'Week 3', actual: 2000, forecast: null, confidence: null },
    { period: 'Week 4', actual: 2780, forecast: null, confidence: null },
    { period: 'Week 5', actual: null, forecast: 3200, confidence: 85 },
    { period: 'Week 6', actual: null, forecast: 3500, confidence: 82 },
    { period: 'Week 7', actual: null, forecast: 3800, confidence: 78 },
    { period: 'Week 8', actual: null, forecast: 4100, confidence: 75 },
  ];

  const inventoryForecastData = [
    { item: 'Electronics', current: 400, predicted: 320, trend: 'down' },
    { item: 'Clothing', current: 300, predicted: 380, trend: 'up' },
    { item: 'Food', current: 300, predicted: 280, trend: 'down' },
    { item: 'Books', current: 200, predicted: 250, trend: 'up' },
    { item: 'Other', current: 150, predicted: 140, trend: 'down' },
  ];

  const customerTrendData = [
    { month: 'Jan', newCustomers: 45, predicted: null },
    { month: 'Feb', newCustomers: 52, predicted: null },
    { month: 'Mar', newCustomers: 48, predicted: null },
    { month: 'Apr', newCustomers: 61, predicted: null },
    { month: 'May', newCustomers: null, predicted: 68 },
    { month: 'Jun', newCustomers: null, predicted: 75 },
  ];

  const insights = [
    {
      type: 'opportunity',
      title: 'Peak Sales Period Approaching',
      description: 'AI predicts a 25% increase in sales over the next 2 weeks based on historical patterns.',
      action: 'Increase inventory levels for top-selling items',
    },
    {
      type: 'warning',
      title: 'Low Stock Alert',
      description: 'Electronics inventory predicted to run low in 10 days based on current sales velocity.',
      action: 'Place reorder for electronics category',
    },
    {
      type: 'insight',
      title: 'Customer Acquisition Trend',
      description: 'New customer acquisition rate is trending upward by 15% month-over-month.',
      action: 'Consider expanding marketing budget',
    },
  ];

  const handleGenerateForecast = () => {
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      toast.success('Forecast generated successfully');
    }, 2000);
  };

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="h-6 w-6" />
            AI-Powered Business Forecasting
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="sales" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="sales">Sales</TabsTrigger>
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
              <TabsTrigger value="customers">Customers</TabsTrigger>
              <TabsTrigger value="insights">Insights</TabsTrigger>
            </TabsList>

            <TabsContent value="sales" className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="space-y-2">
                  <Label>Forecast Period</Label>
                  <Select value={forecastPeriod} onValueChange={(value: any) => setForecastPeriod(value)}>
                    <SelectTrigger className="w-[200px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="week">Next Week</SelectItem>
                      <SelectItem value="month">Next Month</SelectItem>
                      <SelectItem value="quarter">Next Quarter</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button onClick={handleGenerateForecast} disabled={isGenerating}>
                  <RefreshCw className={`h-4 w-4 mr-2 ${isGenerating ? 'animate-spin' : ''}`} />
                  {isGenerating ? 'Generating...' : 'Generate Forecast'}
                </Button>
              </div>

              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg">Sales Forecast</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={salesForecastData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="period" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Area
                        type="monotone"
                        dataKey="actual"
                        stroke="#0088FE"
                        fill="#0088FE"
                        fillOpacity={0.6}
                        name="Actual Sales"
                      />
                      <Area
                        type="monotone"
                        dataKey="forecast"
                        stroke="#00C49F"
                        fill="#00C49F"
                        fillOpacity={0.4}
                        strokeDasharray="5 5"
                        name="Predicted Sales"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Predicted Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">$14,600</p>
                    <p className="text-xs text-muted-foreground">Next 4 weeks</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Growth Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold text-green-600">+18.5%</p>
                    <p className="text-xs text-muted-foreground">Predicted increase</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Confidence Level</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">82%</p>
                    <p className="text-xs text-muted-foreground">Forecast accuracy</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="inventory" className="space-y-4">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg">Inventory Demand Forecast</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {inventoryForecastData.map((item) => (
                      <div key={item.item} className="flex items-center justify-between p-4 border rounded-lg">
                        <div className="flex-1">
                          <p className="font-medium">{item.item}</p>
                          <div className="flex items-center gap-4 mt-2">
                            <div>
                              <p className="text-xs text-muted-foreground">Current Stock</p>
                              <p className="text-sm font-bold">{item.current} units</p>
                            </div>
                            <div>
                              <p className="text-xs text-muted-foreground">Predicted Need</p>
                              <p className="text-sm font-bold">{item.predicted} units</p>
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <TrendingUp
                            className={`h-5 w-5 ${
                              item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                            } ${item.trend === 'down' ? 'rotate-180' : ''}`}
                          />
                          <span
                            className={`text-sm font-medium ${
                              item.trend === 'up' ? 'text-green-600' : 'text-red-600'
                            }`}
                          >
                            {Math.abs(item.predicted - item.current)} units
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="customers" className="space-y-4">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-lg">Customer Acquisition Forecast</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={400}>
                    <LineChart data={customerTrendData}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="month" />
                      <YAxis />
                      <Tooltip />
                      <Legend />
                      <Line
                        type="monotone"
                        dataKey="newCustomers"
                        stroke="#0088FE"
                        strokeWidth={2}
                        name="Actual"
                      />
                      <Line
                        type="monotone"
                        dataKey="predicted"
                        stroke="#00C49F"
                        strokeWidth={2}
                        strokeDasharray="5 5"
                        name="Predicted"
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <div className="grid gap-4 md:grid-cols-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Predicted New Customers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">143</p>
                    <p className="text-xs text-muted-foreground">Next 2 months</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Retention Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">87%</p>
                    <p className="text-xs text-muted-foreground">Predicted retention</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="insights" className="space-y-4">
              <div className="space-y-4">
                {insights.map((insight, index) => (
                  <Card key={index} className="border-2">
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <div
                          className={`h-10 w-10 rounded-full flex items-center justify-center ${
                            insight.type === 'opportunity'
                              ? 'bg-green-100 text-green-600'
                              : insight.type === 'warning'
                                ? 'bg-yellow-100 text-yellow-600'
                                : 'bg-blue-100 text-blue-600'
                          }`}
                        >
                          {insight.type === 'opportunity' ? (
                            <TrendingUp className="h-5 w-5" />
                          ) : insight.type === 'warning' ? (
                            <AlertCircle className="h-5 w-5" />
                          ) : (
                            <Lightbulb className="h-5 w-5" />
                          )}
                        </div>
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1">{insight.title}</h3>
                          <p className="text-sm text-muted-foreground mb-3">{insight.description}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium">Recommended Action:</span>
                            <span className="text-xs text-muted-foreground">{insight.action}</span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
