import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  FolderKanban, 
  Users, 
  DollarSign, 
  Clock, 
  Target,
  Calendar,
  TrendingUp,
  AlertCircle,
  RefreshCw
} from 'lucide-react';

export default function AcumatiProjectManagement() {
  const [refreshing, setRefreshing] = useState(false);

  const projects = [
    { id: 1, name: 'Website Redesign', status: 'In Progress', progress: 65, budget: 50000, spent: 32500 },
    { id: 2, name: 'Mobile App Development', status: 'Planning', progress: 15, budget: 75000, spent: 11250 },
    { id: 3, name: 'Infrastructure Upgrade', status: 'In Progress', progress: 80, budget: 100000, spent: 80000 },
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
              <FolderKanban className="h-6 w-6 text-white" />
            </div>
            Project Management & Accounting
          </h1>
          <p className="text-muted-foreground mt-1">
            Acumatica-inspired cloud-based project tracking and job costing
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
                <FolderKanban className="h-6 w-6 text-primary" />
              </div>
              <Badge variant="secondary">{projects.length}</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Active Projects</p>
            <p className="text-2xl font-bold">{projects.length}</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-success/10 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-success" />
              </div>
              <Badge variant="default">On Budget</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Total Budget</p>
            <p className="text-2xl font-bold">${projects.reduce((sum, p) => sum + p.budget, 0).toLocaleString()}</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-warning/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <Badge variant="secondary">2 Active</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">In Progress</p>
            <p className="text-2xl font-bold">2</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center">
                <Users className="h-6 w-6 text-accent" />
              </div>
              <Badge variant="outline">12 Members</Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-1">Team Size</p>
            <p className="text-2xl font-bold">12</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Tabs */}
      <Tabs defaultValue="projects" className="space-y-6">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="projects">Projects</TabsTrigger>
          <TabsTrigger value="resources">Resources</TabsTrigger>
          <TabsTrigger value="billing">Billing</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="projects" className="space-y-6">
          <div className="space-y-4">
            {projects.map((project) => (
              <Card key={project.id} className="shadow-soft">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>{project.name}</CardTitle>
                      <CardDescription>Project #{project.id}</CardDescription>
                    </div>
                    <Badge variant={project.status === 'In Progress' ? 'default' : 'secondary'}>
                      {project.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span>Progress</span>
                        <span className="font-medium">{project.progress}%</span>
                      </div>
                      <Progress value={project.progress} className="h-2" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Budget</p>
                        <p className="text-lg font-bold">${project.budget.toLocaleString()}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground mb-1">Spent</p>
                        <p className="text-lg font-bold">${project.spent.toLocaleString()}</p>
                      </div>
                    </div>
                    <div className="flex justify-between items-center pt-2 border-t">
                      <span className="text-sm text-muted-foreground">Budget Utilization</span>
                      <span className="font-medium">{Math.round((project.spent / project.budget) * 100)}%</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="resources" className="space-y-6">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Resource Allocation</CardTitle>
              <CardDescription>Team capacity and skill-based assignment</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">John Developer</p>
                    <p className="text-sm text-muted-foreground">Full Stack Developer</p>
                  </div>
                  <Badge variant="default">80% Utilized</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Sarah Designer</p>
                    <p className="text-sm text-muted-foreground">UI/UX Designer</p>
                  </div>
                  <Badge variant="secondary">60% Utilized</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Mike Manager</p>
                    <p className="text-sm text-muted-foreground">Project Manager</p>
                  </div>
                  <Badge variant="outline">95% Utilized</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="billing" className="space-y-6">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Project Billing</CardTitle>
              <CardDescription>Time and materials billing with automated invoicing</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Invoice #INV-2025-001</p>
                    <p className="text-sm text-muted-foreground">Website Redesign - January</p>
                  </div>
                  <Badge variant="default">Paid</Badge>
                </div>
                <div className="flex justify-between items-center p-3 border rounded-lg">
                  <div>
                    <p className="font-medium">Invoice #INV-2025-002</p>
                    <p className="text-sm text-muted-foreground">Infrastructure Upgrade - January</p>
                  </div>
                  <Badge variant="secondary">Pending</Badge>
                </div>
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <h4 className="font-semibold mb-3">Billing Summary</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Total Billed</span>
                      <span className="font-medium">$123,750</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Outstanding</span>
                      <span className="font-medium text-warning">$80,000</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold pt-2 border-t">
                      <span>Collected</span>
                      <span className="text-success">$43,750</span>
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
              <CardTitle>Project Analytics</CardTitle>
              <CardDescription>Performance metrics and profitability analysis</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-3">Overall Performance</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>On-Time Delivery Rate</span>
                      <span className="font-medium text-success">85%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Budget Adherence</span>
                      <span className="font-medium text-success">92%</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Client Satisfaction</span>
                      <span className="font-medium text-success">4.5/5.0</span>
                    </div>
                  </div>
                </div>
                <div className="p-4 border rounded-lg">
                  <h4 className="font-semibold mb-3">Profitability</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Total Revenue</span>
                      <span className="font-medium">$225,000</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span>Total Costs</span>
                      <span className="font-medium">$123,750</span>
                    </div>
                    <div className="flex justify-between text-sm font-bold pt-2 border-t">
                      <span>Net Profit</span>
                      <span className="text-success">$101,250</span>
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
