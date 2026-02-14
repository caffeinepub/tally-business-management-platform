import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Checkbox } from '@/components/ui/checkbox';
import { 
  ShieldCheck, 
  AlertTriangle, 
  CheckCircle, 
  Clock, 
  FileText, 
  Users, 
  ClipboardCheck,
  TrendingUp,
  Calendar
} from 'lucide-react';
import { toast } from 'sonner';

interface ComplianceTask {
  id: string;
  title: string;
  frequency: 'daily' | 'weekly' | 'monthly';
  completed: boolean;
  lastCompleted?: Date;
  assignedTo?: string;
}

interface ComplianceIncident {
  id: string;
  type: string;
  description: string;
  severity: 'low' | 'medium' | 'high';
  timestamp: Date;
  correctiveAction: string;
  status: 'open' | 'resolved';
}

interface EmployeeTraining {
  id: string;
  employeeName: string;
  certifications: string[];
  lastTraining: Date;
  nextRenewal: Date;
  status: 'current' | 'expiring' | 'expired';
}

export default function FoodSafetyCompliance() {
  const [tasks, setTasks] = useState<ComplianceTask[]>([
    {
      id: '1',
      title: 'Temperature Log Review',
      frequency: 'daily',
      completed: true,
      lastCompleted: new Date(),
      assignedTo: 'Kitchen Manager'
    },
    {
      id: '2',
      title: 'Equipment Sanitization Check',
      frequency: 'daily',
      completed: false,
      assignedTo: 'Head Chef'
    },
    {
      id: '3',
      title: 'Food Rotation Inspection',
      frequency: 'daily',
      completed: true,
      lastCompleted: new Date()
    },
    {
      id: '4',
      title: 'Deep Cleaning Schedule',
      frequency: 'weekly',
      completed: false,
      assignedTo: 'Cleaning Crew'
    },
    {
      id: '5',
      title: 'Pest Control Inspection',
      frequency: 'monthly',
      completed: true,
      lastCompleted: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000)
    }
  ]);

  const [incidents, setIncidents] = useState<ComplianceIncident[]>([
    {
      id: '1',
      type: 'Temperature Violation',
      description: 'Walk-in cooler temperature exceeded 45°F for 2 hours',
      severity: 'high',
      timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
      correctiveAction: 'Repaired cooling unit, discarded affected items',
      status: 'resolved'
    },
    {
      id: '2',
      type: 'Cross-Contamination Risk',
      description: 'Raw meat stored above ready-to-eat items',
      severity: 'medium',
      timestamp: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
      correctiveAction: 'Reorganized storage, retrained staff',
      status: 'resolved'
    }
  ]);

  const [training, setTraining] = useState<EmployeeTraining[]>([
    {
      id: '1',
      employeeName: 'John Smith',
      certifications: ['Food Handler', 'ServSafe Manager'],
      lastTraining: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000),
      nextRenewal: new Date(Date.now() + 185 * 24 * 60 * 60 * 1000),
      status: 'current'
    },
    {
      id: '2',
      employeeName: 'Sarah Johnson',
      certifications: ['Food Handler'],
      lastTraining: new Date(Date.now() - 320 * 24 * 60 * 60 * 1000),
      nextRenewal: new Date(Date.now() + 45 * 24 * 60 * 60 * 1000),
      status: 'expiring'
    }
  ]);

  const handleToggleTask = (taskId: string) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId 
        ? { ...task, completed: !task.completed, lastCompleted: !task.completed ? new Date() : task.lastCompleted }
        : task
    ));
    toast.success('Task status updated');
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'text-red-500 bg-red-500/10 border-red-500/20';
      case 'medium': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'low': return 'text-blue-500 bg-blue-500/10 border-blue-500/20';
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'current': return 'text-green-500 bg-green-500/10 border-green-500/20';
      case 'expiring': return 'text-yellow-500 bg-yellow-500/10 border-yellow-500/20';
      case 'expired': return 'text-red-500 bg-red-500/10 border-red-500/20';
      default: return 'text-gray-500 bg-gray-500/10 border-gray-500/20';
    }
  };

  const completedTasks = tasks.filter(t => t.completed).length;
  const openIncidents = incidents.filter(i => i.status === 'open').length;
  const expiringCertifications = training.filter(t => t.status === 'expiring' || t.status === 'expired').length;

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="h-12 w-12 rounded-xl gradient-primary flex items-center justify-center shadow-tech">
          <img 
            src="/assets/generated/food-safety-icon-transparent.dim_64x64.png"
            alt="Food Safety"
            className="h-7 w-7"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold">Food Safety Compliance</h2>
          <p className="text-muted-foreground">Track compliance, incidents, and employee training</p>
        </div>
      </div>

      {/* Alerts */}
      {openIncidents > 0 && (
        <Alert variant="destructive">
          <AlertTriangle className="h-4 w-4" />
          <AlertDescription>
            <strong>{openIncidents} Open Incident{openIncidents > 1 ? 's' : ''}</strong>
            {' - '}Requires immediate attention and corrective action
          </AlertDescription>
        </Alert>
      )}

      {expiringCertifications > 0 && (
        <Alert className="border-yellow-500/50 bg-yellow-500/5">
          <Clock className="h-4 w-4 text-yellow-500" />
          <AlertDescription>
            <strong className="text-yellow-600">{expiringCertifications} Certification{expiringCertifications > 1 ? 's' : ''} Expiring Soon</strong>
            {' - '}Schedule renewal training to maintain compliance
          </AlertDescription>
        </Alert>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <ClipboardCheck className="h-4 w-4" />
              Tasks Completed
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{completedTasks}/{tasks.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {Math.round((completedTasks / tasks.length) * 100)}% completion rate
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <AlertTriangle className="h-4 w-4" />
              Open Incidents
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-500">{openIncidents}</div>
            <p className="text-xs text-muted-foreground mt-1">Requires action</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Users className="h-4 w-4" />
              Trained Staff
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{training.length}</div>
            <p className="text-xs text-muted-foreground mt-1">Active certifications</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <ShieldCheck className="h-4 w-4" />
              Compliance Score
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-500">95%</div>
            <p className="text-xs text-muted-foreground mt-1">Overall rating</p>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="checklist" className="space-y-6">
        <TabsList>
          <TabsTrigger value="checklist">Daily Checklist</TabsTrigger>
          <TabsTrigger value="incidents">Incidents</TabsTrigger>
          <TabsTrigger value="training">Training</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        {/* Daily Checklist */}
        <TabsContent value="checklist" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Checklist</CardTitle>
              <CardDescription>Daily, weekly, and monthly food safety tasks</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-4">
                  {['daily', 'weekly', 'monthly'].map(frequency => (
                    <div key={frequency}>
                      <h4 className="font-semibold mb-3 capitalize">{frequency} Tasks</h4>
                      <div className="space-y-2">
                        {tasks.filter(t => t.frequency === frequency).map(task => (
                          <Card key={task.id} className={task.completed ? 'bg-green-500/5 border-green-500/20' : ''}>
                            <CardContent className="p-4">
                              <div className="flex items-start gap-3">
                                <Checkbox
                                  checked={task.completed}
                                  onCheckedChange={() => handleToggleTask(task.id)}
                                  className="mt-1"
                                />
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <h5 className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                                      {task.title}
                                    </h5>
                                    {task.completed && (
                                      <Badge variant="outline" className="text-green-500 bg-green-500/10 border-green-500/20">
                                        <CheckCircle className="h-3 w-3 mr-1" />
                                        Complete
                                      </Badge>
                                    )}
                                  </div>
                                  {task.assignedTo && (
                                    <p className="text-sm text-muted-foreground">
                                      Assigned to: {task.assignedTo}
                                    </p>
                                  )}
                                  {task.lastCompleted && (
                                    <p className="text-xs text-muted-foreground mt-1">
                                      Last completed: {task.lastCompleted.toLocaleString()}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Incidents */}
        <TabsContent value="incidents" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Incidents</CardTitle>
              <CardDescription>Track and manage food safety violations</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-3">
                  {incidents.map(incident => (
                    <Card key={incident.id} className={`border-2 ${getSeverityColor(incident.severity)}`}>
                      <CardContent className="p-4">
                        <div className="space-y-3">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold">{incident.type}</h4>
                                <Badge variant="outline" className={getSeverityColor(incident.severity)}>
                                  {incident.severity.toUpperCase()}
                                </Badge>
                                <Badge variant="outline" className={
                                  incident.status === 'resolved' 
                                    ? 'text-green-500 bg-green-500/10 border-green-500/20'
                                    : 'text-red-500 bg-red-500/10 border-red-500/20'
                                }>
                                  {incident.status.toUpperCase()}
                                </Badge>
                              </div>
                              <p className="text-sm text-muted-foreground mb-2">
                                {incident.description}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {incident.timestamp.toLocaleString()}
                              </p>
                            </div>
                          </div>
                          <div className="border-t pt-3">
                            <p className="text-sm font-medium mb-1">Corrective Action:</p>
                            <p className="text-sm text-muted-foreground">{incident.correctiveAction}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Training */}
        <TabsContent value="training" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Employee Training & Certifications</CardTitle>
              <CardDescription>Track food safety training and certification renewals</CardDescription>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                <div className="space-y-3">
                  {training.map(employee => (
                    <Card key={employee.id} className={`border-2 ${getStatusColor(employee.status)}`}>
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <h4 className="font-semibold">{employee.employeeName}</h4>
                              <Badge variant="outline" className={getStatusColor(employee.status)}>
                                {employee.status.toUpperCase()}
                              </Badge>
                            </div>
                            <div className="space-y-2">
                              <div>
                                <p className="text-sm font-medium">Certifications:</p>
                                <div className="flex flex-wrap gap-1 mt-1">
                                  {employee.certifications.map((cert, index) => (
                                    <Badge key={index} variant="secondary" className="text-xs">
                                      {cert}
                                    </Badge>
                                  ))}
                                </div>
                              </div>
                              <div className="text-sm text-muted-foreground">
                                <p>Last Training: {employee.lastTraining.toLocaleDateString()}</p>
                                <p>Next Renewal: {employee.nextRenewal.toLocaleDateString()}</p>
                              </div>
                            </div>
                          </div>
                          <Users className="h-8 w-8 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Reports */}
        <TabsContent value="reports" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Compliance Reports</CardTitle>
              <CardDescription>Generate reports for health inspections and audits</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Button variant="outline" className="h-auto py-4">
                  <div className="flex flex-col items-center gap-2">
                    <FileText className="h-6 w-6" />
                    <span>Daily Compliance Log</span>
                  </div>
                </Button>
                <Button variant="outline" className="h-auto py-4">
                  <div className="flex flex-col items-center gap-2">
                    <Calendar className="h-6 w-6" />
                    <span>Monthly Summary</span>
                  </div>
                </Button>
                <Button variant="outline" className="h-auto py-4">
                  <div className="flex flex-col items-center gap-2">
                    <TrendingUp className="h-6 w-6" />
                    <span>Incident Analysis</span>
                  </div>
                </Button>
                <Button variant="outline" className="h-auto py-4">
                  <div className="flex flex-col items-center gap-2">
                    <Users className="h-6 w-6" />
                    <span>Training Records</span>
                  </div>
                </Button>
              </div>

              <Alert>
                <FileText className="h-4 w-4" />
                <AlertDescription>
                  All reports are automatically saved and can be exported for health department inspections and regulatory audits.
                </AlertDescription>
              </Alert>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
