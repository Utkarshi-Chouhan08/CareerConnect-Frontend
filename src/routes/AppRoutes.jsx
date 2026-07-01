import { Route, Routes } from 'react-router-dom'
import ProtectedRoute from '../components/ProtectedRoute'
import RoleRoute from '../components/RoleRoute'
import MainLayout from '../layouts/MainLayout'
import Applicants from '../pages/Applicants'
import CreateJob from '../pages/CreateJob'
import EditJob from '../pages/EditJob'
import Home from '../pages/Home'
import JobDetails from '../pages/JobDetails'
import Jobs from '../pages/Jobs'
import Login from '../pages/Login'
import NotFound from '../pages/NotFound'
import Profile from '../pages/Profile'
import RecruiterDashboard from '../pages/RecruiterDashboard'
import Register from '../pages/Register'
import StudentDashboard from '../pages/StudentDashboard'

function AppRoutes() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/jobs" element={<Jobs />} />
        <Route path="/jobs/:id" element={<JobDetails />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/profile" element={<Profile />} />
          <Route element={<RoleRoute allowedRoles={['student']} />}>
            <Route path="/student/dashboard" element={<StudentDashboard />} />
          </Route>
          <Route element={<RoleRoute allowedRoles={['recruiter']} />}>
            <Route path="/recruiter/dashboard" element={<RecruiterDashboard />} />
            <Route path="/recruiter/create-job" element={<CreateJob />} />
            <Route path="/recruiter/edit-job/:id" element={<EditJob />} />
            <Route path="/recruiter/jobs/:jobId/applicants" element={<Applicants />} />
          </Route>
        </Route>
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}

export default AppRoutes
