import { AlertCircle } from "lucide-react";

interface ErrorMessageProps {
  message: string;
  onRetry?: () => void;
}

function ErrorMessage({ message, onRetry }: ErrorMessageProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center
                 gap-4 p-10 rounded-xl border border-border
                 bg-card text-foreground"
    >
      <AlertCircle className="w-12 h-12 text-red-500" />

      <h2 className="text-xl font-bold">Something went wrong</h2>

      <p className="text-sm opacity-70 text-center">{message}</p>

      {onRetry && (
        <button
          onClick={onRetry}
          className="bg-blue-600 hover:bg-blue-700
                     text-white px-5 py-2 rounded-lg
                     cursor-pointer transition-colors"
        >
          Try Again
        </button>
      )}
    </div>
  );
}

export default ErrorMessage;
