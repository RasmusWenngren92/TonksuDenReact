import axiosInstance from "../config/axiosConfig";

export const bookingService = {
  async getAvailableDates(partySize, daysAhead = 30) {
    try {
      const response = await axiosInstance.get("/booking/available-dates", {
        params: { partySize, daysAhead },
      });

      const dateStrings = response.data;

      return dateStrings.map((dateStr) => new Date(dateStr));
    } catch (error) {
      throw new Error(
        error.userMessage || "Unable to load available dates. Please try again."
      );
    }
  },

  async getAvailableTimeSlots(date, partySize) {
    try {
      const dateString = date.toISOString().split("T")[0];

      const response = await axiosInstance.get("/booking/available-timeslots", {
        params: { date: dateString, partySize },
      });

      return response.data;
    } catch (error) {
      throw new Error(
        error.userMessage || "Unable to load available times. Please try again."
      );
    }
  },

  async createBooking(bookingData) {
    try {
      const customerId = await this.findOrCreateCustomer(
        bookingData.customerInfo
      );

      const bookingPayload = {
        customerId,

        startDateTime: this.combineDateTime(
          bookingData.selectDate,

          bookingData.selectTime
        ),

        numberOfGuests: bookingData.partySize,
      };

      const response = await axiosInstance.post("/booking", bookingPayload);

      return response.data;
    } catch (error) {
      throw new Error(
        error.userMessage || "Unable to create booking. Please try again."
      );
    }
  },

  // async getAvailableTables(date, time, numberOfGuests) {
  //   try {
  //     const response = await axiosInstance.post("/booking/available-tables", {
  //       date: date.toISOString().split("T")[0],
  //       time: time,
  //       numberOfGuests: numberOfGuests
  //     });
  //     return response.data;
  //   } catch (error) {
  //     throw new Error(
  //       error.userMessage || "Unable to load available tables. Please try again."
  //     );
  //   }
  // },

  async findOrCreateCustomer(customerInfo) {
    try {
      const searchResponse = await axiosInstance.get("/customer/search", {
        params: { email: customerInfo.email },
      });

      if (searchResponse.data && searchResponse.data.id) {
        return searchResponse.data.id;
      }
    } catch (error) {
      if (error.response?.status !== 404) {
        console.error("Error searching for customer:", error);
      }
    }

    try {
      const nameParts = customerInfo.name.split(" ");

      const customerPayload = {
        firstName: nameParts[0] || customerInfo.name,

        lastName: nameParts.slice(1).join(" ") || "",

        email: customerInfo.email,

        phoneNumber: customerInfo.phone || "",
      };

      const createResponse = await axiosInstance.post(
        "/customer",

        customerPayload
      );

      return createResponse.data.id;
    } catch (error) {
      throw new Error("Unable to create customer record. Please try again");
    }
  },

  combineDateTime(date, timeString) {
    const combined = new Date(date);

    const [hours, minutes] = timeString.split(":");

    combined.setHours(parseInt(hours), parseInt(minutes), 0, 0);

    return combined.toISOString();
  },
};
