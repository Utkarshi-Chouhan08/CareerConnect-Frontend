import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import {
  getJobApplicants,
  updateApplicationStatus,
} from '../api/applicationApi'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import Toast from '../components/Toast'

const statusStyles = {
  pending: 'border-amber-300 bg-amber-50 text-amber-800',
  selected: 'border-emerald-300 bg-emerald-50 text-emerald-800',
  rejected: 'border-red-300 bg-red-50 text-red-800',
}

const getResumeUrl = (resume) => {
  if (!resume) return ''
  if (/^https?:\/\//i.test(resume)) return resume
  return `${import.meta.env.VITE_API_BASE_URL}/${resume.replace(/^\/+/, '')}`
}

function Applicants() {
  const [toast, setToast] = useState(null)
  const { jobId } = useParams()
  const queryClient = useQueryClient()
  const applicantsQuery = useQuery({
    queryKey: ['applications', 'job', jobId],
    queryFn: () => getJobApplicants(jobId),
  })
  const statusMutation = useMutation({
    mutationFn: updateApplicationStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['applications', 'job', jobId] })
      queryClient.invalidateQueries({ queryKey: ['applications', 'my'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard'] })
      setToast({ type: 'success', message: 'Application status updated successfully.' })
    },
    onError: (error) => {
      setToast({
        type: 'error',
        message: error?.response?.data?.message || error.message || 'Could not update the application status.',
      })
    },
  })
  const job = applicantsQuery.data?.[0]?.job

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <Toast message={toast?.message} type={toast?.type} onClose={() => setToast(null)} />
      <Link to={`/jobs/${jobId}`} className="text-sm font-semibold text-indigo-700 hover:text-indigo-900">
        ← Back to job
      </Link>
      <p className="mt-7 text-sm font-semibold uppercase tracking-wide text-indigo-600">Recruiter workspace</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-950">
        Applicants{job?.title ? ` for ${job.title}` : ''}
      </h1>
      {job?.company && <p className="mt-2 text-slate-600">{job.company} · {job.location}</p>}

      <div className="mt-8">
        {applicantsQuery.isPending && <Loader />}
        {applicantsQuery.isError && (
          <ErrorMessage message={applicantsQuery.error?.response?.data?.message || applicantsQuery.error.message} />
        )}
        {applicantsQuery.isSuccess && applicantsQuery.data.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <h2 className="text-xl font-bold text-slate-950">No applicants yet.</h2>
            <p className="mt-2 text-slate-600">Applications for this job will appear here.</p>
          </div>
        )}
        {applicantsQuery.data?.length > 0 && (
          <div className="grid gap-5 md:grid-cols-2">
            {applicantsQuery.data.map((application) => {
              const student = application.student || {}
              return (
                <article key={application._id} className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
                  <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div>
                      <h2 className="text-xl font-bold text-slate-950">{student.name}</h2>
                      <a href={`mailto:${student.email}`} className="mt-1 block text-sm text-indigo-700 hover:underline">
                        {student.email}
                      </a>
                      <p className="mt-1 text-sm text-slate-600">{student.phone || 'Phone not provided'}</p>
                    </div>
                    <select
                      value={application.status}
                      disabled={statusMutation.isPending && statusMutation.variables?.applicationId === application._id}
                      onChange={(event) =>
                        statusMutation.mutate({
                          applicationId: application._id,
                          status: event.target.value,
                        })
                      }
                      aria-label={`Update status for ${student.name}`}
                      className={`rounded-lg border px-3 py-2 text-sm font-semibold capitalize outline-none focus:ring-2 focus:ring-indigo-100 ${statusStyles[application.status] || statusStyles.pending}`}
                    >
                      <option value="pending">Pending</option>
                      <option value="selected">Selected</option>
                      <option value="rejected">Rejected</option>
                    </select>
                  </div>
                  <div className="mt-5 border-t border-slate-100 pt-4">
                    {student.resume ? (
                      <a href={getResumeUrl(student.resume)} target="_blank" rel="noreferrer" className="text-sm font-semibold text-indigo-700 hover:underline">
                        View resume ↗
                      </a>
                    ) : (
                      <span className="text-sm text-slate-500">Resume not available</span>
                    )}
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}

export default Applicants
