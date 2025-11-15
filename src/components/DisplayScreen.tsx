import { Counter, ServiceType } from '@/types/queue';
import { Card } from '@/components/ui/card';
import { Building2, CreditCard, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface DisplayScreenProps {
  counters: Counter[];
}

const serviceConfig: Record<ServiceType, { icon: typeof Building2; label: string; color: string }> = {
  teller: { icon: CreditCard, label: 'Teller', color: 'bg-teller' },
  loans: { icon: Building2, label: 'Loans', color: 'bg-loans' },
  'customer-service': { icon: Users, label: 'Customer Service', color: 'bg-customer-service' }
};

export default function DisplayScreen({ counters }: DisplayScreenProps) {
  const activeCounters = counters.filter(c => c.status === 'active');

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-foreground mb-2">BDO Queue Management</h1>
          <p className="text-xl text-muted-foreground">Now Serving</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {activeCounters.map(counter => {
            const config = serviceConfig[counter.serviceType];
            const Icon = config.icon;
            
            return (
              <Card 
                key={counter.id} 
                className="relative overflow-hidden border-2 shadow-lg hover:shadow-xl transition-all duration-300"
                style={{ boxShadow: 'var(--shadow-card)' }}
              >
                <div className={`absolute top-0 left-0 right-0 h-2 ${config.color}`} />
                
                <div className="p-8">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-3 rounded-lg ${config.color}`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-sm text-muted-foreground">Counter {counter.id}</p>
                      <p className="font-semibold text-foreground">{config.label}</p>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {counter.currentTicket ? (
                      <motion.div
                        key={counter.currentTicket.ticketNumber}
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.8, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="text-center"
                      >
                        <p className="text-sm text-muted-foreground mb-2">Now Serving</p>
                        <p className="text-6xl font-bold text-primary">
                          {counter.currentTicket.ticketNumber}
                        </p>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="waiting"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center"
                      >
                        <p className="text-2xl text-muted-foreground">Waiting...</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Card>
            );
          })}
        </div>

        {activeCounters.length === 0 && (
          <Card className="p-12 text-center">
            <p className="text-2xl text-muted-foreground">No active counters at the moment</p>
          </Card>
        )}
      </div>
    </div>
  );
}
