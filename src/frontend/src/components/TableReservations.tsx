import { useState } from 'react';
import { Calendar, Clock, Users, Phone, Mail, CheckCircle, XCircle, AlertCircle, Plus, Search, Filter } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';

interface Reservation {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  partySize: number;
  date: string;
  time: string;
  status: 'pending' | 'confirmed' | 'seated' | 'completed' | 'cancelled' | 'no-show';
  tableNumber?: string;
  specialRequests?: string;
  createdAt: string;
}

interface WaitlistEntry {
  id: string;
  customerName: string;
  customerPhone: string;
  partySize: number;
  estimatedWait: number;
  status: 'waiting' | 'notified' | 'seated' | 'cancelled';
  addedAt: string;
}

export default function TableReservations() {
  const [reservations, setReservations] = useState<Reservation[]>([
    {
      id: '1',
      customerName: 'John Smith',
      customerEmail: 'john@example.com',
      customerPhone: '555-0123',
      partySize: 4,
      date: new Date().toISOString().split('T')[0],
      time: '19:00',
      status: 'confirmed',
      tableNumber: 'T12',
      specialRequests: 'Window seat preferred',
      createdAt: new Date().toISOString()
    },
    {
      id: '2',
      customerName: 'Sarah Johnson',
      customerEmail: 'sarah@example.com',
      customerPhone: '555-0456',
      partySize: 2,
      date: new Date().toISOString().split('T')[0],
      time: '20:00',
      status: 'pending',
      createdAt: new Date().toISOString()
    }
  ]);

  const [waitlist, setWaitlist] = useState<WaitlistEntry[]>([
    {
      id: '1',
      customerName: 'Mike Davis',
      customerPhone: '555-0789',
      partySize: 3,
      estimatedWait: 25,
      status: 'waiting',
      addedAt: new Date().toISOString()
    }
  ]);

  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showNewReservation, setShowNewReservation] = useState(false);
  const [showWaitlistDialog, setShowWaitlistDialog] = useState(false);

  const [newReservation, setNewReservation] = useState({
    customerName: '',
    customerEmail: '',
    customerPhone: '',
    partySize: 2,
    date: new Date().toISOString().split('T')[0],
    time: '19:00',
    specialRequests: ''
  });

  const [newWaitlistEntry, setNewWaitlistEntry] = useState({
    customerName: '',
    customerPhone: '',
    partySize: 2,
    estimatedWait: 30
  });

  const filteredReservations = reservations.filter(res => {
    const matchesSearch = res.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         res.customerPhone.includes(searchQuery) ||
                         res.customerEmail.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || res.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateReservation = () => {
    if (!newReservation.customerName || !newReservation.customerPhone) {
      toast.error('Please fill in required fields');
      return;
    }

    const reservation: Reservation = {
      id: Date.now().toString(),
      ...newReservation,
      status: 'pending',
      createdAt: new Date().toISOString()
    };

    setReservations([...reservations, reservation]);
    setShowNewReservation(false);
    setNewReservation({
      customerName: '',
      customerEmail: '',
      customerPhone: '',
      partySize: 2,
      date: new Date().toISOString().split('T')[0],
      time: '19:00',
      specialRequests: ''
    });
    toast.success('Reservation created successfully');
  };

  const handleAddToWaitlist = () => {
    if (!newWaitlistEntry.customerName || !newWaitlistEntry.customerPhone) {
      toast.error('Please fill in required fields');
      return;
    }

    const entry: WaitlistEntry = {
      id: Date.now().toString(),
      ...newWaitlistEntry,
      status: 'waiting',
      addedAt: new Date().toISOString()
    };

    setWaitlist([...waitlist, entry]);
    setShowWaitlistDialog(false);
    setNewWaitlistEntry({
      customerName: '',
      customerPhone: '',
      partySize: 2,
      estimatedWait: 30
    });
    toast.success('Added to waitlist');
  };

  const updateReservationStatus = (id: string, status: Reservation['status'], tableNumber?: string) => {
    setReservations(reservations.map(res =>
      res.id === id ? { ...res, status, tableNumber: tableNumber || res.tableNumber } : res
    ));
    toast.success(`Reservation ${status}`);
  };

  const updateWaitlistStatus = (id: string, status: WaitlistEntry['status']) => {
    setWaitlist(waitlist.map(entry =>
      entry.id === id ? { ...entry, status } : entry
    ));
    toast.success(`Waitlist entry ${status}`);
  };

  const getStatusBadge = (status: Reservation['status']) => {
    const variants: Record<Reservation['status'], { variant: any; icon: any }> = {
      pending: { variant: 'secondary', icon: AlertCircle },
      confirmed: { variant: 'default', icon: CheckCircle },
      seated: { variant: 'default', icon: CheckCircle },
      completed: { variant: 'outline', icon: CheckCircle },
      cancelled: { variant: 'destructive', icon: XCircle },
      'no-show': { variant: 'destructive', icon: XCircle }
    };
    const { variant, icon: Icon } = variants[status];
    return (
      <Badge variant={variant} className="gap-1">
        <Icon className="h-3 w-3" />
        {status}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 tech-gradient rounded-xl">
          <Calendar className="h-6 w-6 text-white" />
        </div>
        <div>
          <h2 className="text-2xl font-bold">Table Reservations</h2>
          <p className="text-muted-foreground">Manage reservations, waitlist, and table assignments</p>
        </div>
      </div>

      <Tabs defaultValue="reservations" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="reservations">Reservations</TabsTrigger>
          <TabsTrigger value="waitlist">Waitlist</TabsTrigger>
        </TabsList>

        <TabsContent value="reservations" className="space-y-4">
          <Card className="glass-morphism">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Reservation Management</CardTitle>
                  <CardDescription>View and manage table reservations</CardDescription>
                </div>
                <Dialog open={showNewReservation} onOpenChange={setShowNewReservation}>
                  <DialogTrigger asChild>
                    <Button className="btn-modern btn-primary">
                      <Plus className="h-4 w-4 mr-2" />
                      New Reservation
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Create Reservation</DialogTitle>
                      <DialogDescription>Add a new table reservation</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Customer Name *</Label>
                        <Input
                          value={newReservation.customerName}
                          onChange={(e) => setNewReservation({ ...newReservation, customerName: e.target.value })}
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <Label>Phone Number *</Label>
                        <Input
                          value={newReservation.customerPhone}
                          onChange={(e) => setNewReservation({ ...newReservation, customerPhone: e.target.value })}
                          placeholder="555-0123"
                        />
                      </div>
                      <div>
                        <Label>Email</Label>
                        <Input
                          type="email"
                          value={newReservation.customerEmail}
                          onChange={(e) => setNewReservation({ ...newReservation, customerEmail: e.target.value })}
                          placeholder="john@example.com"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label>Party Size</Label>
                          <Input
                            type="number"
                            min="1"
                            value={newReservation.partySize}
                            onChange={(e) => setNewReservation({ ...newReservation, partySize: parseInt(e.target.value) })}
                          />
                        </div>
                        <div>
                          <Label>Date</Label>
                          <Input
                            type="date"
                            value={newReservation.date}
                            onChange={(e) => setNewReservation({ ...newReservation, date: e.target.value })}
                          />
                        </div>
                      </div>
                      <div>
                        <Label>Time</Label>
                        <Input
                          type="time"
                          value={newReservation.time}
                          onChange={(e) => setNewReservation({ ...newReservation, time: e.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Special Requests</Label>
                        <Textarea
                          value={newReservation.specialRequests}
                          onChange={(e) => setNewReservation({ ...newReservation, specialRequests: e.target.value })}
                          placeholder="Any special requirements..."
                          rows={3}
                        />
                      </div>
                      <Button onClick={handleCreateReservation} className="w-full">
                        Create Reservation
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex gap-4">
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by name, phone, or email..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                    <SelectItem value="confirmed">Confirmed</SelectItem>
                    <SelectItem value="seated">Seated</SelectItem>
                    <SelectItem value="completed">Completed</SelectItem>
                    <SelectItem value="cancelled">Cancelled</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <ScrollArea className="h-[500px]">
                {filteredReservations.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Calendar className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p>No reservations found</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredReservations.map(reservation => (
                      <Card key={reservation.id}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="font-semibold">{reservation.customerName}</h4>
                                {getStatusBadge(reservation.status)}
                              </div>
                              <div className="space-y-1 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                  <Users className="h-3 w-3" />
                                  <span>{reservation.partySize} guests</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Calendar className="h-3 w-3" />
                                  <span>{reservation.date} at {reservation.time}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Phone className="h-3 w-3" />
                                  <span>{reservation.customerPhone}</span>
                                </div>
                                {reservation.customerEmail && (
                                  <div className="flex items-center gap-2">
                                    <Mail className="h-3 w-3" />
                                    <span>{reservation.customerEmail}</span>
                                  </div>
                                )}
                                {reservation.tableNumber && (
                                  <Badge variant="outline" className="mt-1">
                                    Table {reservation.tableNumber}
                                  </Badge>
                                )}
                              </div>
                              {reservation.specialRequests && (
                                <div className="mt-2 p-2 bg-muted/50 rounded text-xs">
                                  <strong>Special Requests:</strong> {reservation.specialRequests}
                                </div>
                              )}
                            </div>
                          </div>

                          <div className="flex gap-2 flex-wrap">
                            {reservation.status === 'pending' && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => updateReservationStatus(reservation.id, 'confirmed')}
                                >
                                  Confirm
                                </Button>
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => updateReservationStatus(reservation.id, 'cancelled')}
                                >
                                  Cancel
                                </Button>
                              </>
                            )}
                            {reservation.status === 'confirmed' && (
                              <>
                                <Button
                                  size="sm"
                                  onClick={() => {
                                    const table = prompt('Enter table number:');
                                    if (table) updateReservationStatus(reservation.id, 'seated', table);
                                  }}
                                >
                                  Seat Guest
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => updateReservationStatus(reservation.id, 'no-show')}
                                >
                                  No Show
                                </Button>
                              </>
                            )}
                            {reservation.status === 'seated' && (
                              <Button
                                size="sm"
                                onClick={() => updateReservationStatus(reservation.id, 'completed')}
                              >
                                Complete
                              </Button>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="waitlist" className="space-y-4">
          <Card className="glass-morphism">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>Waitlist Management</CardTitle>
                  <CardDescription>Manage walk-in customers waiting for tables</CardDescription>
                </div>
                <Dialog open={showWaitlistDialog} onOpenChange={setShowWaitlistDialog}>
                  <DialogTrigger asChild>
                    <Button className="btn-modern btn-primary">
                      <Plus className="h-4 w-4 mr-2" />
                      Add to Waitlist
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>Add to Waitlist</DialogTitle>
                      <DialogDescription>Add a walk-in customer to the waitlist</DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                      <div>
                        <Label>Customer Name *</Label>
                        <Input
                          value={newWaitlistEntry.customerName}
                          onChange={(e) => setNewWaitlistEntry({ ...newWaitlistEntry, customerName: e.target.value })}
                          placeholder="John Smith"
                        />
                      </div>
                      <div>
                        <Label>Phone Number *</Label>
                        <Input
                          value={newWaitlistEntry.customerPhone}
                          onChange={(e) => setNewWaitlistEntry({ ...newWaitlistEntry, customerPhone: e.target.value })}
                          placeholder="555-0123"
                        />
                      </div>
                      <div>
                        <Label>Party Size</Label>
                        <Input
                          type="number"
                          min="1"
                          value={newWaitlistEntry.partySize}
                          onChange={(e) => setNewWaitlistEntry({ ...newWaitlistEntry, partySize: parseInt(e.target.value) })}
                        />
                      </div>
                      <div>
                        <Label>Estimated Wait (minutes)</Label>
                        <Input
                          type="number"
                          min="5"
                          step="5"
                          value={newWaitlistEntry.estimatedWait}
                          onChange={(e) => setNewWaitlistEntry({ ...newWaitlistEntry, estimatedWait: parseInt(e.target.value) })}
                        />
                      </div>
                      <Button onClick={handleAddToWaitlist} className="w-full">
                        Add to Waitlist
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-[500px]">
                {waitlist.length === 0 ? (
                  <div className="text-center py-12 text-muted-foreground">
                    <Clock className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p>No customers on waitlist</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {waitlist.map((entry, index) => (
                      <Card key={entry.id}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Badge variant="outline" className="font-mono">
                                  #{index + 1}
                                </Badge>
                                <h4 className="font-semibold">{entry.customerName}</h4>
                                <Badge variant={entry.status === 'waiting' ? 'default' : 'secondary'}>
                                  {entry.status}
                                </Badge>
                              </div>
                              <div className="space-y-1 text-sm text-muted-foreground">
                                <div className="flex items-center gap-2">
                                  <Users className="h-3 w-3" />
                                  <span>{entry.partySize} guests</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Phone className="h-3 w-3" />
                                  <span>{entry.customerPhone}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Clock className="h-3 w-3" />
                                  <span>Est. wait: {entry.estimatedWait} min</span>
                                </div>
                              </div>
                            </div>
                          </div>

                          {entry.status === 'waiting' && (
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                onClick={() => updateWaitlistStatus(entry.id, 'notified')}
                              >
                                Notify Customer
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => updateWaitlistStatus(entry.id, 'seated')}
                              >
                                Seat Now
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => updateWaitlistStatus(entry.id, 'cancelled')}
                              >
                                Remove
                              </Button>
                            </div>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
