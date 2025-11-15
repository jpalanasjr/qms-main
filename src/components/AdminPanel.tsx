import { Counter, QueueTicket, ServiceType } from '@/types/queue';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { SkipForward, Power, PowerOff } from 'lucide-react';
import { ScrollArea } from '@/components/ui/scroll-area';

interface AdminPanelProps {
  counters: Counter[];
  waitingQueues: Record<ServiceType, QueueTicket[]>;
  onCallNext: (counterId: number) => void;
  onToggleCounter: (counterId: number) => void;
}

export default function AdminPanel({ 
  counters, 
  waitingQueues, 
  onCallNext, 
  onToggleCounter 
}: AdminPanelProps) {
  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Admin Control Panel</h1>
          <p className="text-muted-foreground">Manage queue counters and service flow</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {counters.map(counter => {
            const waitingInQueue = waitingQueues[counter.serviceType] || [];
            const isActive = counter.status === 'active';
            
            return (
              <Card key={counter.id} className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-foreground">
                      Counter {counter.id}
                    </h3>
                    <p className="text-sm text-muted-foreground capitalize">
                      {counter.serviceType.replace('-', ' ')}
                    </p>
                  </div>
                  <Button
                    variant={isActive ? "destructive" : "default"}
                    size="sm"
                    onClick={() => onToggleCounter(counter.id)}
                  >
                    {isActive ? (
                      <>
                        <PowerOff className="w-4 h-4 mr-2" />
                        Close
                      </>
                    ) : (
                      <>
                        <Power className="w-4 h-4 mr-2" />
                        Open
                      </>
                    )}
                  </Button>
                </div>

                {isActive ? (
                  <>
                    <div className="bg-secondary rounded-lg p-4 mb-4">
                      <p className="text-sm text-muted-foreground mb-1">Currently Serving</p>
                      {counter.currentTicket ? (
                        <p className="text-3xl font-bold text-primary">
                          {counter.currentTicket.ticketNumber}
                        </p>
                      ) : (
                        <p className="text-xl text-muted-foreground">No ticket</p>
                      )}
                    </div>

                    <Button
                      onClick={() => onCallNext(counter.id)}
                      disabled={waitingInQueue.length === 0}
                      className="w-full mb-4"
                    >
                      <SkipForward className="w-4 h-4 mr-2" />
                      Call Next ({waitingInQueue.length} waiting)
                    </Button>

                    <div>
                      <p className="text-sm font-semibold text-foreground mb-2">Waiting Queue</p>
                      <ScrollArea className="h-40">
                        <div className="space-y-2">
                          {waitingInQueue.slice(0, 10).map((ticket) => (
                            <div
                              key={ticket.id}
                              className="flex items-center justify-between p-2 bg-secondary rounded text-sm"
                            >
                              <span className="font-semibold">{ticket.ticketNumber}</span>
                              <Badge variant="outline">
                                {new Date(ticket.timestamp).toLocaleTimeString()}
                              </Badge>
                            </div>
                          ))}
                          {waitingInQueue.length === 0 && (
                            <p className="text-sm text-muted-foreground text-center py-4">
                              No tickets waiting
                            </p>
                          )}
                        </div>
                      </ScrollArea>
                    </div>
                  </>
                ) : (
                  <div className="text-center py-8">
                    <p className="text-muted-foreground">Counter is closed</p>
                  </div>
                )}
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}
