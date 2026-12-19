import axios from 'axios';

const apiClient = axios.create({
  baseURL: 'https://dummyjson.com',
  timeout: 15000,
  headers: {
    Accept: 'application/json',
  },
});

export default apiClient;