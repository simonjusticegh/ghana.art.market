const LoadingSpinner = () => {
  return (
    <div className="flex justify-center items-center py-16">
      <div className="w-12 h-12 border-4 border-amber-200 border-t-amber-600 rounded-full animate-spin"></div>
    </div>
  );
};

export default LoadingSpinner;
