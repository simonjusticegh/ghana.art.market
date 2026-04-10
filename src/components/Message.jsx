const variantClasses = {
  error: 'bg-red-100 border border-red-400 text-red-800',
  success: 'bg-green-100 border border-green-400 text-green-800',
  info: 'bg-blue-100 border border-blue-400 text-blue-800',
  warning: 'bg-yellow-100 border border-yellow-400 text-yellow-800',
};

const Message = ({ variant = 'info', children }) => {
  return (
    <div className={`rounded-lg px-4 py-3 my-4 ${variantClasses[variant]}`}>
      {children}
    </div>
  );
};

export default Message;
