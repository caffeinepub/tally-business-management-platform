import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Shield, 
  Users, 
  Lock, 
  Unlock, 
  CheckCircle2, 
  XCircle, 
  Settings,
  UserPlus,
  AlertTriangle
} from 'lucide-react';
import { toast } from 'sonner';

interface Permission {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
}

interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Permission[];
  userCount: number;
}

export default function EnhancedPermissions() {
  const [roles, setRoles] = useState<Role[]>([
    {
      id: '1',
      name: 'Administrator',
      description: 'Full system access with all permissions',
      userCount: 2,
      permissions: [
        { id: 'p1', name: 'Manage Users', description: 'Create, edit, and delete users', enabled: true },
        { id: 'p2', name: 'Manage Inventory', description: 'Full inventory management', enabled: true },
        { id: 'p3', name: 'Process Transactions', description: 'Handle POS transactions', enabled: true },
        { id: 'p4', name: 'View Reports', description: 'Access all reports', enabled: true },
        { id: 'p5', name: 'Manage Employees', description: 'Employee management', enabled: true },
        { id: 'p6', name: 'Configure System', description: 'System configuration', enabled: true }
      ]
    },
    {
      id: '2',
      name: 'Manager',
      description: 'Manage operations and view reports',
      userCount: 5,
      permissions: [
        { id: 'p1', name: 'Manage Users', description: 'Create, edit, and delete users', enabled: false },
        { id: 'p2', name: 'Manage Inventory', description: 'Full inventory management', enabled: true },
        { id: 'p3', name: 'Process Transactions', description: 'Handle POS transactions', enabled: true },
        { id: 'p4', name: 'View Reports', description: 'Access all reports', enabled: true },
        { id: 'p5', name: 'Manage Employees', description: 'Employee management', enabled: true },
        { id: 'p6', name: 'Configure System', description: 'System configuration', enabled: false }
      ]
    },
    {
      id: '3',
      name: 'Employee',
      description: 'Basic access for daily operations',
      userCount: 12,
      permissions: [
        { id: 'p1', name: 'Manage Users', description: 'Create, edit, and delete users', enabled: false },
        { id: 'p2', name: 'Manage Inventory', description: 'Full inventory management', enabled: false },
        { id: 'p3', name: 'Process Transactions', description: 'Handle POS transactions', enabled: true },
        { id: 'p4', name: 'View Reports', description: 'Access all reports', enabled: false },
        { id: 'p5', name: 'Manage Employees', description: 'Employee management', enabled: false },
        { id: 'p6', name: 'Configure System', description: 'System configuration', enabled: false }
      ]
    }
  ]);

  const [selectedRole, setSelectedRole] = useState<string>(roles[0].id);

  const togglePermission = (roleId: string, permissionId: string) => {
    setRoles(roles.map(role => {
      if (role.id === roleId) {
        return {
          ...role,
          permissions: role.permissions.map(p =>
            p.id === permissionId ? { ...p, enabled: !p.enabled } : p
          )
        };
      }
      return role;
    }));
    toast.success('Permission updated');
  };

  const currentRole = roles.find(r => r.id === selectedRole);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold mb-2">Enhanced Permissions</h1>
          <p className="text-muted-foreground">
            Granular role-based access control with multi-level approval workflows
          </p>
        </div>
        <Button>
          <UserPlus className="h-4 w-4 mr-2" />
          Create Role
        </Button>
      </div>

      <Tabs defaultValue="roles">
        <TabsList>
          <TabsTrigger value="roles">Roles & Permissions</TabsTrigger>
          <TabsTrigger value="approvals">Approval Flows</TabsTrigger>
          <TabsTrigger value="audit">Audit Log</TabsTrigger>
        </TabsList>

        <TabsContent value="roles" className="space-y-6 mt-6">
          <div className="grid gap-6 md:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Roles</CardTitle>
                <CardDescription>Select a role to manage permissions</CardDescription>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96">
                  <div className="space-y-2">
                    {roles.map((role) => (
                      <button
                        key={role.id}
                        onClick={() => setSelectedRole(role.id)}
                        className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                          selectedRole === role.id
                            ? 'border-primary bg-primary/5'
                            : 'border-border hover:border-primary/30'
                        }`}
                      >
                        <div className="flex items-center gap-2 mb-1">
                          <Shield className="h-4 w-4" />
                          <span className="font-medium">{role.name}</span>
                        </div>
                        <p className="text-xs text-muted-foreground mb-2">{role.description}</p>
                        <Badge variant="outline" className="text-xs">
                          {role.userCount} user{role.userCount !== 1 ? 's' : ''}
                        </Badge>
                      </button>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>

            <Card className="md:col-span-2">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>{currentRole?.name} Permissions</CardTitle>
                    <CardDescription>Configure permissions for this role</CardDescription>
                  </div>
                  <Badge variant="outline">
                    {currentRole?.permissions.filter(p => p.enabled).length} / {currentRole?.permissions.length} enabled
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <ScrollArea className="h-96">
                  <div className="space-y-4">
                    {currentRole?.permissions.map((permission) => (
                      <div
                        key={permission.id}
                        className="flex items-start justify-between p-4 rounded-lg border-2 border-border hover:border-primary/30 transition-colors"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            {permission.enabled ? (
                              <CheckCircle2 className="h-4 w-4 text-success" />
                            ) : (
                              <XCircle className="h-4 w-4 text-muted-foreground" />
                            )}
                            <span className="font-medium">{permission.name}</span>
                          </div>
                          <p className="text-sm text-muted-foreground">{permission.description}</p>
                        </div>
                        <Switch
                          checked={permission.enabled}
                          onCheckedChange={() => togglePermission(currentRole.id, permission.id)}
                        />
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="approvals" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Approval Workflows</CardTitle>
              <CardDescription>
                Configure multi-step approval processes for sensitive operations
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  { name: 'Purchase Orders', threshold: '$1,000', approvers: 'Manager → Finance' },
                  { name: 'Inventory Adjustments', threshold: '100+ items', approvers: 'Manager → Admin' },
                  { name: 'Employee Termination', threshold: 'All', approvers: 'Manager → HR → Admin' },
                  { name: 'Discount Application', threshold: '>20%', approvers: 'Manager' }
                ].map((workflow, index) => (
                  <div key={index} className="p-4 rounded-lg border-2 border-border">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-medium">{workflow.name}</span>
                      <Badge variant="outline">{workflow.threshold}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">Approval chain: {workflow.approvers}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="audit" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Audit Log</CardTitle>
              <CardDescription>
                Track permission changes and access attempts
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground text-center py-8">
                No audit log entries available
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
