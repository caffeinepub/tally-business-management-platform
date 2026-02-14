import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Users, 
  TrendingUp, 
  Mail, 
  Phone, 
  Target,
  DollarSign,
  Calendar,
  BarChart3,
  RefreshCw,
  UserPlus,
  MessageSquare
} from 'lucide-react';

export default function SalesforceAdvancedCRM() {
  const [refreshing, setRefreshing] = useState(false);

  const leads = [
    { id: 1, name: 'Acme Corp', status: 'Qualified', value: 50000, probability: 75 },
    { id: 2, name: 'TechStart Inc', status: 'Proposal', value: 35000, probability: 60 },
    { id: 3, name: 'Global Solutions', status: 'Negotiation', value: 80000, probability: 85 },
  ];

  const customers = [
    { id: 1, name: 'Enterprise Co', ltv: 250000, satisfaction: 4.8, lastContact: '2 days ago' },
    { id: 2, name: 'Retail Group', ltv: 180000, satisfaction: 4.5, lastContact: '1 week ago' },
    { id: 3, name: 'Services Ltd', ltv: 320000, satisfaction: 4.9, lastContact: '3 days ago' },
  ];

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1500);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            <div className="h-10 w-10 rounded-lg gradient-primary flex items-center justify-center shadow-tech">
              <Users className="h-6 w-6 text-white" />
            </div>
            Advanced CRM & Sales
          </h1>
          <p className="text-muted-foreground mt-1">
            Salesforce-inspired customer relationship management and sales automation
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefresh}
          disabled={refreshing}
        >
          <RefreshCw className={`h-4 w-4 mr-2 ${refreshing ? 'animate-spin' : ''}`} />
          Refresh
        </Button>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                <Target className="h-6 w-6 text-primary" />
              </div>
              <Badge variant="secondary">{leads.length}</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Active Leads</p>
            <p className="text-2xl font-bold">{leads.length}</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-success" />
              </div>
              <Badge variant="default">Pipeline</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Pipeline Value</p>
            <p className="text-2xl font-bold">${leads.reduce((sum, l) => sum + l.value, 0).toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <Badge variant="outline">{customers.length}</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Total Customers</p>
            <p className="text-2xl font-bold">{customers.length}</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-warning/10 flex items-center justify-center">
                <TrendingUp className="h-6 w-6 text-warning" />
              </div>
              <Badge variant="secondary">4.7/5.0</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Avg Satisfaction</p>
            <p className="text-2xl font-bold">4.7</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="pipeline" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="pipeline">Sales Pipeline</TabsTrigger>
          <TabsTrigger value="customers">Customer 360°</TabsTrigger>
          <TabsTrigger value="marketing">Marketing</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="pipeline" className="space-y-6">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Sales Pipeline Management</CardTitle>
              <CardDescription>Track deals through your sales process</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {leads.map((lead) => (
                  <div key={lead.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold">{lead.name}</h4>
                        <p className="text-sm text-muted-foreground">Deal Value: ${lead.value.toLocaleString()}</p>
                      </div>
                      <Badge variant={lead.status === 'Negotiation' ? 'default' : 'secondary'}>
                        {lead.status}
                      </Badge>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Win Probability</span>
                        <span className="font-medium">{lead.probability}%</span>
                      </div>
                      <Progress value={lead.probability} className="h-2" />
                      <div className="flex justify-between text-sm text-muted-foreground">
                        <span>Expected Close</span>
                        <span>30 days</span>
                      </div>
                    </div>
                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">
                        <Phone className="h-4 w-4 mr-2" />
                        Call
                      </Button>
                      <Button variant="outline" size="sm">
                        <Mail className="h-4 w-4 mr-2" />
                        Email
                      </Button>
                      <Button variant="outline" size="sm">
                        <Calendar className="h-4 w-4 mr-2" />
                        Schedule
                      </Button>
                    </div>
                  </div>
                ))}
                <Button className="w-full">
                  <UserPlus className="h-4 w-4 mr-2" />
                  Add New Lead
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="customers" className="space-y-6">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Customer 360° View</CardTitle>
              <CardDescription>Complete customer profiles and interaction history</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {customers.map((customer) => (
                  <div key={customer.id} className="p-4 border rounded-lg">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-semibold">{customer.name}</h4>
                        <p className="text-sm text-muted-foreground">Last Contact: {customer.lastContact}</p>
                      </div>
                      <Badge variant="default">Active</Badge>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-3">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Lifetime Value</p>
                        <p className="text-lg font-bold">${customer.ltv.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Satisfaction Score</p>
                        <p className="text-lg font-bold">{customer.satisfaction}/5.0</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button variant="outline" size="sm">
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Message
                      </Button>
                      <Button variant="outline" size="sm">
                        <Calendar className="h-4 w-4 mr-2" />
                        Meeting
                      </Button>
                      <Button variant="outline" size="sm">
                        View History
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="marketing" className="space-y-6">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Marketing Automation</CardTitle>
              <CardDescription>Email campaigns and lead nurturing workflows</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Welcome Email Campaign</p>
                    <p className="text-sm text-muted-foreground">Automated onboarding sequence</p>
                  </div>
                  <Badge variant="default">Active</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Product Launch Campaign</p>
                    <p className="text-sm text-muted-foreground">New feature announcement</p>
                  </div>
                  <Badge variant="secondary">Scheduled</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Re-engagement Campaign</p>
                    <p className="text-sm text-muted-foreground">Win back inactive customers</p>
                  </div>
                  <Badge variant="outline">Draft</Badge>
                </div>
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold mb-3">Campaign Performance</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Open Rate</span>
                      <span className="font-medium text-success">42%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Click-Through Rate</span>
                      <span className="font-medium text-success">18%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Conversion Rate</span>
                      <span className="font-medium text-success">8%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Sales Analytics & Forecasting</CardTitle>
              <CardDescription>Data-driven insights and revenue predictions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-3">Revenue Forecast</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>This Quarter (Projected)</span>
                      <span className="font-medium">$425,000</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Next Quarter (Forecast)</span>
                      <span className="font-medium">$580,000</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold pt-2 border-t">
                      <span>Growth Rate</span>
                      <span className="text-success">+36%</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-3">Sales Team Performance</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Average Deal Size</span>
                      <span className="font-medium">$55,000</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Win Rate</span>
                      <span className="font-medium text-success">73%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Sales Cycle (Avg)</span>
                      <span className="font-medium">45 days</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-3">Customer Acquisition</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Cost per Acquisition</span>
                      <span className="font-medium">$2,500</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Customer Lifetime Value</span>
                      <span className="font-medium">$250,000</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold pt-2 border-t">
                      <span>LTV:CAC Ratio</span>
                      <span className="text-success">100:1</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
