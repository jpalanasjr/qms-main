import { useState } from 'react';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Delete } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useToast } from '@/hooks/use-toast';

export default function AccountNumber() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [accountNumber, setAccountNumber] = useState('');

  const handleNumberClick = (num: string) => {
    if (accountNumber.length < 12) {
      setAccountNumber(accountNumber + num);
    }
  };

  const handleDelete = () => {
    setAccountNumber(accountNumber.slice(0, -1));
  };

  const handleClear = () => {
    setAccountNumber('');
  };

  const handleSubmit = () => {
    if (accountNumber.length < 8) {
      toast({
        title: "Invalid Account Number",
        description: "Please enter at least 8 digits",
        variant: "destructive"
      });
      return;
    }
    
    toast({
      title: "Account Number Confirmed",
      description: `Processing transaction for account: ${accountNumber}`,
    });
    
    // Here you would typically proceed to next step
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  const numbers = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary p-8">
      <div className="max-w-2xl mx-auto">
        <Button
          variant="ghost"
          onClick={() => navigate('/deposit-type')}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold text-foreground mb-3">
            Enter Account Number
          </h1>
          <p className="text-lg text-muted-foreground">
            Please enter your account number
          </p>
        </motion.div>

        {/* Account Number Display */}
        <Card className="p-8 mb-8">
          <div className="text-center">
            <div className="text-4xl font-mono font-bold text-foreground min-h-[60px] flex items-center justify-center tracking-wider">
              {accountNumber || '_ _ _ _ _ _ _ _ _ _'}
            </div>
          </div>
        </Card>

        {/* Number Pad */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {numbers.map((num, index) => (
            <motion.div
              key={num}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: index * 0.03 }}
            >
              <Button
                variant="outline"
                className="w-full h-20 text-2xl font-semibold hover:bg-teller hover:text-white transition-colors"
                onClick={() => handleNumberClick(num)}
              >
                {num}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-3 gap-4">
          <Button
            variant="outline"
            className="h-16 text-lg"
            onClick={handleClear}
          >
            Clear
          </Button>
          <Button
            variant="outline"
            className="h-16 text-lg"
            onClick={handleDelete}
          >
            <Delete className="w-5 h-5 mr-2" />
            Delete
          </Button>
          <Button
            className="h-16 text-lg bg-teller hover:bg-teller/90 text-white"
            onClick={handleSubmit}
          >
            Confirm
          </Button>
        </div>
      </div>
    </div>
  );
}
