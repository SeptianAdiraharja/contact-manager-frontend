import axios from 'axios'

// Saat backend Laravel siap, ubah baseURL ini ke URL API kamu, contoh:
// const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';
const baseURL = 'http://localhost:8000/api' // placeholder untuk nanti

const api = axios.create({
  baseURL,
  withCredentials: true, // supaya gampang kalau nanti pakai Sanctum
})

export default api
