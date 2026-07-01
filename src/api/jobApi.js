import axiosInstance from './axiosInstance'

export const getJobs = async (filters = {}) => {
  const params = Object.fromEntries(
    Object.entries(filters).filter(([, value]) => value !== '' && value != null),
  )
  const response = await axiosInstance.get('/api/jobs', { params })
  return response.data
}

export const getJobById = async (jobId) => {
  const response = await axiosInstance.get(`/api/jobs/${jobId}`)
  return response.data
}

export const createJob = async (data) => {
  const response = await axiosInstance.post('/api/jobs', data)
  return response.data
}

export const updateJob = async ({ jobId, data }) => {
  const response = await axiosInstance.put(`/api/jobs/${jobId}`, data)
  return response.data
}

export const deleteJob = async (jobId) => {
  const response = await axiosInstance.delete(`/api/jobs/${jobId}`)
  return response.data
}
