import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { UserPlus, Users, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export default function Assistance() {
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleServiceSelect = (serviceName: string) => {
    toast({
      title: "Service Selected",
      description: `Processing: ${serviceName}`,
    });
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  const assistanceOptions = [
    { name: 'Open an Account', icon: UserPlus },
    { name: 'Talk to a Teller', icon: Users }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary p-8">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate('/')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-foreground mb-3">
            Assistance for Other Services
          </h1>
          <p className="text-lg text-muted-foreground">
            How can we help you today?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 max-w-2xl mx-auto">
          {assistanceOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={option.name}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className="p-12 hover:shadow-xl transition-all duration-300 cursor-pointer flex items-center gap-6"
                  onClick={() => handleServiceSelect(option.name)}
                >
                  <Icon className="w-16 h-16 text-customer-service" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    {option.name}
                  </h2>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
