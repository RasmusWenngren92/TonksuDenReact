// src/hooks/useCustomerDetails.js

import { useState } from "react";

export function useCustomerDetails(initialData = {}) {
  const [customerInfo, setCustomerInfo] = useState({
    name: initialData.name || "",

    email: initialData.email || "",

    phone: initialData.phone || "",
  });

  const [validationErrors, setValidationErrors] = useState({});

  const [isValidating, setIsValidating] = useState(false);

  // Validation rules

  const validateField = (field, value) => {
    switch (field) {
      case "name":
        if (!value.trim()) {
          return "Name is required";
        }

        if (value.trim().length < 2) {
          return "Name must be at least 2 characters";
        }

        if (!/^[a-zA-ZÃ¥Ã¤Ã¶Ã…Ã„Ã–\s'-]+$/.test(value.trim())) {
          return "Name contains invalid characters";
        }

        return null;

      case "email":
        if (!value.trim()) {
          return "Email is required";
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(value.trim())) {
          return "Please enter a valid email address";
        }

        return null;

      case "phone":
        if (!value.trim()) {
          return "Phone number is required";
        }

        // Swedish phone number format (flexible)

        const phoneRegex = /^(\+46|0)[0-9\s-]{8,}$/;

        if (!phoneRegex.test(value.replace(/\s/g, ""))) {
          return "Please enter a valid phone number";
        }

        return null;

      default:
        return null;
    }
  };

  // Validate all fields

  const validateAllFields = () => {
    setIsValidating(true);

    const errors = {};

    Object.keys(customerInfo).forEach((field) => {
      const error = validateField(field, customerInfo[field]);

      if (error) {
        errors[field] = error;
      }
    });

    setValidationErrors(errors);

    setIsValidating(false);

    return Object.keys(errors).length === 0;
  };

  // Update a single field

  const updateField = (field, value) => {
    setCustomerInfo((prev) => ({
      ...prev,

      [field]: value,
    }));

    // Clear validation error for this field when user starts typing

    if (validationErrors[field]) {
      setValidationErrors((prev) => {
        const newErrors = { ...prev };

        delete newErrors[field];

        return newErrors;
      });
    }
  };

  // Validate a single field (on blur)

  const validateSingleField = (field) => {
    const error = validateField(field, customerInfo[field]);

    setValidationErrors((prev) => ({
      ...prev,

      ...(error ? { [field]: error } : { [field]: undefined }),
    }));
  };

  // Clear all errors

  const clearErrors = () => {
    setValidationErrors({});
  };

  // Format phone number for display (add spaces)

  const formatPhoneNumber = (phone) => {
    const cleaned = phone.replace(/\D/g, "");

    if (cleaned.startsWith("46")) {
      return `+46 ${cleaned.slice(2, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(
        7
      )}`;
    }

    if (cleaned.startsWith("0")) {
      return `${cleaned.slice(0, 3)} ${cleaned.slice(3, 6)} ${cleaned.slice(
        6
      )}`;
    }

    return phone;
  };

  // Check if form is valid

  const isFormValid = () => {
    return Object.keys(customerInfo).every(
      (field) => customerInfo[field].trim() !== "" && !validationErrors[field]
    );
  };

  return {
    // State

    customerInfo,

    validationErrors,

    isValidating,

    // Actions

    updateField,

    validateSingleField,

    validateAllFields,

    clearErrors,

    // Utilities

    formatPhoneNumber,

    isFormValid,
  };
}
