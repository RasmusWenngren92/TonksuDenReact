import axiosInstance from "../config/axiosConfig";

export const bookingService = {
  async getAvailableDates(partySize, daysAhead = 31) {
    try {
      const response = await axiosInstance.get("/booking/available-dates", {
        params: { partySize, daysAhead },
      });

      return response.data;
    } catch (error) {
      throw new Error(error.userMessage || "Failed to load available dates");
    }
  },

  async getAvailableTimeSlots(selectedDate, partySize) {
    try {
      const dateString = selectedDate.format("YYYY-MM-DD");

      const response = await axiosInstance.get("/booking/available-timeslots", {
        params: { date: dateString, partySize },
      });
      return response.data;
    } catch (error) {
      throw new Error(error.userMessage || "Failed to load available times");
    }
  },

  async getAvailableTables(selectedDate, selectedTime, partySize) {
    try {
      const [hours, minutes] = selectedTime.split(":");
      const startDateTime = selectedDate
        .hour(parseInt(hours))
        .minute(parseInt(minutes))
        .second(0);

      const requestData = {
        BookingDate: startDateTime.toISOString(),
        NumberOfGuests: partySize,
      };

      const response = await axiosInstance.post(
        "/table/check-availability",
        requestData
      );
      return response.data;
    } catch (error) {
      throw new Error(error.userMessage || "Failed to load available tables");
    }
  },
  async findCustomerByEmail(email) {
    try {
      const response = await axiosInstance.get(
        `/customer/search?email=${encodeURIComponent(email)}`
      );

      if (response.status === 204 || !response.data) {
        return { found: false, customer: null };
      }

      return { found: true, customer: response.data };
    } catch (error) {
      if (error.response?.status === 404) {
        return { found: false, customer: null };
      }
      throw new Error(error.userMessage || "Failed to search for customer");
    }
  },
  async createCustomer(customerData) {
    try {
      const response = await axiosInstance.post("/customer", customerData);
      return response.data;
    } catch (error) {
      throw new Error(error.userMessage || "Failed to create customer");
    }
  },
  async createBooking(bookingData) {
    try {
      const response = await axiosInstance.post("/booking", bookingData);
      return response.data;
    } catch (error) {
      throw new Error(error.userMessage || "Failed to create booking");
    }
  },

  async submitCompleteBooking(bookingDetails) {
    try {
      const { customerInfo, startDateTime, partySize } = bookingDetails;

      const nameParts = customerInfo.name.trim().split(/\s+/);
      const firstName = nameParts[0];
      const lastName = nameParts.slice(1).join(" ") || nameParts[0];

      let customerId;

      const customerSearch = await this.findCustomerByEmail(customerInfo.email);
      if (customerSearch.found) {
        customerId = customerSearch.customer.id;
      } else {
        const newCustomer = await this.createCustomer({
          firstName,
          lastName,
          email: customerInfo.email,
          phoneNumber: customerInfo.phone || "",
        });
        customerId = newCustomer.id;
      }

      const booking = await this.createBooking({
        customerId,
        startDateTime: startDateTime,
        NumberOfGuests: partySize,
      });

      return {
        success: true,
        booking,
        customer: {
          id: customerId,
          firstName,
          lastName,
          email: customerInfo.email,
        },
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  },
};
