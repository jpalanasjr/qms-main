import { ServiceType } from '@/types/queue';
import { Card } from '@/components/ui/card';
import { CreditCard, Camera, Clock, Users } from 'lucide-react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface TicketSelectionProps {
  onSelectService: (service: ServiceType) => void;
  waitingCounts: Record<ServiceType, number>;
}

export default function TicketSelection({ onSelectService, waitingCounts }: TicketSelectionProps) {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary p-8 flex items-center justify-center">
      <div className="max-w-7xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 min-h-[600px]">
          {/* Left Section */}
          <motion.div
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex flex-col justify-center"
          >
            <h1 className="text-4xl font-bold text-foreground mb-6">
              Welcome to Your Banking PH
            </h1>
            <p className="text-lg text-muted-foreground">
              Please let us know how we can help you?
            </p>
          </motion.div>

          {/* Middle Section */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex items-center justify-center"
          >
            <Card 
              className="p-6 hover:shadow-xl transition-all duration-300 cursor-pointer w-full flex items-center justify-center"
              onClick={() => navigate('/transaction-options')}
            >
              <div className="text-center">
                <CreditCard className="w-12 h-12 mx-auto mb-3 text-teller" />
                <h2 className="text-xl font-semibold text-foreground">
                  Start a Cash or Check transaction
                </h2>
              </div>
            </Card>
          </motion.div>

          {/* Right Section */}
          <motion.div
            initial={{ x: 20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col justify-center gap-4"
          >
            <Card 
              className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => navigate('/qr-scanner')}
            >
              <div className="flex items-center gap-3">
                <Camera className="w-5 h-5 text-foreground" />
                <h3 className="text-lg font-semibold text-foreground">Scan QR</h3>
              </div>
            </Card>
            
            <Card 
              className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => navigate('/priority-lane')}
            >
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-foreground" />
                <h3 className="text-lg font-semibold text-foreground">Access Priority Lane</h3>
              </div>
            </Card>
            
            <Card 
              className="p-6 hover:shadow-lg transition-all duration-300 cursor-pointer"
              onClick={() => navigate('/assistance')}
            >
              <div className="flex items-center gap-3">
                <Users className="w-5 h-5 text-foreground" />
                <h3 className="text-lg font-semibold text-foreground">Assistance for other services</h3>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
