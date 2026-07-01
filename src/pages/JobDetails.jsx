import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { applyToJob } from '../api/applicationApi'
import { deleteJob, getJobById } from '../api/jobApi'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'

const jobTypeLabels = {
  'full-time': 'Full time',
  'part-time': 'Part time',
  internship: 'Internship',
  remote: 'Remote',
}

function JobDetails() {
  const { id } = useParams()
  const user = useSelector((state) => state.auth.user)
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const jobQuery = useQuery({
    queryKey: ['job', id],
    queryFn: () => getJobById(id),
  })
  const deleteMutation = useMutation({
    mutationFn: deleteJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'recruiter'] })
      queryClient.removeQueries({ queryKey: ['job', id] })
      navigate('/jobs', { replace: true })
    },
  })
  const applyMutation = useMutation({
    mutationFn: applyToJob,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications', 'my'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'student'] })
    },
  })

  if (jobQuery.isPending) return <Loader />
  if (jobQuery.isError) {
    return <div className="mx-auto w-full max-w-4xl px-4 py-14"><ErrorMessage message={jobQuery.error?.response?.data?.message || jobQuery.error.message} /></div>
  }

  const job = jobQuery.data
  const recruiterId = job.recruiter?._id || job.recruiter
  const isOwner = user?.role === 'recruiter' && String(recruiterId) === String(user?._id)
  const isStudent = user?.role === 'student'

  const handleDelete = () => {
    if (window.confirm('Delete this job permanently?')) {
      deleteMutation.mutate(id)
    }
  }

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <Link to="/jobs" className="text-sm font-semibold text-indigo-700 hover:text-indigo-900">← Back to jobs</Link>
      <article className="mt-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-start">
          <div>
            <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700">
              {jobTypeLabels[job.jobType] || job.jobType}
            </span>
            <h1 className="mt-4 text-3xl font-bold text-slate-950 sm:text-4xl">{job.title}</h1>
            <p className="mt-2 text-lg font-semibold text-indigo-700">{job.company}</p>
          </div>
          {isOwner && (
            <div className="flex gap-3">
              <Link to={`/recruiter/edit-job/${job._id}`} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                Edit
              </Link>
              <button type="button" onClick={handleDelete} disabled={deleteMutation.isPending} className="rounded-lg bg-red-600 px-4 py-2 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60">
                {deleteMutation.isPending ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          )}
        </div>
        {deleteMutation.isError && (
          <div className="mt-5"><ErrorMessage message={deleteMutation.error?.response?.data?.message || deleteMutation.error.message} /></div>
        )}
        {isStudent && (
          <div className="mt-7">
            <button
              type="button"
              onClick={() => applyMutation.mutate(job._id)}
              disabled={applyMutation.isPending || applyMutation.isSuccess}
              className="rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {applyMutation.isPending ? 'Applying...' : applyMutation.isSuccess ? 'Applied successfully' : 'Apply now'}
            </button>
            {applyMutation.isSuccess && (
              <p role="status" className="mt-3 text-sm font-medium text-emerald-700">
                Your application was submitted successfully.
              </p>
            )}
            {applyMutation.isError && (
              <div className="mt-3">
                <ErrorMessage message={applyMutation.error?.response?.data?.message || applyMutation.error.message} />
              </div>
            )}
          </div>
        )}
        {isOwner && (
          <Link
            to={`/recruiter/jobs/${job._id}/applicants`}
            className="mt-7 inline-block rounded-lg bg-slate-900 px-5 py-3 font-semibold text-white hover:bg-slate-800"
          >
            View applicants
          </Link>
        )}
        <div className="mt-7 grid gap-4 rounded-xl bg-slate-50 p-5 text-sm sm:grid-cols-3">
          <div><p className="text-slate-500">Location</p><p className="mt-1 font-semibold text-slate-900">{job.location}</p></div>
          <div><p className="text-slate-500">Salary</p><p className="mt-1 font-semibold text-slate-900">{job.salary || 'Not disclosed'}</p></div>
          <div><p className="text-slate-500">Posted by</p><p className="mt-1 font-semibold text-slate-900">{job.recruiter?.name || job.company}</p></div>
        </div>
        <div className="mt-9">
          <h2 className="text-xl font-bold text-slate-950">About the role</h2>
          <p className="mt-3 whitespace-pre-line leading-7 text-slate-600">{job.description}</p>
        </div>
        {job.skills?.length > 0 && (
          <div className="mt-9">
            <h2 className="text-xl font-bold text-slate-950">Skills</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {job.skills.map((skill) => (
                <span key={skill} className="rounded-lg bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700">{skill}</span>
              ))}
            </div>
          </div>
        )}
      </article>
    </section>
  )
}

export default JobDetails
