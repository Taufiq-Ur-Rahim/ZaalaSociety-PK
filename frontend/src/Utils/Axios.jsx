import axios from 'axios';

// Create a new instance of Axios
const api = axios.create({
  baseURL: 'http://localhost:3002/api',
  timeout: 5000, // Set the request timeout if needed
  headers: {
    'Content-Type': 'application/json',
    // 'Authorization': `Bearer ${authToken}`,
  },
});

export default api;
