import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { CreditCard, DollarSign, CheckCircle, XCircle, Settings } from 'lucide-react';
import { toast } from 'sonner';

interface PaymentProvider {
  id: string;
  name: string;
  enabled: boolean;
  apiKey?: string;
  secretKey?: string;
}

export default function PaymentProviders() {
  const [providers, setProviders] = useState<PaymentProvider[]>([
    { id: 'stripe', name: 'Stripe', enabled: true, apiKey: 'pk_test_***', secretKey: 'sk_test_***' },
    { id: 'paypal', name: 'PayPal', enabled: false },
    { id: 'square', name: 'Square', enabled: false },
  ]);

  const [selectedProvider, setSelectedProvider] = useState<PaymentProvider | null>(null);
  const [apiKey, setApiKey] = useState('');
  const [secretKey, setSecretKey] = useState('');

  const handleConfigureProvider = (provider: PaymentProvider) => {
    setSelectedProvider(provider);
    setApiKey(provider.apiKey || '');
    setSecretKey(provider.secretKey || '');
  };

  const handleSaveConfiguration = () => {
    if (!selectedProvider) return;

    if (!apiKey.trim() || !secretKey.trim()) {
      toast.error('Please enter both API Key and Secret Key');
      return;
    }

    setProviders(
      providers.map((p) =>
        p.id === selectedProvider.id
          ? { ...p, apiKey, secretKey, enabled: true }
          : p
      )
    );

    toast.success(`${selectedProvider.name} configured successfully`);
    setSelectedProvider(null);
    setApiKey('');
    setSecretKey('');
  };

  const handleToggleProvider = (providerId: string) => {
    setProviders(
      providers.map((p) =>
        p.id === providerId ? { ...p, enabled: !p.enabled } : p
      )
    );
    const provider = providers.find((p) => p.id === providerId);
    toast.success(`${provider?.name} ${provider?.enabled ? 'disabled' : 'enabled'}`);
  };

  const handleTestPayment = (provider: PaymentProvider) => {
    if (!provider.enabled || !provider.apiKey) {
      toast.error('Please configure the provider first');
      return;
    }
    toast.success(`Test payment successful with ${provider.name}`);
  };

  return (
    <div className="container mx-auto p-4 max-w-4xl">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CreditCard className="h-6 w-6" />
            Payment Providers
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="providers" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="providers">Providers</TabsTrigger>
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
            </TabsList>

            <TabsContent value="providers" className="space-y-4">
              <div className="grid gap-4">
                {providers.map((provider) => (
                  <Card key={provider.id} className="border-2">
                    <CardContent className="pt-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                          <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                            <CreditCard className="h-6 w-6 text-primary" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{provider.name}</h3>
                            <p className="text-sm text-muted-foreground">
                              {provider.enabled ? 'Active' : 'Inactive'}
                            </p>
                          </div>
                        </div>
                        <Badge variant={provider.enabled ? 'default' : 'secondary'}>
                          {provider.enabled ? (
                            <CheckCircle className="h-4 w-4 mr-1" />
                          ) : (
                            <XCircle className="h-4 w-4 mr-1" />
                          )}
                          {provider.enabled ? 'Enabled' : 'Disabled'}
                        </Badge>
                      </div>

                      {provider.apiKey && (
                        <div className="mb-4 p-3 bg-muted rounded-md">
                          <p className="text-xs text-muted-foreground mb-1">API Key</p>
                          <p className="text-sm font-mono">{provider.apiKey}</p>
                        </div>
                      )}

                      <div className="flex gap-2">
                        <Button
                          onClick={() => handleConfigureProvider(provider)}
                          variant="outline"
                          size="sm"
                        >
                          <Settings className="h-4 w-4 mr-2" />
                          Configure
                        </Button>
                        <Button
                          onClick={() => handleToggleProvider(provider.id)}
                          variant={provider.enabled ? 'destructive' : 'default'}
                          size="sm"
                        >
                          {provider.enabled ? 'Disable' : 'Enable'}
                        </Button>
                        <Button
                          onClick={() => handleTestPayment(provider)}
                          variant="outline"
                          size="sm"
                          disabled={!provider.enabled}
                        >
                          Test Payment
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {selectedProvider && (
                <Card className="border-2 border-primary">
                  <CardHeader>
                    <CardTitle className="text-lg">
                      Configure {selectedProvider.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="apiKey">API Key / Client ID</Label>
                      <Input
                        id="apiKey"
                        value={apiKey}
                        onChange={(e) => setApiKey(e.target.value)}
                        placeholder="Enter your API key"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="secretKey">Secret Key / Client Secret</Label>
                      <Input
                        id="secretKey"
                        type="password"
                        value={secretKey}
                        onChange={(e) => setSecretKey(e.target.value)}
                        placeholder="Enter your secret key"
                      />
                    </div>

                    <div className="flex gap-2">
                      <Button onClick={handleSaveConfiguration}>Save Configuration</Button>
                      <Button
                        onClick={() => {
                          setSelectedProvider(null);
                          setApiKey('');
                          setSecretKey('');
                        }}
                        variant="outline"
                      >
                        Cancel
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="transactions" className="space-y-4">
              <div className="grid gap-4 md:grid-cols-3">
                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Total Transactions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">1,234</p>
                    <p className="text-xs text-muted-foreground">This month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Total Revenue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">$45,678</p>
                    <p className="text-xs text-muted-foreground">This month</p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="text-sm">Success Rate</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-2xl font-bold">98.5%</p>
                    <p className="text-xs text-muted-foreground">This month</p>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Recent Transactions</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { id: 'TXN001', amount: 299.99, provider: 'Stripe', status: 'success' },
                      { id: 'TXN002', amount: 149.99, provider: 'PayPal', status: 'success' },
                      { id: 'TXN003', amount: 599.99, provider: 'Square', status: 'pending' },
                      { id: 'TXN004', amount: 89.99, provider: 'Stripe', status: 'success' },
                    ].map((txn) => (
                      <div
                        key={txn.id}
                        className="flex items-center justify-between p-3 border rounded-lg"
                      >
                        <div>
                          <p className="font-medium">{txn.id}</p>
                          <p className="text-sm text-muted-foreground">{txn.provider}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">${txn.amount}</p>
                          <Badge
                            variant={txn.status === 'success' ? 'default' : 'secondary'}
                            className="text-xs"
                          >
                            {txn.status}
                          </Badge>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
