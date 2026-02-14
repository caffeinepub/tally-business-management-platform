import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Loader2, Shield } from 'lucide-react';

export default function LoginScreen() {
  const { login, loginStatus } = useInternetIdentity();

  const isLoggingIn = loginStatus === 'logging-in';

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-primary/5 to-accent/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md shadow-lg animate-scale-in">
        <CardHeader className="text-center space-y-6">
          <div className="flex flex-col items-center gap-4">
            <div className="h-20 w-20 rounded-2xl bg-primary flex items-center justify-center text-5xl">
              👆🏽
            </div>
            <div className="text-center space-y-2">
              <CardTitle className="text-3xl sm:text-4xl font-bold">
                Tally👆🏽
              </CardTitle>
              <CardDescription className="text-lg font-medium">Tally Up</CardDescription>
              <CardDescription className="text-base font-semibold text-foreground/80">
                Business & Restaurant Managing Platform
              </CardDescription>
            </div>
          </div>
          <CardDescription className="text-base">
            Your comprehensive business management solution
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <Button 
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="w-full h-12"
          >
            {isLoggingIn ? (
              <>
                <Loader2 className="h-5 w-5 mr-2 animate-spin" />
                Logging in...
              </>
            ) : (
              <>
                <Shield className="h-5 w-5 mr-2" />
                Login with Internet Identity
              </>
            )}
          </Button>
          
          <p className="text-xs text-muted-foreground text-center">
            Secure authentication powered by Internet Computer
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
