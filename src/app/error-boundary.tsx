import { Component, type ErrorInfo, type ReactNode } from "react";

type State = { failed: boolean };

export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Only the message and component stack are logged; stored application data is never included.
    console.error("Błąd aplikacji:", error.message, info.componentStack);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main role="alert" className="mx-auto max-w-xl p-8">
        <h1 className="text-2xl font-semibold">Coś poszło nie tak</h1>
        <p className="mt-3">
          Aplikacja napotkała błąd. Odśwież stronę. Jeśli problem wraca, Twoje zapisane dane zostają
          w przeglądarce nietknięte.
        </p>
        <button type="button" className="mt-4 underline" onClick={() => window.location.reload()}>
          Odśwież stronę
        </button>
      </main>
    );
  }
}
