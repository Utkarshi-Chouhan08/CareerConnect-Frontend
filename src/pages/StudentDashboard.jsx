import { useQuery } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { getMyApplications } from '../api/applicationApi'
import { getStudentDashboard } from '../api/dashboardApi'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import StatCard from '../components/StatCard'

const statusStyles = {
  pending: 'bg-amber-50 text-amber-700',
  selected: 'bg-emerald-50 text-emerald-700',
  rejected: 'bg-red-50 text-red-700',
}

function StudentDashboard() {
  const user = useSelector((state) => state.auth.user)
  const applicationsQuery = useQuery({
    queryKey: ['applications', 'my'],
    queryFn: getMyApplications,
  })
  const dashboardQuery = useQuery({
    queryKey: ['dashboard', 'student'],
    queryFn: getStudentDashboard,
  })

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Student dashboard</p>
      <h1 className="mt-2 text-3xl font-bold text-slate-950">
        Welcome{user?.name ? `, ${user.name}` : ''}!
      </h1>
      <p className="mt-3 text-slate-600">Track every role you have applied for.</p>

      <div className="mt-9">
        {dashboardQuery.isPending && <Loader />}
        {dashboardQuery.isError && (
          <ErrorMessage message={dashboardQuery.error?.response?.data?.message || dashboardQuery.error.message} />
        )}
        {dashboardQuery.data && (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCard label="Total applied" value={dashboardQuery.data.totalApplied} />
            <StatCard label="Pending" value={dashboardQuery.data.pending} tone="amber" />
            <StatCard label="Selected" value={dashboardQuery.data.selected} tone="emerald" />
            <StatCard label="Rejected" value={dashboardQuery.data.rejected} tone="red" />
          </div>
        )}
      </div>

      <div className="mt-9">
        <h2 className="text-2xl font-bold text-slate-950">My applications</h2>
        <div className="mt-5">
          {applicationsQuery.isPending && <Loader />}
          {applicationsQuery.isError && (
            <ErrorMessage message={applicationsQuery.error?.response?.data?.message || applicationsQuery.error.message} />
          )}
          {applicationsQuery.isSuccess && applicationsQuery.data.length === 0 && (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
              <p className="text-slate-600">You have not applied to any jobs yet.</p>
              <Link to="/jobs" className="mt-4 inline-block font-semibold text-indigo-700">Explore jobs →</Link>
            </div>
          )}
          {applicationsQuery.data?.length > 0 && (
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <div className="hidden grid-cols-[1.5fr_1fr_1fr_auto] gap-4 border-b border-slate-200 bg-slate-50 px-6 py-3 text-xs font-semibold uppercase tracking-wide text-slate-500 md:grid">
                <span>Job</span><span>Company</span><span>Location</span><span>Status</span>
              </div>
              <div className="divide-y divide-slate-200">
                {applicationsQuery.data.map((application) => (
                  <div key={application._id} className="grid gap-3 px-5 py-5 md:grid-cols-[1.5fr_1fr_1fr_auto] md:items-center md:gap-4 md:px-6">
                    <Link to={`/jobs/${application.job?._id}`} className="font-bold text-slate-950 hover:text-indigo-700">
                      {application.job?.title || 'Job unavailable'}
                    </Link>
                    <span className="text-sm text-slate-600">{application.job?.company || '—'}</span>
                    <span className="text-sm text-slate-600">{application.job?.location || '—'}</span>
                    <span className={`w-fit rounded-full px-3 py-1 text-xs font-bold capitalize ${statusStyles[application.status] || statusStyles.pending}`}>
                      {application.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default StudentDashboard
