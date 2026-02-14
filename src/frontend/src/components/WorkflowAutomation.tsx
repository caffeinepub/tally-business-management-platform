import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Workflow, 
  Plus, 
  Play, 
  Pause, 
  Trash2, 
  Edit, 
  CheckCircle2, 
  Clock, 
  AlertCircle,
  ArrowRight,
  Settings
} from 'lucide-react';
import { toast } from 'sonner';

interface WorkflowStep {
  id: string;
  type: 'trigger' | 'condition' | 'action';
  name: string;
  config: Record<string, any>;
}

interface WorkflowTemplate {
  id: string;
  name: string;
  description: string;
  category: string;
  steps: WorkflowStep[];
  active: boolean;
  lastRun?: Date;
  status: 'active' | 'paused' | 'error';
}

export default function WorkflowAutomation() {
  const [workflows, setWorkflows] = useState<WorkflowTemplate[]>([
    {
      id: '1',
      name: 'Low Stock Alert',
      description: 'Send notification when inventory falls below threshold',
      category: 'inventory',
      steps: [
        { id: 's1', type: 'trigger', name: 'Inventory Level Check', config: { threshold: 10 } },
        { id: 's2', type: 'condition', name: 'If below threshold', config: {} },
        { id: 's3', type: 'action', name: 'Send Email Notification', config: { recipient: 'manager@example.com' } }
      ],
      active: true,
      lastRun: new Date(),
      status: 'active'
    },
    {
      id: '2',
      name: 'Purchase Approval Flow',
      description: 'Multi-step approval for purchases over $1000',
      category: 'approval',
      steps: [
        { id: 's1', type: 'trigger', name: 'Purchase Request Created', config: { amount: 1000 } },
        { id: 's2', type: 'condition', name: 'If amount > $1000', config: {} },
        { id: 's3', type: 'action', name: 'Request Manager Approval', config: {} },
        { id: 's4', type: 'action', name: 'Notify Finance Team', config: {} }
      ],
      active: true,
      status: 'active'
    },
    {
      id: '3',
      name: 'Employee Schedule Reminder',
      description: 'Send shift reminders to employees 24 hours before',
      category: 'employee',
      steps: [
        { id: 's1', type: 'trigger', name: 'Scheduled Task (Daily)', config: { time: '09:00' } },
        { id: 's2', type: 'condition', name: 'Check upcoming shifts', config: {} },
        { id: 's3', type: 'action', name: 'Send SMS Reminder', config: {} }
      ],
      active: false,
      status: 'paused'
    }
  ]);

  const [activeTab, setActiveTab] = useState('workflows');

  const toggleWorkflow = (id: string) => {
    setWorkflows(workflows.map(w => 
      w.id === id ? { ...w, active: !w.active, status: w.active ? 'paused' : 'active' } : w
    ));
    const workflow = workflows.find(w => w.id === id);
    toast.success(`Workflow ${workflow?.active ? 'paused' : 'activated'}`);
  };

  const deleteWorkflow = (id: string) => {
    setWorkflows(workflows.filter(w => w.id !== id));
    toast.success('Workflow deleted');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'default';
      case 'paused': return 'secondary';
      case 'error': return 'destructive';
      default: return 'outline';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <CheckCircle2 className="h-4 w-4" />;
      case 'paused': return <Pause className="h-4 w-4" />;
      case 'error': return <AlertCircle className="h-4 w-4" />;
      default: return <Clock className="h-4 w-4" />;
    }
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Workflow Automation</h1>
          <p className="text-muted-foreground">
            Create and manage automated workflows inspired by SAP and Oracle ERP
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          Create Workflow
        </Button>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="workflows">Active Workflows</TabsTrigger>
          <TabsTrigger value="templates">Templates</TabsTrigger>
          <TabsTrigger value="history">Execution History</TabsTrigger>
        </TabsList>

        <TabsContent value="workflows" className="space-y-4 mt-6">
          {workflows.map((workflow) => (
            <Card key={workflow.id} className="hover:border-primary/30 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Workflow className="h-5 w-5" />
                      </div>
                      <div>
                        <CardTitle className="text-lg">{workflow.name}</CardTitle>
                        <CardDescription>{workflow.description}</CardDescription>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={getStatusColor(workflow.status)} className="gap-1">
                      {getStatusIcon(workflow.status)}
                      {workflow.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 overflow-x-auto pb-2">
                  {workflow.steps.map((step, index) => (
                    <div key={step.id} className="flex items-center gap-2 flex-shrink-0">
                      <div className="px-3 py-2 rounded-lg border-2 border-border bg-background min-w-[150px]">
                        <p className="text-xs text-muted-foreground mb-1">{step.type}</p>
                        <p className="text-sm font-medium">{step.name}</p>
                      </div>
                      {index < workflow.steps.length - 1 && (
                        <ArrowRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      )}
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2 border-t">
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      Last run: {workflow.lastRun ? workflow.lastRun.toLocaleString() : 'Never'}
                    </span>
                    <Badge variant="outline">{workflow.category}</Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="sm">
                      <Edit className="h-4 w-4 mr-2" />
                      Edit
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleWorkflow(workflow.id)}
                    >
                      {workflow.active ? (
                        <>
                          <Pause className="h-4 w-4 mr-2" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="h-4 w-4 mr-2" />
                          Activate
                        </>
                      )}
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => deleteWorkflow(workflow.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="templates" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Workflow Templates</CardTitle>
              <CardDescription>
                Pre-built workflow templates for common business processes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 md:grid-cols-2">
                {['Inventory Reordering', 'Expense Approval', 'Customer Follow-up', 'Employee Onboarding'].map((template) => (
                  <Card key={template} className="hover:border-primary/50 transition-colors cursor-pointer">
                    <CardHeader>
                      <CardTitle className="text-base">{template}</CardTitle>
                      <CardDescription>Click to use this template</CardDescription>
                    </CardHeader>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Execution History</CardTitle>
              <CardDescription>
                View past workflow executions and their results
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center py-8">
                No execution history available
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
