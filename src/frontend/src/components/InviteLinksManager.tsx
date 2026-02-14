import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Badge } from '@/components/ui/badge';
import { Copy, Plus, Users, Calendar, LogIn } from 'lucide-react';
import { useGenerateInviteCode, useGetInviteCodes, useGetAllRSVPs, useSubmitRSVP, useIsCurrentUserAdmin } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { toast } from 'sonner';
import { Loader2 } from 'lucide-react';

export default function InviteLinksManager() {
  const [name, setName] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [attending, setAttending] = useState(true);
  const [submitted, setSubmitted] = useState(false);
  
  const { identity, login, loginStatus } = useInternetIdentity();
  const isAuthenticated = !!identity;
  const { data: isAdmin } = useIsCurrentUserAdmin();
  const generateCode = useGenerateInviteCode();
  const { data: inviteCodes = [] } = useGetInviteCodes();
  const { data: rsvps = [] } = useGetAllRSVPs();
  const submitRSVP = useSubmitRSVP();

  useEffect(() => {
    const codeFromUrl = new URLSearchParams(window.location.search).get('code');
    if (codeFromUrl) setInviteCode(codeFromUrl);
  }, []);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Login error:', error);
      toast.error('Failed to login: ' + error.message);
    }
  };

  const handleGenerateCode = () => {
    if (!isAuthenticated) {
      toast.error('Please login to generate invite codes');
      return;
    }
    
    generateCode.mutate(undefined, {
      onSuccess: () => {
        toast.success('Invite code generated successfully!');
      },
      onError: (error) => {
        toast.error('Failed to generate invite code: ' + error.message);
      }
    });
  };

  const handleCopyLink = (code: string) => {
    const link = `${window.location.origin}?code=${code}`;
    navigator.clipboard.writeText(link);
    toast.success('Invite link copied to clipboard!');
  };

  const handleSubmitRSVP = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!name.trim() || !inviteCode.trim()) {
      toast.error('Please fill in all fields');
      return;
    }

    submitRSVP.mutate(
      { name: name.trim(), attending, inviteCode: inviteCode.trim() },
      {
        onSuccess: () => {
          toast.success('RSVP submitted successfully!');
          setSubmitted(true);
        },
        onError: (error) => {
          toast.error('Failed to submit RSVP: ' + error.message);
        }
      }
    );
  };

  const unusedCodes = inviteCodes.filter(code => !code.used);
  const attendingCount = rsvps.filter(rsvp => rsvp.attending).length;

  const formatDate = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1000000);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Guest RSVP view (always accessible)
  if (!isAuthenticated || !isAdmin) {
    if (submitted) {
      return (
        <div className="max-w-md mx-auto">
          <Card>
            <CardContent className="text-center p-8">
              <div className="text-green-600 mb-4">
                <Calendar className="h-12 w-12 mx-auto" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Thank You!</h3>
              <p className="text-muted-foreground">Your RSVP has been submitted successfully.</p>
            </CardContent>
          </Card>
        </div>
      );
    }

    return (
      <div className="space-y-6">
        {!isAuthenticated && (
          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold mb-1">Admin Access</h3>
                  <p className="text-sm text-muted-foreground">
                    Login to manage invite codes and view RSVPs
                  </p>
                </div>
                <Button onClick={handleLogin} disabled={loginStatus === 'logging-in'}>
                  <LogIn className="h-4 w-4 mr-2" />
                  {loginStatus === 'logging-in' ? 'Logging in...' : 'Login'}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <div className="max-w-md mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>RSVP to Event</CardTitle>
              <CardDescription>Please confirm your attendance</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmitRSVP} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Your Name</Label>
                  <Input
                    id="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="inviteCode">Invite Code</Label>
                  <Input
                    id="inviteCode"
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value)}
                    placeholder="Enter invite code"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label>Will you attend?</Label>
                  <RadioGroup value={attending.toString()} onValueChange={(value) => setAttending(value === 'true')}>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="true" id="yes" />
                      <Label htmlFor="yes">Yes, I'll attend</Label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <RadioGroupItem value="false" id="no" />
                      <Label htmlFor="no">No, I can't attend</Label>
                    </div>
                  </RadioGroup>
                </div>
                
                <Button type="submit" disabled={submitRSVP.isPending} className="w-full">
                  {submitRSVP.isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    'Submit RSVP'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Admin view (only when authenticated and admin)
  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 p-4 bg-primary/5 rounded-2xl">
          <Users className="h-12 w-12 text-primary" />
          <div>
            <h2 className="text-3xl font-bold text-foreground">Invite Links & RSVPs</h2>
            <p className="text-muted-foreground">Manage event invitations and responses</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total RSVPs</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{rsvps.length}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Attending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{attendingCount}</div>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium text-muted-foreground">Not Attending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">{rsvps.length - attendingCount}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Invite Codes</CardTitle>
                <CardDescription>Generate and manage invite codes</CardDescription>
              </div>
              <Button onClick={handleGenerateCode} disabled={generateCode.isPending}>
                {generateCode.isPending ? (
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                ) : (
                  <Plus className="h-4 w-4 mr-2" />
                )}
                Generate Code
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {unusedCodes.length === 0 ? (
              <div className="text-center py-8">
                <Users className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">No unused invite codes</p>
              </div>
            ) : (
              unusedCodes.map((code) => (
                <div key={code.code} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="space-y-1">
                    <code className="text-sm font-mono bg-muted px-2 py-1 rounded">{code.code}</code>
                    <p className="text-xs text-muted-foreground">
                      Created: {formatDate(code.created)}
                    </p>
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleCopyLink(code.code)}
                  >
                    <Copy className="h-4 w-4 mr-1" />
                    Copy Link
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>RSVPs</CardTitle>
            <CardDescription>View all RSVP responses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {rsvps.length === 0 ? (
                <div className="text-center py-8">
                  <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No RSVPs yet</p>
                </div>
              ) : (
                rsvps.map((rsvp, index) => (
                  <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="space-y-1">
                      <p className="font-medium">{rsvp.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(rsvp.timestamp)}
                      </p>
                    </div>
                    <Badge variant={rsvp.attending ? "default" : "secondary"}>
                      {rsvp.attending ? 'Attending' : 'Not Attending'}
                    </Badge>
                  </div>
                ))
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
