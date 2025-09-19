// src/components/shared/CustomerDetailsForm.jsx

function CustomerDetailsForm({
  customerInfo,

  validationErrors,

  onFieldChange,

  onFieldBlur,

  isValidating,
}) {
  return (
    <div className="customer-details-form">
      <div className="form-fields">
        {/* Name Field */}

        <div className="form-field">
          <label htmlFor="customer-name" className="form-label required">
            Full Name
          </label>

          <input
            id="customer-name"
            type="text"
            value={customerInfo.name}
            onChange={(e) => onFieldChange("name", e.target.value)}
            onBlur={() => onFieldBlur("name")}
            className={`form-control ${validationErrors.name ? "error" : ""}`}
            placeholder="Enter your full name"
            maxLength={100}
            aria-describedby={validationErrors.name ? "name-error" : undefined}
          />

          {validationErrors.name && (
            <div id="name-error" className="field-error" role="alert">
              {validationErrors.name}
            </div>
          )}
        </div>

        {/* Email Field */}

        <div className="form-field">
          <label htmlFor="customer-email" className="form-label required">
            Email Address
          </label>

          <input
            id="customer-email"
            type="email"
            value={customerInfo.email}
            onChange={(e) => onFieldChange("email", e.target.value)}
            onBlur={() => onFieldBlur("email")}
            className={`form-control ${validationErrors.email ? "error" : ""}`}
            placeholder="your.email@example.com"
            maxLength={200}
            aria-describedby={
              validationErrors.email ? "email-error" : "email-help"
            }
          />

          {validationErrors.email ? (
            <div id="email-error" className="field-error" role="alert">
              {validationErrors.email}
            </div>
          ) : (
            <div id="email-help" className="field-help">
              We'll send your booking confirmation here
            </div>
          )}
        </div>

        {/* Phone Field */}

        <div className="form-field">
          <label htmlFor="customer-phone" className="form-label required">
            Phone Number
          </label>

          <input
            id="customer-phone"
            type="tel"
            value={customerInfo.phone}
            onChange={(e) => onFieldChange("phone", e.target.value)}
            onBlur={() => onFieldBlur("phone")}
            className={`form-control ${validationErrors.phone ? "error" : ""}`}
            placeholder="+46 123 456 789 or 0123 456 789"
            maxLength={20}
            aria-describedby={
              validationErrors.phone ? "phone-error" : "phone-help"
            }
          />

          {validationErrors.phone ? (
            <div id="phone-error" className="field-error" role="alert">
              {validationErrors.phone}
            </div>
          ) : (
            <div id="phone-help" className="field-help">
              For reservation updates and confirmations
            </div>
          )}
        </div>
      </div>

      {/* Form Notice */}

      <div className="form-notice">
        <div className="privacy-notice">
          <p>
            <strong>Your Privacy:</strong> We'll only use your information for
            this reservation and important restaurant updates. We never share
            your details with third parties.
          </p>
        </div>
      </div>
    </div>
  );
}

export default CustomerDetailsForm;
