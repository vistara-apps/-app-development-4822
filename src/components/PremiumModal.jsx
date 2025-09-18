import React, { useState } from 'react';
import { X, Crown, Check, Loader } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const PremiumModal = ({ onClose }) => {
  const [isPaying, setIsPaying] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const { createSession } = usePaymentContext();

  const features = [
    'Advanced filters (accessibility, cleanliness score)',
    'Offline maps for downloaded areas',
    'Priority customer support',
    'Ad-free experience',
    'Beta access to new features'
  ];

  const handleUpgrade = async () => {
    setIsPaying(true);
    try {
      await createSession();
      setPaymentSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    } finally {
      setIsPaying(false);
    }
  };

  if (paymentSuccess) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
        <div className="bg-surface rounded-xl p-8 w-full max-w-md text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-600" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-2">Welcome to Premium!</h2>
          <p className="text-text-secondary">
            Your premium features are now active. Enjoy the enhanced Louvre experience!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-xl p-6 w-full max-w-md">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <Crown className="w-6 h-6 text-yellow-500" />
            <h2 className="text-xl font-bold text-text-primary">Upgrade to Premium</h2>
          </div>
          <button
            onClick={onClose}
            className="text-text-secondary hover:text-text-primary transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="mb-6">
          <div className="text-center mb-4">
            <span className="text-3xl font-bold text-primary">$0.001</span>
            <span className="text-text-secondary ml-2">one-time</span>
          </div>
          <p className="text-sm text-text-secondary text-center mb-6">
            Unlock premium features and support the community
          </p>

          <div className="space-y-3">
            {features.map((feature, index) => (
              <div key={index} className="flex items-center gap-3">
                <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                <span className="text-sm text-text-primary">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 border border-gray-300 text-text-secondary rounded-lg hover:bg-gray-50 transition-colors"
          >
            Maybe Later
          </button>
          <button
            onClick={handleUpgrade}
            disabled={isPaying}
            className="flex-1 py-3 px-4 bg-gradient-to-r from-accent to-primary text-white rounded-lg hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity flex items-center justify-center gap-2"
          >
            {isPaying ? (
              <>
                <Loader className="w-4 h-4 animate-spin" />
                Processing...
              </>
            ) : (
              <>
                <Crown className="w-4 h-4" />
                Upgrade Now
              </>
            )}
          </button>
        </div>

        <p className="text-xs text-text-secondary text-center mt-4">
          Secure payment powered by Web3. Your wallet will be prompted for confirmation.
        </p>
      </div>
    </div>
  );
};

export default PremiumModal;