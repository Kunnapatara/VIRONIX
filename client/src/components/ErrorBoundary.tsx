import React, { Component, ErrorInfo, ReactNode } from "react";
import { BrutalCard, BrutalButton } from "./BrutalComponents";
import { AlertTriangle } from "lucide-react";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center p-4 bg-background">
          <BrutalCard color="accent" className="max-w-md w-full text-white">
            <div className="flex items-center gap-4 mb-4">
              <AlertTriangle size={48} />
              <h1 className="text-3xl font-black uppercase">System Error</h1>
            </div>
            <p className="font-bold mb-6 opacity-90">
              The Vironix UI encountered a critical error. Don't worry, the factory is still running in the background.
            </p>
            <div className="bg-black/20 p-4 rounded-lg mb-6 font-mono text-xs overflow-auto max-h-32">
              {this.state.error?.message}
            </div>
            <BrutalButton 
              variant="white" 
              className="w-full"
              onClick={() => window.location.reload()}
            >
              Restart Interface
            </BrutalButton>
          </BrutalCard>
        </div>
      );
    }

    return this.children;
  }
}

export default ErrorBoundary;