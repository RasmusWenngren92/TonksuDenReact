import { useBooking } from "../../hooks/useBooking";
import ErrorBanner from "../shared/ErrorBanner";

function PartySize() {
  const {
    numberOfGuests,
    loadingStates,
    stepErrors,
    updateNumberOfGuests,
    retryOperation,
    clearStepError,
  } = useBooking();

  // Party size options (based on your restaurant's capacity)
  const partySizeOptions = [
    { size: 1, label: "1 Guest", description: "Solo dining" },
    { size: 2, label: "2 Guests", description: "Intimate meal" },
    { size: 3, label: "3 Guests", description: "Small group" },
    { size: 4, label: "4 Guests", description: "Family dining" },
    { size: 5, label: "5 Guests", description: "Friends gathering" },
    { size: 6, label: "6 Guests", description: "Large group" },
    { size: 7, label: "7 Guests", description: "Special occasion" },
    { size: 8, label: "8 Guests", description: "Maximum party size" },
  ];

  const handleSizeSelect = async (size) => {
    clearStepError(0);
    await updateNumberOfGuests(size);
  };

  return (
    <div className="party-size-step">
      <ErrorBanner
        step={0}
        error={stepErrors[0]}
        onRetry={retryOperation}
        onDismiss={clearStepError}
        isRetrying={loadingStates.dates}
      />
      <p className="step-description">
        Select the number of guests for your reservation
      </p>

      {/* Loading State */}
      {loadingStates.dates && (
        <div className="loading-message">
          <span className="btn-spinner"></span>
          Loading available dates for {numberOfGuests} guests...
        </div>
      )}

      {/* Error State */}
      {stepErrors[0] && (
        <div className="error-message" role="alert">
          {stepErrors[0]}
          <button onClick={() => clearStepError(0)}>Dismiss</button>
        </div>
      )}

      <div className="party-size-grid">
        {partySizeOptions.map((option) => (
          <button
            key={option.size}
            onClick={() => handleSizeSelect(option.size)}
            className={`party-size-option ${
              numberOfGuests === option.size ? "selected" : ""
            }`}
            disabled={loadingStates.dates}
            aria-pressed={numberOfGuests === option.size}
          >
            <div className="size-number">{option.size}</div>
            <div className="size-label">{option.label}</div>
            <div className="size-description">{option.description}</div>
          </button>
        ))}
      </div>

      {/* Selection Summary */}
      {numberOfGuests && (
        <div className="selection-summary">
          <p>
            Selected:{" "}
            <strong>
              {numberOfGuests} {numberOfGuests === 1 ? "guest" : "guests"}
            </strong>
          </p>
        </div>
      )}
    </div>
  );
}

export default PartySize;
