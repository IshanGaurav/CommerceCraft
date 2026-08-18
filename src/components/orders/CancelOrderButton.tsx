'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { cancelOrder } from '@/actions/order-actions';
import { Loader2, XCircle } from 'lucide-react';
import { toast } from 'sonner';

interface CancelOrderButtonProps {
  orderId: string;
  status: string;
}

export function CancelOrderButton({ orderId, status }: CancelOrderButtonProps) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // Only allow cancellation if PENDING or PROCESSING
  if (status !== 'PENDING' && status !== 'PROCESSING') {
    return null;
  }

  const handleCancel = async () => {
    if (!confirm('Are you sure you want to cancel this order? This action cannot be undone.')) {
      return;
    }

    setIsLoading(true);
    const res = await cancelOrder(orderId);
    
    if (res.success) {
      toast?.success?.('Order successfully cancelled');
      router.refresh();
    } else {
      toast?.error?.(res.error || 'Failed to cancel order');
    }
    setIsLoading(false);
  };

  return (
    <button
      onClick={handleCancel}
      disabled={isLoading}
      className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 dark:bg-red-900/10 dark:hover:bg-red-900/20 rounded-lg transition-colors disabled:opacity-50"
    >
      {isLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <XCircle className="h-4 w-4" />}
      Cancel Order
    </button>
  );
}
