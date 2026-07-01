import axiosInstance from './axiosInstance'

export const getStudentDashboard = async () => {
  const response = await axiosInstance.get('/api/dashboard/student')
  return response.data
}

export const getRecruiterDashboard = async () => {
  const response = await axiosInstance.get('/api/dashboard/recruiter')
  return response.data
}
