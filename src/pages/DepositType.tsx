import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Banknote, FileText, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function DepositType() {
  const navigate = useNavigate();

  const depositTypes = [
    { name: 'Cash', icon: Banknote },
    { name: 'Check', icon: FileText }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary p-8">
      <div className="max-w-4xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate('/transaction-options')}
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
            Deposit
          </h1>
          <p className="text-lg text-muted-foreground">
            Select deposit type
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-6 max-w-2xl mx-auto">
          {depositTypes.map((type, index) => {
            const Icon = type.icon;
            return (
              <motion.div
                key={type.name}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className="p-12 hover:shadow-xl transition-all duration-300 cursor-pointer h-48 flex flex-col items-center justify-center"
                  onClick={() => navigate('/account-number')}
                >
                  <Icon className="w-16 h-16 mb-4 text-teller" />
                  <h2 className="text-2xl font-semibold text-foreground">
                    {type.name}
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
