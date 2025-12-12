import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5555'

const api = axios.create({
  baseURL: `${API_URL}/api`,
  withCredentials: true, // important to send/receive cookies
  headers: { 'Content-Type': 'application/json' }
})

export default api
