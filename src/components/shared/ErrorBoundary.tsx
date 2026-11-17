import React, { Component, type ErrorInfo, type ReactNode } from "react";
import { AlertTriangle, RefreshCw, Home, Phone } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

/**
 * GIGW 3.0 & WCAG 2.1 AA Compliant Global Error Boundary
 * Ensures portal robustness: prevents blank screens and provides accessible recovery options.
 */
export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Vejagam Portal Captured UI Error:", error, errorInfo);
  }

  private handleReload = () => {
    window.location.reload();
  };

  private handleGoHome = () => {
    window.location.href = "/";
  };

  public render() {
    if (this.state.hasError) {
      const isGujarati = document.documentElement.lang !== "en";

      return (
        <div
          role="alert"
          aria-live="assertive"
          className="min-h-screen bg-slate-50 flex items-center justify-center p-4"
        >
          <div className="max-w-lg w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl text-center">
            {/* National Tricolor accent bar */}
            <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-white to-green-600 rounded-full mb-6" />

            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600">
              <AlertTriangle size={32} />
            </div>

            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 mb-2">
              {isGujarati
                ? "ક્ષમા કરશો, કંઈક અણધારી સમસ્યા આવી છે"
                : "Something unexpected occurred"}
            </h1>

            <p className="text-sm text-slate-600 mb-6 leading-relaxed">
              {isGujarati
                ? "સિસ્ટમ આ પેજને લોડ કરવામાં અસમર્થ છે. કૃપા કરીને પેજ ફરીથી લોડ કરો અથવા હોમ પેજ પર પાછા જાઓ."
                : "The system encountered a temporary issue loading this page. Please refresh or return to the homepage."}
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
              <button
                onClick={this.handleReload}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white text-sm font-semibold transition shadow-sm"
              >
                <RefreshCw size={16} />
                {isGujarati ? "પેજ ફરી લોડ કરો" : "Reload Page"}
              </button>

              <button
                onClick={this.handleGoHome}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-900 text-white text-sm font-semibold transition"
              >
                <Home size={16} />
                {isGujarati ? "મુખ્ય પૃષ્ઠ પર જાઓ" : "Go to Homepage"}
              </button>
            </div>

            <div className="pt-4 border-t border-slate-100 text-xs text-slate-500 flex items-center justify-center gap-2">
              <Phone size={14} className="text-emerald-600" />
              <span>
                {isGujarati
                  ? "સહાયતા માટે પંચાયત કંટ્રોલ રૂમ: 1076 / 181"
                  : "Assistance Helpline: 1076 (CM Grievance) / 181"}
              </span>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
