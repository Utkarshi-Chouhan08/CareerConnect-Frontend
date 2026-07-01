import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { getRecruiterDashboard } from '../api/dashboardApi'
import { deleteJob, getJobs } from '../api/jobApi'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import StatCard from '../components/StatCard'
import Toast from '../components/Toast'

function RecruiterDashboard() {
  const [toast, setToast] = useState(null)
  const user = useSelector((state) => state.auth.user)
  const queryClient = useQueryClient()
  const dashboardQuery = useQuery({
    queryKey: ['dashboard', 'recruiter'],
    queryFn: getRecruiterDashboard,
  })
  const jobsQuery = useQuery({
    queryKey: ['jobs', {}],
    queryFn: () => getJobs(),
  })
  const deleteMutation = useMutation({
    mutationFn: deleteJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'recruiter'] })
      setToast({ type: 'success', message: 'Job deleted successfully.' })
    },
    onError: (error) => {
      setToast({
        type: 'error',
        message: error?.response?.data?.message || error.message || 'Could not delete the job.',
      })
    },
  })

  const recruiterJobs = (jobsQuery.data || []).filter((job) => {
    const recruiterId = job.recruiter?._id || job.recruiter
    return String(recruiterId) === String(user?._id)
  })

  const handleDelete = (jobId) => {
    if (window.confirm('Delete this job permanently?')) {
      deleteMutation.mutate(jobId)
    }
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Recruiter dashboard</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-950">
            Welcome{user?.name ? `, ${user.name}` : ''}!
          </h1>
          <p className="mt-3 text-slate-600">Manage your jobs and review hiring activity.</p>
        </div>
        <Link to="/recruiter/create-job" className="w-fit rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700">
          Create Job
        </Link>
      </div>

      <div className="mt-9">
        {dashboardQuery.isPending && <Loader />}
        {dashboardQuery.isError && (
          <ErrorMessage message={dashboardQuery.error?.response?.data?.message || dashboardQuery.error.message} />
        )}
        {dashboardQuery.data && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            <StatCard label="Total jobs" value={dashboardQuery.data.totalJobs} />
            <StatCard label="Applicants" value={dashboardQuery.data.totalApplicants} tone="sky" />
            <StatCard label="Pending" value={dashboardQuery.data.pending} tone="amber" />
            <StatCard label="Selected" value={dashboardQuery.data.selected} tone="emerald" />
            <StatCard label="Rejected" value={dashboardQuery.data.rejected} tone="red" />
          </div>
        )}
      </div>

      <div className="mt-12">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Job management</p>
          <h2 className="mt-2 text-2xl font-bold text-slate-950">Your posted jobs</h2>
        </div>
        <div className="mt-6">
          {jobsQuery.isPending && <Loader />}
          {jobsQuery.isError && (
            <ErrorMessage message={jobsQuery.error?.response?.data?.message || jobsQuery.error.message} />
          )}
          {jobsQuery.isSuccess && recruiterJobs.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-slate-600">You have not posted any jobs yet.</p>
              <Link to="/recruiter/create-job" className="mt-4 inline-block font-semibold text-indigo-700">Create your first job →</Link>
            </div>
          )}
          {recruiterJobs.length > 0 && (
            <div className="grid gap-5 md:grid-cols-2">
              {recruiterJobs.map((job) => (
                <article key={job._id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                    <div>
                      <Link to={`/jobs/${job._id}`} className="text-xl font-bold text-slate-950 hover:text-indigo-700">
                        {job.title}
                      </Link>
                      <p className="mt-1 font-medium text-indigo-700">{job.company}</p>
                    </div>
                    <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold capitalize text-slate-700">
                      {job.jobType?.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="mt-4 text-sm text-slate-600">📍 {job.location}</p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <Link to={`/recruiter/jobs/${job._id}/applicants`} className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700">
                      View Applicants
                    </Link>
                    <Link to={`/recruiter/edit-job/${job._id}`} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                      Edit Job
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(job._id)}
                      disabled={deleteMutation.isPending && deleteMutation.variables === job._id}
                      className="rounded-lg border border-red-200 px-4 py-2 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                    >
                      {deleteMutation.isPending && deleteMutation.variables === job._id ? 'Deleting...' : 'Delete Job'}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default RecruiterDashboard
