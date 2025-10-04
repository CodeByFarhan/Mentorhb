import AxiosInstances from ".";

const signup = async (data) => {
  try {
    console.log('Signup request data:', data);
    console.log('API base URL:', AxiosInstances.defaults.baseURL);
    
    const response = await AxiosInstances.post("/auth/signup", data);
    console.log('Signup success response:', response.data);
    return response;
  } catch (error) {
    console.error('Signup error:', error.message);
    
    // More detailed error logging
    if (error.code === 'ERR_NETWORK') {
      console.error('Network error - check if your server is running at:', AxiosInstances.defaults.baseURL);
    }
    
    throw error;
  }
};

const signin = async (data) => {
  try {
    const response = await AxiosInstances.post("/auth/signin", data);
    return response;
  } catch (error) {
    console.error('Signin error:', error.message);
    throw error;
  }
};

export default { signup, signin };