import axios from 'axios';

const API = axios.create({
  baseURL: 'http://googlebackend-production-9483.up.railway.app/api',
});

export default API;
