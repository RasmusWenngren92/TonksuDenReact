// components/shared/ErrorBanner.jsx
function ErrorBanner({ step, error, onRetry, onDismiss, isRetrying }) {
  if (!error) return null;

  return (
    <div className="error-banner" role="alert">
      <div className="error-content">
        <span className="error-icon">⚠️</span>
        <p>{error.message}</p>
      </div>
      <div className="error-actions">
        <button
          onClick={() => onRetry(step)}
          className="btn-retry"
          disabled={isRetrying}
        >
          {isRetrying ? "Retrying..." : "Try Again"}
        </button>
        <button onClick={() => onDismiss(step)} className="btn-dismiss">
          Dismiss
        </button>
      </div>
    </div>
  );
}

export default ErrorBanner;
