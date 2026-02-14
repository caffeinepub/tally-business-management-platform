import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { BarChart, Bar, LineChart, Line, PieChart, Pie, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import { BarChart3, LineChart as LineChartIcon, PieChart as PieChartIcon, TrendingUp, Download } from 'lucide-react';
import { toast } from 'sonner';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D'];

export default function AdvancedReporting() {
  const [chartType, setChartType] = useState<'bar' | 'line' | 'pie' | 'area'>('bar');
  const [dataSource, setDataSource] = useState<'sales' | 'inventory' | 'customers' | 'employees'>('sales');

  // Sample data - in production, this would come from backend
  const salesData = [
    { name: 'Jan', revenue: 4000, orders: 240, profit: 2400 },
    { name: 'Feb', revenue: 3000, orders: 198, profit: 2210 },
    { name: 'Mar', revenue: 2000, orders: 180, profit: 2290 },
    { name: 'Apr', revenue: 2780, orders: 208, profit: 2000 },
    { name: 'May', revenue: 1890, orders: 181, profit: 2181 },
    { name: 'Jun', revenue: 2390, orders: 250, profit: 2500 },
  ];

  const inventoryData = [
    { name: 'Electronics', value: 400 },
    { name: 'Clothing', value: 300 },
    { name: 'Food', value: 300 },
    { name: 'Books', value: 200 },
    { name: 'Other', value: 150 },
  ];

  const customerData = [
    { name: 'Week 1', newCustomers: 45, returning: 120 },
    { name: 'Week 2', newCustomers: 52, returning: 135 },
    { name: 'Week 3', newCustomers: 48, returning: 142 },
    { name: 'Week 4', newCustomers: 61, returning: 158 },
  ];

  const employeeData = [
    { name: 'John', sales: 4000, hours: 160 },
    { name: 'Sarah', sales: 3500, hours: 155 },
    { name: 'Mike', sales: 3200, hours: 150 },
    { name: 'Emma', sales: 2800, hours: 145 },
    { name: 'David', sales: 2500, hours: 140 },
  ];

  const getDataForSource = () => {
    switch (dataSource) {
      case 'sales':
        return salesData;
      case 'inventory':
        return inventoryData;
      case 'customers':
        return customerData;
      case 'employees':
        return employeeData;
      default:
        return salesData;
    }
  };

  const renderChart = () => {
    const data = getDataForSource();

    switch (chartType) {
      case 'bar':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              {dataSource === 'sales' && (
                <>
                  <Bar dataKey="revenue" fill="#0088FE" />
                  <Bar dataKey="orders" fill="#00C49F" />
                  <Bar dataKey="profit" fill="#FFBB28" />
                </>
              )}
              {dataSource === 'customers' && (
                <>
                  <Bar dataKey="newCustomers" fill="#0088FE" />
                  <Bar dataKey="returning" fill="#00C49F" />
                </>
              )}
              {dataSource === 'employees' && (
                <>
                  <Bar dataKey="sales" fill="#0088FE" />
                  <Bar dataKey="hours" fill="#00C49F" />
                </>
              )}
            </BarChart>
          </ResponsiveContainer>
        );

      case 'line':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              {dataSource === 'sales' && (
                <>
                  <Line type="monotone" dataKey="revenue" stroke="#0088FE" strokeWidth={2} />
                  <Line type="monotone" dataKey="orders" stroke="#00C49F" strokeWidth={2} />
                  <Line type="monotone" dataKey="profit" stroke="#FFBB28" strokeWidth={2} />
                </>
              )}
              {dataSource === 'customers' && (
                <>
                  <Line type="monotone" dataKey="newCustomers" stroke="#0088FE" strokeWidth={2} />
                  <Line type="monotone" dataKey="returning" stroke="#00C49F" strokeWidth={2} />
                </>
              )}
              {dataSource === 'employees' && (
                <>
                  <Line type="monotone" dataKey="sales" stroke="#0088FE" strokeWidth={2} />
                  <Line type="monotone" dataKey="hours" stroke="#00C49F" strokeWidth={2} />
                </>
              )}
            </LineChart>
          </ResponsiveContainer>
        );

      case 'pie':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <PieChart>
              <Pie
                data={dataSource === 'inventory' ? inventoryData : salesData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={(entry) => entry.name}
                outerRadius={120}
                fill="#8884d8"
                dataKey={dataSource === 'inventory' ? 'value' : 'revenue'}
              >
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        );

      case 'area':
        return (
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              {dataSource === 'sales' && (
                <>
                  <Area type="monotone" dataKey="revenue" stackId="1" stroke="#0088FE" fill="#0088FE" />
                  <Area type="monotone" dataKey="profit" stackId="1" stroke="#00C49F" fill="#00C49F" />
                </>
              )}
              {dataSource === 'customers' && (
                <>
                  <Area type="monotone" dataKey="newCustomers" stackId="1" stroke="#0088FE" fill="#0088FE" />
                  <Area type="monotone" dataKey="returning" stackId="1" stroke="#00C49F" fill="#00C49F" />
                </>
              )}
              {dataSource === 'employees' && (
                <>
                  <Area type="monotone" dataKey="sales" stackId="1" stroke="#0088FE" fill="#0088FE" />
                </>
              )}
            </AreaChart>
          </ResponsiveContainer>
        );

      default:
        return null;
    }
  };

  const handleExportReport = () => {
    toast.success('Report exported successfully');
  };

  return (
    <div className="container mx-auto p-4 max-w-7xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BarChart3 className="h-6 w-6" />
            Advanced Reporting & Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="visualizations" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="visualizations">Visualizations</TabsTrigger>
              <TabsTrigger value="dashboards">Custom Dashboards</TabsTrigger>
            </TabsList>

            <TabsContent value="visualizations" className="space-y-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label>Chart Type</Label>
                  <Select value={chartType} onValueChange={(value: any) => setChartType(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="bar">
                        <div className="flex items-center gap-2">
                          <BarChart3 className="h-4 w-4" />
                          Bar Chart
                        </div>
                      </SelectItem>
                      <SelectItem value="line">
                        <div className="flex items-center gap-2">
                          <LineChartIcon className="h-4 w-4" />
                          Line Chart
                        </div>
                      </SelectItem>
                      <SelectItem value="pie">
                        <div className="flex items-center gap-2">
                          <PieChartIcon className="h-4 w-4" />
                          Pie Chart
                        </div>
                      </SelectItem>
                      <SelectItem value="area">
                        <div className="flex items-center gap-2">
                          <TrendingUp className="h-4 w-4" />
                          Area Chart
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Data Source</Label>
                  <Select value={dataSource} onValueChange={(value: any) => setDataSource(value)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sales">Sales Data</SelectItem>
                      <SelectItem value="inventory">Inventory Data</SelectItem>
                      <SelectItem value="customers">Customer Data</SelectItem>
                      <SelectItem value="employees">Employee Data</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="border rounded-lg p-4 bg-card">
                {renderChart()}
              </div>

              <div className="flex gap-2">
                <Button onClick={handleExportReport} variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </div>
            </TabsContent>

            <TabsContent value="dashboards" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Total Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">$24,560</p>
                    <p className="text-sm text-muted-foreground">+12.5% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Total Orders</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">1,257</p>
                    <p className="text-sm text-muted-foreground">+8.2% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Active Customers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">892</p>
                    <p className="text-sm text-muted-foreground">+15.3% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Inventory Value</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">$45,230</p>
                    <p className="text-sm text-muted-foreground">-2.1% from last month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Employee Count</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">24</p>
                    <p className="text-sm text-muted-foreground">+2 new hires</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Avg Order Value</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-3xl font-bold">$195</p>
                    <p className="text-sm text-muted-foreground">+5.7% from last month</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
