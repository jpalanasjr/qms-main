import { useState, useEffect } from 'react';
import { Counter, QueueTicket, ServiceType } from '@/types/queue';
import DisplayScreen from '@/components/DisplayScreen';
import TicketSelection from '@/components/TicketSelection';
import AdminPanel from '@/components/AdminPanel';
import { Button } from '@/components/ui/button';
import { Monitor, Ticket, Settings } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { motion } from 'framer-motion';

type ViewMode = 'display' | 'ticket' | 'admin';

const Index = () => {
  const { toast } = useToast();
  const [viewMode, setViewMode] = useState<ViewMode>('ticket');
  const [counters, setCounters] = useState<Counter[]>([
    { id: 1, serviceType: 'teller', currentTicket: null, status: 'active' },
    { id: 2, serviceType: 'teller', currentTicket: null, status: 'active' },
    { id: 3, serviceType: 'loans', currentTicket: null, status: 'active' },
    { id: 4, serviceType: 'customer-service', currentTicket: null, status: 'active' },
  ]);
  
  const [queues, setQueues] = useState<Record<ServiceType, QueueTicket[]>>({
    teller: [],
    loans: [],
    'customer-service': []
  });

  const [ticketCounter, setTicketCounter] = useState({
    teller: 1,
    loans: 1,
    'customer-service': 1
  });

  const generateTicket = (serviceType: ServiceType): QueueTicket => {
    const prefix = serviceType === 'teller' ? 'T' : serviceType === 'loans' ? 'L' : 'C';
    const number = ticketCounter[serviceType].toString().padStart(3, '0');
    
    setTicketCounter(prev => ({
      ...prev,
      [serviceType]: prev[serviceType] + 1
    }));

    return {
      id: `${serviceType}-${Date.now()}`,
      ticketNumber: `${prefix}${number}`,
      serviceType,
      timestamp: new Date(),
      status: 'waiting'
    };
  };

  const handleSelectService = (serviceType: ServiceType) => {
    const newTicket = generateTicket(serviceType);
    
    setQueues(prev => ({
      ...prev,
      [serviceType]: [...prev[serviceType], newTicket]
    }));

    toast({
      title: "Ticket Generated",
      description: `Your ticket number is ${newTicket.ticketNumber}`,
      duration: 5000,
    });
  };

  const handleCallNext = (counterId: number) => {
    const counter = counters.find(c => c.id === counterId);
    if (!counter) return;

    const waitingTickets = queues[counter.serviceType];
    if (waitingTickets.length === 0) {
      toast({
        title: "No Tickets",
        description: "No customers waiting in queue",
        variant: "destructive"
      });
      return;
    }

    const nextTicket = waitingTickets[0];
    nextTicket.status = 'serving';
    nextTicket.counter = counterId;

    setCounters(prev => prev.map(c => 
      c.id === counterId 
        ? { ...c, currentTicket: nextTicket }
        : c
    ));

    setQueues(prev => ({
      ...prev,
      [counter.serviceType]: prev[counter.serviceType].slice(1)
    }));

    toast({
      title: "Next Customer",
      description: `Now serving ${nextTicket.ticketNumber} at Counter ${counterId}`,
    });
  };

  const handleToggleCounter = (counterId: number) => {
    setCounters(prev => prev.map(c =>
      c.id === counterId
        ? { ...c, status: c.status === 'active' ? 'inactive' : 'active' }
        : c
    ));
  };

  const waitingCounts: Record<ServiceType, number> = {
    teller: queues.teller.length,
    loans: queues.loans.length,
    'customer-service': queues['customer-service'].length
  };

  return (
    <div className="relative min-h-screen">
      {/* Navigation */}
      <motion.div 
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-4 right-4 z-50 flex gap-2"
      >
        <Button
          variant={viewMode === 'display' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setViewMode('display')}
        >
          <Monitor className="w-4 h-4 mr-2" />
          Display
        </Button>
        <Button
          variant={viewMode === 'ticket' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setViewMode('ticket')}
        >
          <Ticket className="w-4 h-4 mr-2" />
          Get Ticket
        </Button>
        <Button
          variant={viewMode === 'admin' ? 'default' : 'outline'}
          size="sm"
          onClick={() => setViewMode('admin')}
        >
          <Settings className="w-4 h-4 mr-2" />
          Admin
        </Button>
      </motion.div>

      {/* Content */}
      {viewMode === 'display' && <DisplayScreen counters={counters} />}
      {viewMode === 'ticket' && (
        <TicketSelection 
          onSelectService={handleSelectService}
          waitingCounts={waitingCounts}
        />
      )}
      {viewMode === 'admin' && (
        <AdminPanel
          counters={counters}
          waitingQueues={queues}
          onCallNext={handleCallNext}
          onToggleCounter={handleToggleCounter}
        />
      )}
    </div>
  );
};

export default Index;
