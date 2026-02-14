import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Package, 
  Star, 
  Gift, 
  MessageSquare,
  Clock,
  CheckCircle2,
  Truck,
  MapPin
} from 'lucide-react';
import { toast } from 'sonner';
import { HelpTooltip } from './HelpTooltipSystem';

export default function CustomerPortal() {
  const [hasPortal, setHasPortal] = useState(false);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackRating, setFeedbackRating] = useState(5);
  const [feedbackList, setFeedbackList] = useState<any[]>([]);

  const handleCreatePortal = () => {
    setHasPortal(true);
    toast.success('Customer portal created successfully');
  };

  const handleSubmitFeedback = () => {
    if (!feedbackText.trim()) {
      toast.error('Please enter your feedback');
      return;
    }
    const newFeedback = {
      id: Date.now(),
      rating: feedbackRating,
      text: feedbackText,
      timestamp: Date.now() * 1000000
    };
    setFeedbackList([...feedbackList, newFeedback]);
    toast.success('Feedback submitted successfully');
    setFeedbackText('');
    setFeedbackRating(5);
  };

  if (!hasPortal) {
    return (
      <div className="space-y-6">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-3 p-4 bg-primary/5 rounded-2xl">
            <img 
              src="/assets/generated/customer-portal-icon-transparent.dim_64x64.png" 
              alt="Customer Portal" 
              className="h-12 w-12 object-contain"
            />
            <div>
              <h2 className="text-3xl font-bold text-foreground">Customer Portal</h2>
              <p className="text-muted-foreground">Track orders and manage your account</p>
            </div>
          </div>
        </div>

        <Card className="shadow-soft max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Welcome to the Customer Portal</CardTitle>
            <CardDescription>
              Create your portal account to track orders, submit feedback, and view loyalty rewards
            </CardDescription>
          </CardHeader>
          <CardContent className="text-center space-y-4">
            <Package className="h-16 w-16 mx-auto text-muted-foreground opacity-50" />
            <p className="text-muted-foreground">
              Get started by creating your customer portal account
            </p>
            <Button onClick={handleCreatePortal}>
              Create Portal Account
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const mockOrders = [
    {
      id: '1',
      status: 'delivered',
      items: 3,
      total: 12500,
      date: new Date(Date.now() - 86400000 * 2),
      trackingNumber: 'TRK123456789',
    },
    {
      id: '2',
      status: 'in_transit',
      items: 2,
      total: 8900,
      date: new Date(Date.now() - 86400000),
      trackingNumber: 'TRK987654321',
    },
    {
      id: '3',
      status: 'processing',
      items: 1,
      total: 4500,
      date: new Date(),
      trackingNumber: 'TRK456789123',
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCircle2 className="h-5 w-5 text-success" />;
      case 'in_transit':
        return <Truck className="h-5 w-5 text-primary" />;
      case 'processing':
        return <Clock className="h-5 w-5 text-warning" />;
      default:
        return <Package className="h-5 w-5 text-muted-foreground" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: Record<string, any> = {
      delivered: 'default',
      in_transit: 'secondary',
      processing: 'outline',
    };
    return variants[status] || 'outline';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-3 p-4 bg-primary/5 rounded-2xl">
          <img 
            src="/assets/generated/customer-portal-icon-transparent.dim_64x64.png" 
            alt="Customer Portal" 
            className="h-12 w-12 object-contain"
          />
          <div>
            <h2 className="text-3xl font-bold text-foreground">Customer Portal</h2>
            <p className="text-muted-foreground">Track orders and manage your account</p>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="shadow-soft">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Package className="h-4 w-4" />
              Total Orders
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockOrders.length}</div>
            <p className="text-xs text-muted-foreground">All time orders</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Gift className="h-4 w-4" />
              Loyalty Points
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">750</div>
            <p className="text-xs text-muted-foreground">Available points</p>
          </CardContent>
        </Card>

        <Card className="shadow-soft">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Star className="h-4 w-4" />
              Reviews
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{feedbackList.length}</div>
            <p className="text-xs text-muted-foreground">Submitted reviews</p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content */}
      <Tabs defaultValue="orders" className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="orders" className="flex items-center gap-2">
            <Package className="h-4 w-4" />
            Orders
          </TabsTrigger>
          <TabsTrigger value="loyalty" className="flex items-center gap-2">
            <Gift className="h-4 w-4" />
            Loyalty
          </TabsTrigger>
          <TabsTrigger value="feedback" className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4" />
            Feedback
          </TabsTrigger>
        </TabsList>

        <TabsContent value="orders" className="space-y-4">
          <Card className="shadow-soft">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Order History</CardTitle>
                  <CardDescription>
                    Track your orders and delivery status
                  </CardDescription>
                </div>
                <HelpTooltip tooltipId="customer-portal-orders-help" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {mockOrders.map((order) => (
                  <div
                    key={order.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      {getStatusIcon(order.status)}
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold">Order #{order.id}</h4>
                          <Badge variant={getStatusBadge(order.status)}>
                            {order.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span>{order.items} items</span>
                          <span>•</span>
                          <span>${(order.total / 100).toFixed(2)}</span>
                          <span>•</span>
                          <span>{order.date.toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                          <MapPin className="h-3 w-3" />
                          <span>Tracking: {order.trackingNumber}</span>
                        </div>
                      </div>
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="loyalty" className="space-y-4">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Loyalty Rewards</CardTitle>
              <CardDescription>
                Your points and available rewards
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="p-6 bg-gradient-to-br from-primary/10 to-accent/10 rounded-lg">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">750 Points</h3>
                    <p className="text-sm text-muted-foreground">Available balance</p>
                  </div>
                  <Gift className="h-12 w-12 text-primary opacity-50" />
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress to next reward</span>
                    <span className="font-medium">75%</span>
                  </div>
                  <Progress value={75} />
                  <p className="text-xs text-muted-foreground">
                    Earn 250 more points to unlock Gold tier
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-3">Available Rewards</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: '10% Off Next Purchase', points: 500, available: true },
                    { name: 'Free Shipping', points: 300, available: true },
                    { name: '$25 Store Credit', points: 1000, available: false },
                    { name: 'VIP Access', points: 2000, available: false },
                  ].map((reward, index) => (
                    <div
                      key={index}
                      className={`p-4 border rounded-lg ${
                        reward.available ? 'border-primary/50 bg-primary/5' : 'opacity-50'
                      }`}
                    >
                      <h5 className="font-medium mb-1">{reward.name}</h5>
                      <p className="text-sm text-muted-foreground mb-2">
                        {reward.points} points
                      </p>
                      <Button
                        size="sm"
                        variant={reward.available ? 'default' : 'outline'}
                        disabled={!reward.available}
                        className="w-full"
                      >
                        {reward.available ? 'Redeem' : 'Locked'}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="feedback" className="space-y-4">
          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Submit Feedback</CardTitle>
              <CardDescription>
                Share your experience and help us improve
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label>Rating</Label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setFeedbackRating(star)}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`h-8 w-8 ${
                          star <= feedbackRating
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="feedback">Your Feedback</Label>
                <Textarea
                  id="feedback"
                  placeholder="Tell us about your experience..."
                  value={feedbackText}
                  onChange={(e) => setFeedbackText(e.target.value)}
                  rows={4}
                />
              </div>
              <Button onClick={handleSubmitFeedback} className="w-full">
                <MessageSquare className="h-4 w-4 mr-2" />
                Submit Feedback
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-soft">
            <CardHeader>
              <CardTitle>Your Reviews</CardTitle>
              <CardDescription>
                Feedback you've submitted
              </CardDescription>
            </CardHeader>
            <CardContent>
              {feedbackList.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  <MessageSquare className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No feedback submitted yet</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {feedbackList.map((review) => (
                    <div
                      key={review.id}
                      className="p-4 border rounded-lg"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                        <span className="text-sm text-muted-foreground">
                          {new Date(review.timestamp / 1000000).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-sm">{review.text}</p>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
