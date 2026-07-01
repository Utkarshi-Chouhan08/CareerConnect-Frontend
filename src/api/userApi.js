import axiosInstance from './axiosInstance'

export const getProfile = async () => {
  const response = await axiosInstance.get('/api/users/profile')
  return response.data
}

export const updateProfile = async (data) => {
  const response = await axiosInstance.put('/api/users/profile', data)
  return response.data
}

export const uploadResume = async (file) => {
  const formData = new FormData()
  formData.append('resume', file)

  const response = await axiosInstance.post('/api/users/upload-resume', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data
}
