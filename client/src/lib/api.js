import axios from 'axios'

/**
 * API requests use same-origin Vercel functions by default. A separate API
 * deployment can be selected with VITE_API_BASE_URL.
 */
const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/+$/, '')
export const api = axios.create({ baseURL: apiBaseUrl })

export function setToken(token) {
  if (token) api.defaults.headers.common.Authorization = `Bearer ${token}`
  else delete api.defaults.headers.common.Authorization
}

// Attach JWT from storage on every request.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hsv_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Normalize errors → { message, status, isNetwork }
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const message =
      err.response?.data?.message || err.message || 'Something went wrong. Please try again.'
    const status = err.response?.status
    const normalized = Object.assign(new Error(message), {
      status,
      data: err.response?.data,
      isNetwork: !err.response, // request never reached a server
    })
    return Promise.reject(normalized)
  },
)

export function errMsg(e) {
  if (e?.isNetwork) {
    return 'The sign-in service could not be reached. Check your connection and try again.'
  }
  if (e?.status === 405 || e?.status === 503) {
    return 'The hotel sign-in service is temporarily unavailable. Please try again later or contact the hotel.'
  }
  return e?.message || 'Something went wrong. Please try again.'
}

import seedMenuData from '../data/seedMenu.json'
export const seedMenu = seedMenuData

/** Static seed menu bundled directly so there is zero network delay or loading errors */
export function loadSeed() {
  return Promise.resolve(seedMenuData)
}

export default api
