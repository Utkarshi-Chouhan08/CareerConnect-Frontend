import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'

const jobTypeLabels = {
  'full-time': 'Full time',
  'part-time': 'Part time',
  internship: 'Internship',
  remote: 'Remote',
}

function JobCard({ job }) {
  const user = useSelector((state) => state.auth.user)
  const recruiterId = job.recruiter?._id || job.recruiter
  const isOwner =
    user?.role === 'recruiter' && String(recruiterId) === String(user._id)

  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="text-xl font-bold text-slate-950">{job.title}</h2>
          <p className="mt-1 font-medium text-indigo-700">{job.company}</p>
        </div>
        <span className="shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
          {jobTypeLabels[job.jobType] || job.jobType}
        </span>
      </div>
      <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-sm text-slate-600">
        <span>📍 {job.location}</span>
        {job.salary && <span>💰 {job.salary}</span>}
      </div>
      <p className="mt-4 line-clamp-3 flex-1 leading-7 text-slate-600">{job.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {job.skills?.slice(0, 4).map((skill) => (
          <span key={skill} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {skill}
          </span>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <Link to={`/jobs/${job._id}`} className="text-sm font-semibold text-indigo-700 hover:text-indigo-900">
          View details →
        </Link>
        {isOwner && (
          <Link to={`/recruiter/jobs/${job._id}/applicants`} className="text-sm font-semibold text-slate-700 hover:text-indigo-700">
            View applicants
          </Link>
        )}
      </div>
    </article>
  )
}

export default JobCard
