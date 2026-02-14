import { useState } from 'react';
import { Utensils, Grid3x3, Monitor, Clock, Users, ChefHat, CheckCircle, AlertCircle, Edit3 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

interface Table {
  id: number;
  number: string;
  status: 'available' | 'occupied' | 'reserved';
  server?: string;
  guests?: number;
  orderTotal?: number;
}

interface KitchenOrder {
  id: number;
  tableNumber: string;
  items: Array<{ name: string; quantity: number; specialInstructions?: string }>;
  status: 'pending' | 'preparing' | 'ready' | 'served';
  timestamp: Date;
  server: string;
}

export default function QuickServePOSFeatures() {
  const [activeTab, setActiveTab] = useState('order-entry');
  const [selectedTable, setSelectedTable] = useState<Table | null>(null);
  const [orderItems, setOrderItems] = useState<Array<{ name: string; quantity: number; price: number; specialInstructions?: string }>>([]);
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Sample tables for demonstration
  const [tables, setTables] = useState<Table[]>([
    { id: 1, number: 'T1', status: 'available' },
    { id: 2, number: 'T2', status: 'occupied', server: 'John', guests: 4, orderTotal: 85.50 },
    { id: 3, number: 'T3', status: 'available' },
    { id: 4, number: 'T4', status: 'reserved', server: 'Sarah', guests: 2 },
    { id: 5, number: 'T5', status: 'occupied', server: 'Mike', guests: 6, orderTotal: 120.00 },
    { id: 6, number: 'T6', status: 'available' },
    { id: 7, number: 'T7', status: 'occupied', server: 'Emma', guests: 3, orderTotal: 65.25 },
    { id: 8, number: 'T8', status: 'available' },
  ]);

  // Sample kitchen orders
  const [kitchenOrders, setKitchenOrders] = useState<KitchenOrder[]>([
    {
      id: 1,
      tableNumber: 'T2',
      items: [
        { name: 'Burger', quantity: 2, specialInstructions: 'No onions' },
        { name: 'Fries', quantity: 2 },
      ],
      status: 'preparing',
      timestamp: new Date(Date.now() - 10 * 60000),
      server: 'John',
    },
    {
      id: 2,
      tableNumber: 'T5',
      items: [
        { name: 'Steak', quantity: 1, specialInstructions: 'Medium rare' },
        { name: 'Salad', quantity: 2 },
      ],
      status: 'pending',
      timestamp: new Date(Date.now() - 5 * 60000),
      server: 'Mike',
    },
    {
      id: 3,
      tableNumber: 'T7',
      items: [
        { name: 'Pasta', quantity: 3 },
      ],
      status: 'ready',
      timestamp: new Date(Date.now() - 15 * 60000),
      server: 'Emma',
    },
  ]);

  // Sample menu items for quick order entry
  const menuItems = [
    { name: 'Burger', price: 12.99, category: 'Entrees' },
    { name: 'Steak', price: 24.99, category: 'Entrees' },
    { name: 'Pasta', price: 15.99, category: 'Entrees' },
    { name: 'Salad', price: 8.99, category: 'Appetizers' },
    { name: 'Fries', price: 4.99, category: 'Sides' },
    { name: 'Soda', price: 2.99, category: 'Beverages' },
  ];

  const handleTableSelect = (table: Table) => {
    setSelectedTable(table);
    setOrderItems([]);
  };

  const handleQuickAdd = (item: typeof menuItems[0]) => {
    const existingItem = orderItems.find(i => i.name === item.name);
    if (existingItem) {
      setOrderItems(orderItems.map(i =>
        i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i
      ));
    } else {
      setOrderItems([...orderItems, { name: item.name, quantity: 1, price: item.price }]);
    }
    toast.success(`Added ${item.name} to order`);
  };

  const handleSendToKitchen = () => {
    if (!selectedTable || orderItems.length === 0) {
      toast.error('Please select a table and add items');
      return;
    }

    const newOrder: KitchenOrder = {
      id: kitchenOrders.length + 1,
      tableNumber: selectedTable.number,
      items: orderItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        specialInstructions: item.specialInstructions,
      })),
      status: 'pending',
      timestamp: new Date(),
      server: selectedTable.server || 'Current User',
    };

    setKitchenOrders([...kitchenOrders, newOrder]);
    setOrderItems([]);
    toast.success('Order sent to kitchen!');
  };

  const updateOrderStatus = (orderId: number, newStatus: KitchenOrder['status']) => {
    setKitchenOrders(kitchenOrders.map(order =>
      order.id === orderId ? { ...order, status: newStatus } : order
    ));
    toast.success(`Order status updated to ${newStatus}`);
  };

  const getStatusColor = (status: Table['status'] | KitchenOrder['status']) => {
    switch (status) {
      case 'available':
        return 'bg-green-500';
      case 'occupied':
        return 'bg-red-500';
      case 'reserved':
        return 'bg-yellow-500';
      case 'pending':
        return 'bg-orange-500';
      case 'preparing':
        return 'bg-blue-500';
      case 'ready':
        return 'bg-green-500';
      case 'served':
        return 'bg-gray-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getElapsedTime = (timestamp: Date) => {
    const minutes = Math.floor((Date.now() - timestamp.getTime()) / 60000);
    return `${minutes}m`;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 tech-gradient rounded-xl">
          <Utensils className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">QuickServe POS Features</h2>
          <p className="text-muted-foreground">Fast order entry, table management, and kitchen display</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="order-entry" className="flex items-center gap-2">
            <Utensils className="h-4 w-4" />
            Order Entry
          </TabsTrigger>
          <TabsTrigger value="table-management" className="flex items-center gap-2">
            <Grid3x3 className="h-4 w-4" />
            Table Management
          </TabsTrigger>
          <TabsTrigger value="kitchen-display" className="flex items-center gap-2">
            <Monitor className="h-4 w-4" />
            Kitchen Display
          </TabsTrigger>
        </TabsList>

        {/* Fast Order Entry */}
        <TabsContent value="order-entry" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Menu Items */}
            <div className="lg:col-span-2 space-y-4">
              <Card className="glass-morphism">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Utensils className="h-5 w-5" />
                    Quick Menu
                  </CardTitle>
                  <CardDescription>Tap items to add to order</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {menuItems.map((item, idx) => (
                      <Button
                        key={idx}
                        variant="outline"
                        className="h-24 flex flex-col items-center justify-center gap-2 hover:bg-primary/10"
                        onClick={() => handleQuickAdd(item)}
                      >
                        <span className="font-semibold">{item.name}</span>
                        <span className="text-sm text-muted-foreground">${item.price.toFixed(2)}</span>
                        <Badge variant="secondary" className="text-xs">{item.category}</Badge>
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Current Order */}
            <div className="space-y-4">
              <Card className="glass-morphism">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Current Order</span>
                    {selectedTable && (
                      <Badge variant="outline">{selectedTable.number}</Badge>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!selectedTable ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Grid3x3 className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>Select a table to start</p>
                    </div>
                  ) : orderItems.length === 0 ? (
                    <div className="text-center py-8 text-muted-foreground">
                      <Utensils className="h-12 w-12 mx-auto mb-2 opacity-50" />
                      <p>Add items to order</p>
                    </div>
                  ) : (
                    <>
                      <ScrollArea className="h-[300px]">
                        <div className="space-y-2">
                          {orderItems.map((item, idx) => (
                            <Card key={idx}>
                              <CardContent className="p-3">
                                <div className="flex items-center justify-between mb-2">
                                  <span className="font-medium">{item.name}</span>
                                  <span className="text-sm">x{item.quantity}</span>
                                </div>
                                <div className="flex items-center justify-between">
                                  <span className="text-sm text-muted-foreground">
                                    ${(item.price * item.quantity).toFixed(2)}
                                  </span>
                                  <Button
                                    variant="ghost"
                                    size="sm"
                                    onClick={() => setOrderItems(orderItems.filter((_, i) => i !== idx))}
                                  >
                                    Remove
                                  </Button>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </ScrollArea>

                      <Separator />

                      <div>
                        <Label>Special Instructions</Label>
                        <Textarea
                          placeholder="Add special instructions..."
                          value={specialInstructions}
                          onChange={(e) => setSpecialInstructions(e.target.value)}
                          className="mt-2"
                        />
                      </div>

                      <div className="text-right text-lg font-bold">
                        Total: ${orderItems.reduce((sum, item) => sum + (item.price * item.quantity), 0).toFixed(2)}
                      </div>

                      <Button
                        onClick={handleSendToKitchen}
                        className="w-full btn-modern btn-primary"
                      >
                        <ChefHat className="h-4 w-4 mr-2" />
                        Send to Kitchen
                      </Button>
                    </>
                  )}
                </CardContent>
              </Card>

              {/* Quick Table Selection */}
              <Card className="glass-morphism">
                <CardHeader>
                  <CardTitle className="text-sm">Quick Table Select</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-4 gap-2">
                    {tables.slice(0, 8).map((table) => (
                      <Button
                        key={table.id}
                        variant={selectedTable?.id === table.id ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => handleTableSelect(table)}
                        className="relative"
                      >
                        {table.number}
                        <span className={`absolute top-1 right-1 h-2 w-2 rounded-full ${getStatusColor(table.status)}`} />
                      </Button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        {/* Table Management */}
        <TabsContent value="table-management" className="space-y-6">
          <Card className="glass-morphism">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Grid3x3 className="h-5 w-5" />
                Floor Plan
              </CardTitle>
              <CardDescription>Visual table layout and status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {tables.map((table) => (
                  <Card
                    key={table.id}
                    className={`cursor-pointer transition-all hover:shadow-lg ${
                      selectedTable?.id === table.id ? 'ring-2 ring-primary' : ''
                    }`}
                    onClick={() => handleTableSelect(table)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <div className={`h-3 w-3 rounded-full ${getStatusColor(table.status)}`} />
                          <span className="font-bold text-lg">{table.number}</span>
                        </div>
                        <Badge variant={table.status === 'available' ? 'default' : 'secondary'}>
                          {table.status}
                        </Badge>
                      </div>

                      {table.status !== 'available' && (
                        <div className="space-y-1 text-sm">
                          {table.server && (
                            <div className="flex items-center gap-2 text-muted-foreground">
                              <Users className="h-3 w-3" />
                              <span>{table.server}</span>
                            </div>
                          )}
                          {table.guests && (
                            <div className="text-muted-foreground">
                              Guests: {table.guests}
                            </div>
                          )}
                          {table.orderTotal && (
                            <div className="font-semibold text-primary">
                              ${table.orderTotal.toFixed(2)}
                            </div>
                          )}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>

              <div className="mt-6 flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-green-500" />
                  <span>Available</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-500" />
                  <span>Occupied</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-yellow-500" />
                  <span>Reserved</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Kitchen Display */}
        <TabsContent value="kitchen-display" className="space-y-6">
          <Card className="glass-morphism">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Monitor className="h-5 w-5" />
                Kitchen Display System
              </CardTitle>
              <CardDescription>Order routing and preparation tracking</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {/* Pending Orders */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-3">
                    <AlertCircle className="h-5 w-5 text-orange-500" />
                    <h3 className="font-semibold">Pending</h3>
                    <Badge variant="secondary">
                      {kitchenOrders.filter(o => o.status === 'pending').length}
                    </Badge>
                  </div>
                  {kitchenOrders
                    .filter(order => order.status === 'pending')
                    .map(order => (
                      <Card key={order.id} className="border-orange-500/50">
                        <CardContent className="p-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <Badge variant="outline">{order.tableNumber}</Badge>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {getElapsedTime(order.timestamp)}
                            </div>
                          </div>
                          <div className="space-y-1">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="text-sm">
                                <span className="font-medium">{item.quantity}x {item.name}</span>
                                {item.specialInstructions && (
                                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Edit3 className="h-3 w-3" />
                                    {item.specialInstructions}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                          <Button
                            size="sm"
                            onClick={() => updateOrderStatus(order.id, 'preparing')}
                            className="w-full"
                          >
                            Start Preparing
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                </div>

                {/* Preparing Orders */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-3">
                    <ChefHat className="h-5 w-5 text-blue-500" />
                    <h3 className="font-semibold">Preparing</h3>
                    <Badge variant="secondary">
                      {kitchenOrders.filter(o => o.status === 'preparing').length}
                    </Badge>
                  </div>
                  {kitchenOrders
                    .filter(order => order.status === 'preparing')
                    .map(order => (
                      <Card key={order.id} className="border-blue-500/50">
                        <CardContent className="p-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <Badge variant="outline">{order.tableNumber}</Badge>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {getElapsedTime(order.timestamp)}
                            </div>
                          </div>
                          <div className="space-y-1">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="text-sm">
                                <span className="font-medium">{item.quantity}x {item.name}</span>
                                {item.specialInstructions && (
                                  <div className="text-xs text-muted-foreground flex items-center gap-1">
                                    <Edit3 className="h-3 w-3" />
                                    {item.specialInstructions}
                                  </div>
                                )}
                              </div>
                            ))}
                          </div>
                          <Button
                            size="sm"
                            onClick={() => updateOrderStatus(order.id, 'ready')}
                            className="w-full"
                            variant="default"
                          >
                            Mark Ready
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                </div>

                {/* Ready Orders */}
                <div className="space-y-3">
                  <div className="flex items-center gap-2 mb-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <h3 className="font-semibold">Ready</h3>
                    <Badge variant="secondary">
                      {kitchenOrders.filter(o => o.status === 'ready').length}
                    </Badge>
                  </div>
                  {kitchenOrders
                    .filter(order => order.status === 'ready')
                    .map(order => (
                      <Card key={order.id} className="border-green-500/50">
                        <CardContent className="p-4 space-y-2">
                          <div className="flex items-center justify-between">
                            <Badge variant="outline">{order.tableNumber}</Badge>
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Clock className="h-3 w-3" />
                              {getElapsedTime(order.timestamp)}
                            </div>
                          </div>
                          <div className="space-y-1">
                            {order.items.map((item, idx) => (
                              <div key={idx} className="text-sm">
                                <span className="font-medium">{item.quantity}x {item.name}</span>
                              </div>
                            ))}
                          </div>
                          <div className="text-xs text-muted-foreground">
                            Server: {order.server}
                          </div>
                          <Button
                            size="sm"
                            onClick={() => updateOrderStatus(order.id, 'served')}
                            className="w-full"
                            variant="outline"
                          >
                            Mark Served
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
