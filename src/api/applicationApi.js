import axiosInstance from './axiosInstance'

export const applyToJob = async (jobId) => {
  const response = await axiosInstance.post('/api/applications/apply', { jobId })
  return response.data
}

export const getMyApplications = async () => {
  const response = await axiosInstance.get('/api/applications/my')
  return response.data
}

export const getJobApplicants = async (jobId) => {
  const response = await axiosInstance.get(`/api/applications/job/${jobId}/applicants`)
  return response.data
}

export const updateApplicationStatus = async ({ applicationId, status }) => {
  const response = await axiosInstance.put(`/api/applications/${applicationId}/status`, {
    status,
  })
  return response.data
}
