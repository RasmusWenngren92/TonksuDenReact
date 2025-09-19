// src/components/booking/CustomerDetails.jsx

import { useEffect } from "react";

import { useCustomerDetails } from "../../hooks/useCustomerDetails";

import CustomerDetailsForm from "../shared/CustomerDetailsForm";

function CustomerDetails({ bookingData, updateBookingData }) {
  const customerDetails = useCustomerDetails(bookingData.customerInfo);

  // Update parent component when customer info changes

  useEffect(() => {
    updateBookingData("customerInfo", customerDetails.customerInfo);
  }, [customerDetails.customerInfo, updateBookingData]);

  // Helper to format booking summary

  const formatBookingSummary = () => {
    const date = bookingData.selectedDate?.toLocaleDateString("en-US", {
      weekday: "long",

      year: "numeric",

      month: "long",

      day: "numeric",
    });

    return {
      date,

      time: bookingData.selectedTime,

      guests: bookingData.partySize,
    };
  };

  const bookingSummary = formatBookingSummary();

  return (
    <div className="customer-details-step">
      {/* Booking Summary */}

      <div className="booking-summary-card">
        <h3 className="summary-title">Booking Summary</h3>

        <div className="summary-details">
          <div className="summary-item">
            <span className="summary-label">Date:</span>

            <span className="summary-value">{bookingSummary.date}</span>
          </div>

          <div className="summary-item">
            <span className="summary-label">Time:</span>

            <span className="summary-value">{bookingSummary.time}</span>
          </div>

          <div className="summary-item">
            <span className="summary-label">Guests:</span>

            <span className="summary-value">
              {bookingSummary.guests}{" "}
              {bookingSummary.guests === 1 ? "guest" : "guests"}
            </span>
          </div>
        </div>
      </div>

      {/* Step Description */}

      <p className="step-description">
        Please provide your contact details to complete the reservation
      </p>

      {/* Customer Details Form */}

      <CustomerDetailsForm
        customerInfo={customerDetails.customerInfo}
        validationErrors={customerDetails.validationErrors}
        onFieldChange={customerDetails.updateField}
        onFieldBlur={customerDetails.validateSingleField}
        isValidating={customerDetails.isValidating}
      />

      {/* Form Validation Status */}

      {!customerDetails.isFormValid() &&
        Object.keys(customerDetails.validationErrors).length > 0 && (
          <div className="validation-summary" role="alert">
            <p>Please correct the following errors:</p>

            <ul>
              {Object.entries(customerDetails.validationErrors).map(
                ([field, error]) => error && <li key={field}>{error}</li>
              )}
            </ul>
          </div>
        )}
    </div>
  );
}

export default CustomerDetails;
