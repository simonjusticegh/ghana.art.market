const OrderTracking = ({ order }) => {
  const steps = [
    { status: 'pending', label: 'Order Placed' },
    { status: 'confirmed', label: 'Payment Confirmed' },
    { status: 'processing', label: 'Processing' },
    { status: 'shipped', label: 'Shipped' },
    { status: 'delivered', label: 'Delivered' },
  ];
  
  const currentStep = steps.findIndex(step => step.status === order.status);
  
  return (
    <div className="my-8">
      <div className="flex justify-between">
        {steps.map((step, index) => (
          <div key={step.status} className="text-center flex-1">
            <div className={`
              w-10 h-10 mx-auto rounded-full flex items-center justify-center
              ${index <= currentStep ? 'bg-green-600 text-white' : 'bg-gray-300 text-gray-600'}
            `}>
              {index < currentStep ? '✓' : index + 1}
            </div>
            <p className="mt-2 text-sm">{step.label}</p>
            {index === currentStep && order.trackingNumber && (
              <p className="text-xs text-gray-600">
                Tracking: {order.trackingNumber}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};