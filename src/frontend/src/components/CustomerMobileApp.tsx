import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Smartphone, Package, MessageSquare, Award, Star, MapPin, Clock } from 'lucide-react';
import { toast } from 'sonner';

interface Order {
  id: string;
  items: string[];
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  total: number;
  date: Date;
  trackingNumber?: string;
}

export default function CustomerMobileApp() {
  const [orders] = useState<Order[]>([
    {
      id: '1001',
      items: ['Smartphone X', 'Phone Case'],
      status: 'shipped',
      total: 599.99,
      date: new Date('2025-01-15'),
      trackingNumber: 'TRK123456789',
    },
    {
      id: '1002',
      items: ['Laptop Pro'],
      status: 'processing',
      total: 1299.99,
      date: new Date('2025-01-18'),
    },
    {
      id: '1003',
      items: ['Wireless Headphones'],
      status: 'delivered',
      total: 199.99,
      date: new Date('2025-01-10'),
    },
  ]);

  const [loyaltyPoints] = useState(1250);
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState('');

  const getStatusColor = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-500';
      case 'processing':
        return 'bg-blue-500';
      case 'shipped':
        return 'bg-purple-500';
      case 'delivered':
        return 'bg-green-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusIcon = (status: Order['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-4 w-4" />;
      case 'processing':
        return <Package className="h-4 w-4" />;
      case 'shipped':
        return <MapPin className="h-4 w-4" />;
      case 'delivered':
        return <Package className="h-4 w-4" />;
      default:
        return <Package className="h-4 w-4" />;
    }
  };

  const handleSubmitFeedback = () => {
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }
    if (!feedback.trim()) {
      toast.error('Please enter your feedback');
      return;
    }
    toast.success('Thank you for your feedback!');
    setRating(0);
    setFeedback('');
  };

  return (
    <div className="container mx-auto p-4 max-w-md">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Smartphone className="h-6 w-6" />
            Customer Mobile App
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="orders" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="orders">Orders</TabsTrigger>
              <TabsTrigger value="loyalty">Rewards</TabsTrigger>
              <TabsTrigger value="feedback">Feedback</TabsTrigger>
            </TabsList>

            <TabsContent value="orders" className="space-y-4">
              <div className="space-y-3">
                {orders.map((order) => (
                  <Card key={order.id} className="border-2">
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-base">Order #{order.id}</CardTitle>
                        <Badge className={getStatusColor(order.status)}>
                          <span className="flex items-center gap-1">
                            {getStatusIcon(order.status)}
                            {order.status}
                          </span>
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-2">
                      <div>
                        <p className="text-sm font-medium">Items:</p>
                        <ul className="text-sm text-muted-foreground">
                          {order.items.map((item, idx) => (
                            <li key={idx}>• {item}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Total:</span>
                        <span className="font-bold">${order.total.toFixed(2)}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Date:</span>
                        <span>{order.date.toLocaleDateString()}</span>
                      </div>
                      {order.trackingNumber && (
                        <div className="pt-2 border-t">
                          <p className="text-xs text-muted-foreground">Tracking Number:</p>
                          <p className="text-sm font-mono">{order.trackingNumber}</p>
                        </div>
                      )}
                      <Button variant="outline" size="sm" className="w-full mt-2">
                        <MapPin className="h-4 w-4 mr-2" />
                        Track Order
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="loyalty" className="space-y-4">
              <Card className="bg-gradient-to-br from-purple-500 to-pink-500 text-white">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Award className="h-6 w-6" />
                    Loyalty Points
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-4xl font-bold mb-2">{loyaltyPoints}</p>
                  <p className="text-sm opacity-90">Available Points</p>
                </CardContent>
              </Card>

              <div className="space-y-3">
                <h3 className="font-semibold">Available Rewards</h3>
                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium">$10 Off Coupon</p>
                        <p className="text-sm text-muted-foreground">500 points</p>
                      </div>
                      <Button size="sm" disabled={loyaltyPoints < 500}>
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium">$25 Off Coupon</p>
                        <p className="text-sm text-muted-foreground">1000 points</p>
                      </div>
                      <Button size="sm" disabled={loyaltyPoints < 1000}>
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardContent className="pt-6">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="font-medium">Free Shipping</p>
                        <p className="text-sm text-muted-foreground">750 points</p>
                      </div>
                      <Button size="sm" disabled={loyaltyPoints < 750}>
                        Redeem
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="feedback" className="space-y-4">
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Rate Your Experience</Label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        className="focus:outline-none"
                      >
                        <Star
                          className={`h-8 w-8 ${
                            star <= rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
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
                    value={feedback}
                    onChange={(e) => setFeedback(e.target.value)}
                    placeholder="Tell us about your experience..."
                    rows={5}
                  />
                </div>

                <Button onClick={handleSubmitFeedback} className="w-full">
                  <MessageSquare className="h-4 w-4 mr-2" />
                  Submit Feedback
                </Button>
              </div>

              <div className="pt-4 border-t">
                <h3 className="font-semibold mb-3">Recent Feedback</h3>
                <div className="space-y-3">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="flex items-center gap-2 mb-2">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star key={star} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Great service and fast delivery!
                      </p>
                      <p className="text-xs text-muted-foreground mt-2">2 days ago</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}
