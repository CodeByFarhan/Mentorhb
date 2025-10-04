import axios from "axios"; // Import axios for making HTTP requests
import toast from "react-hot-toast"; // Import toast for displaying notifications
import { USER_STORE_PERSIST } from "../const"; // Import constants
import { BASE_URL } from "../const/env.const"; // Import environment constants
import { getToken, removeToken } from "../helper"; // Import helper functions

// Create the axios instance directly instead of using IIFE
const AxiosInstances = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 15000 // Add a reasonable timeout
});

// Add a request interceptor to include the token in the headers
AxiosInstances.interceptors.request.use(
  (config) => {
    const token = getToken(); // Get the token from storage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`; // If token exists, add it to the headers
    }
    console.log('API Request:', {
      url: config.url,
      method: config.method,
      baseURL: config.baseURL
    });
    return config; // Return the modified config
  },
  (error) => {
    console.error('Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle errors
AxiosInstances.interceptors.response.use(
  (response) => {
    console.log('API Response success:', response.status);
    return response; // If the response is successful, return it
  }, 
  (error) => {
    console.error('API Error details:', error);
    
    // Check if error is a network error
    if (error.code === 'ERR_NETWORK') {
      toast.error("Network error: Please check if your backend server is running");
      return Promise.reject(error);
    }
    
    // Handle API response errors
    if (error.response) {
      const { status, data } = error.response;
      const message = data?.message || "Something went wrong";
      
      // Display the error message
      toast.error(message);
      
      // Handle unauthorized errors
      if (status === 401) {
        removeToken(); // Remove the token from storage
        sessionStorage.removeItem(USER_STORE_PERSIST); // Remove user data from session storage
        window.location.href = "/signin"; // Redirect to the signin page
      }
    } else {
      // Handle non-response errors
      toast.error("Something went wrong");
    }
    
    return Promise.reject(error); // Throw the error to be handled by the calling function
  }
);

export default AxiosInstances; // Export the axios instance