import axios from "axios";

// Axios instance with default configuration

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://localhost:7210/api/",
  timeout: import.meta.env.VITE_API_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
  withCredentials: true,
});

axiosInstance.interceptors.request.use(
  (config) => {
    // For now, no auth needed for booking endpoints

    // Later you could add: config.headers.Authorization = `Bearer ${token}`;

    console.log(`API Request: ${config.method.toUpperCase()} ${config.url}`);

    return config;
  },

  (error) => {
    console.error("Request error:", error);

    return Promise.reject(error);
  }
);

// Log global responses and errors

axiosInstance.interceptors.response.use(
  (response) => {
    console.log(`API Response: ${response.status} ${response.config.url}`);

    return response;
  },

  (error) => {
    const status = error?.response?.status;

    const url = error?.config?.url;

    let userMessage = "Something went wrong. Please try again.";

    switch (status) {
      case 400:
        userMessage =
          "Invalid information provided. Please check your details.";

        console.error(`Bad Request (400): ${url}`, error.response.data);

        break;

      case 401:
        userMessage = "Authentication required. Please refresh and try again.";

        console.error(`Unauthorized (401): ${url}`);

        break;

      case 404:
        userMessage =
          "Service temporarily unavailable. Please try again later.";

        console.error(`Not Found (404): ${url}`);

        break;

      case 500:
        userMessage = "Server error. Please try again in a few minutes.";

        console.error(`Server Error (500): ${url}`, error.response.data);

        break;

      case 502:

      case 503:
        userMessage = "Service temporarily down. Please try again later.";

        console.error(`Service Unavailable (${status}): ${url}`);

        break;

      default:
        if (!error.response) {
          userMessage =
            "Connection problem. Check your internet and try again.";

          console.error("Network Error:", error.message);
        } else {
          console.error(
            `HTTP Error ${status}: ${error.message}`,

            error.response.data
          );
        }
    }

    error.userMessage = userMessage;

    throw error;
  }
);

export default axiosInstance;
