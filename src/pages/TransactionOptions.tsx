import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Wallet, HandCoins, FileText, Banknote, ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function TransactionOptions() {
  const navigate = useNavigate();

  const transactionOptions = [
    { name: 'Deposit', icon: Wallet, path: '/deposit-type' },
    { name: 'Withdraw', icon: HandCoins, path: '/withdraw' },
    { name: 'Encash Check', icon: FileText, path: '/encash-check' },
    { name: 'Pay Bills', icon: Banknote, path: '/pay-bills' }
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
            Cash or Check Transaction
          </h1>
          <p className="text-lg text-muted-foreground">
            Please select your transaction type
          </p>
        </motion.div>

        <div className="grid grid-cols-2 gap-6">
          {transactionOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <motion.div
                key={option.name}
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card
                  className="p-8 hover:shadow-xl transition-all duration-300 cursor-pointer h-40 flex flex-col items-center justify-center"
                  onClick={() => navigate(option.path)}
                >
                  <Icon className="w-12 h-12 mb-4 text-teller" />
                  <h2 className="text-xl font-semibold text-foreground">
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
