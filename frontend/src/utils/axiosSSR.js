import axios from 'axios';

const api = axios.create({
  baseURL: process.env.BACKEND_SERVER_URL, // 🚫 NOT NEXT_PUBLIC
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export default api;
