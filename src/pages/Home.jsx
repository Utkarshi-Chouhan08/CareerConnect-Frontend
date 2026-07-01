import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getJobs } from '../api/jobApi'
import ErrorMessage from '../components/ErrorMessage'
import JobCard from '../components/JobCard'
import Loader from '../components/Loader'

function Home() {
  const jobsQuery = useQuery({
    queryKey: ['jobs', {}],
    queryFn: () => getJobs(),
  })

  const latestJobs = [...(jobsQuery.data || [])]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 3)

  return (
    <div className="w-full">
      <section className="mx-auto flex max-w-6xl items-center px-4 py-20 sm:px-6 lg:py-28">
        <div className="max-w-3xl">
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-700">
            Your career journey starts here
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-950 sm:text-6xl">
            Connect with opportunities that move you forward.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
            CareerConnect brings candidates and employers together on one simple, focused platform.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/jobs" className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700">
              Explore jobs
            </Link>
            <Link to="/register" className="rounded-lg border border-slate-300 bg-white px-5 py-3 font-semibold text-slate-700 hover:bg-slate-50">
              Create account
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Fresh opportunities</p>
              <h2 className="mt-2 text-3xl font-bold text-slate-950">Latest jobs</h2>
            </div>
            <Link to="/jobs" className="text-sm font-semibold text-indigo-700 hover:text-indigo-900">View all →</Link>
          </div>
          <div className="mt-8">
            {jobsQuery.isPending && <Loader />}
            {jobsQuery.isError && <ErrorMessage message={jobsQuery.error?.response?.data?.message || jobsQuery.error.message} />}
            {jobsQuery.isSuccess && latestJobs.length === 0 && (
              <p className="rounded-xl bg-slate-50 p-8 text-center text-slate-600">No jobs have been posted yet.</p>
            )}
            {latestJobs.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {latestJobs.map((job) => <JobCard key={job._id} job={job} />)}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
