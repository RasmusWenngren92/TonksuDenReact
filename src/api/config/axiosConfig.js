import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://localhost:7210/api/",
  timeout: import.meta.env.VITE_API_TIMEOUT,
  headers: {
    "Content-Type": "application/json",
    Accept: "application/json",
  },
});

axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("jwt");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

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
        break;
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

    return Promise.reject(error);
  }
);

export default axiosInstance;
