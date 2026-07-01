import axiosInstance from './axiosInstance'

const normalizeAuthResponse = (response) => {
  const payload = response.data ?? response

  if (payload.user && payload.token) {
    return payload
  }

  const { token, ...user } = payload
  return { user, token }
}

export const registerUser = async (data) => {
  const response = await axiosInstance.post('/api/auth/register', data)
  return normalizeAuthResponse(response.data)
}

export const loginUser = async (data) => {
  const response = await axiosInstance.post('/api/auth/login', data)
  return normalizeAuthResponse(response.data)
}
