import { CheckCircle2, Package, Truck, Home, XCircle } from 'lucide-react';

interface StatusTimelineProps {
  status: string;
}

export function StatusTimeline({ status }: StatusTimelineProps) {
  if (status === 'CANCELLED') {
    return (
      <div className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-900/50 rounded-xl p-6 text-center">
        <XCircle className="mx-auto h-12 w-12 text-red-500 mb-3" />
        <h3 className="text-lg font-bold text-red-700 dark:text-red-400">Order Cancelled</h3>
        <p className="text-red-600 dark:text-red-500/80 mt-1 text-sm">
          This order has been cancelled and will not be fulfilled.
        </p>
      </div>
    );
  }

  const steps = [
    { id: 'PENDING', label: 'Order Placed', icon: Package },
    { id: 'PROCESSING', label: 'Processing', icon: CheckCircle2 },
    { id: 'SHIPPED', label: 'Shipped', icon: Truck },
    { id: 'DELIVERED', label: 'Delivered', icon: Home },
  ];

  const currentStepIndex = steps.findIndex(s => s.id === status);
  // Default to PENDING if unknown
  const activeIndex = currentStepIndex === -1 ? 0 : currentStepIndex;

  return (
    <div className="py-8">
      <div className="relative">
        {/* Progress Bar Background */}
        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-full h-1 bg-gray-200 dark:bg-gray-800 rounded-full" />
        
        {/* Active Progress Bar */}
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-blue-600 rounded-full transition-all duration-500" 
          style={{ width: `${(activeIndex / (steps.length - 1)) * 100}%` }}
        />

        {/* Steps */}
        <div className="relative flex justify-between">
          {steps.map((step, index) => {
            const isCompleted = index <= activeIndex;
            const isCurrent = index === activeIndex;
            const Icon = step.icon;

            return (
              <div key={step.id} className="flex flex-col items-center">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center border-2 bg-white dark:bg-gray-950 transition-colors z-10
                    ${isCompleted 
                      ? 'border-blue-600 text-blue-600' 
                      : 'border-gray-200 dark:border-gray-800 text-gray-400'
                    }
                    ${isCurrent ? 'ring-4 ring-blue-100 dark:ring-blue-900/30' : ''}
                  `}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span 
                  className={`mt-3 text-sm font-medium absolute top-12 whitespace-nowrap
                    ${isCompleted ? 'text-gray-900 dark:text-gray-100' : 'text-gray-500'}
                  `}
                >
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="h-8" /> {/* Spacer for absolute labels */}
    </div>
  );
}
