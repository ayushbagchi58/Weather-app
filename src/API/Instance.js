import axios from 'axios';
import baseUrl from './Base_url';

const axiosInstance=axios.create({
  baseURL: baseUrl,
});

export default axiosInstance;