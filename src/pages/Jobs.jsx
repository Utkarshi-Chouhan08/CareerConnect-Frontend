import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getJobs } from '../api/jobApi'
import ErrorMessage from '../components/ErrorMessage'
import JobCard from '../components/JobCard'
import Loader from '../components/Loader'

const emptyFilters = { search: '', location: '', jobType: '' }

function Jobs() {
  const [formFilters, setFormFilters] = useState(emptyFilters)
  const [filters, setFilters] = useState(emptyFilters)
  const jobsQuery = useQuery({
    queryKey: ['jobs', filters],
    queryFn: () => getJobs(filters),
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormFilters((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setFilters(formFilters)
  }

  const clearFilters = () => {
    setFormFilters(emptyFilters)
    setFilters(emptyFilters)
  }

  return (
    <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6">
      <div>
        <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Find your next role</p>
        <h1 className="mt-2 text-4xl font-bold text-slate-950">Explore jobs</h1>
      </div>
      <form onSubmit={handleSubmit} className="mt-8 grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm md:grid-cols-[2fr_1fr_1fr_auto]">
        <input name="search" value={formFilters.search} onChange={handleChange} placeholder="Search title or company" aria-label="Search title or company" className="rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
        <input name="location" value={formFilters.location} onChange={handleChange} placeholder="Location" aria-label="Filter by location" className="rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
        <select name="jobType" value={formFilters.jobType} onChange={handleChange} aria-label="Filter by job type" className="rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
          <option value="">All job types</option>
          <option value="full-time">Full time</option>
          <option value="part-time">Part time</option>
          <option value="internship">Internship</option>
          <option value="remote">Remote</option>
        </select>
        <button type="submit" className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700">Search</button>
      </form>
      {Object.values(filters).some(Boolean) && (
        <button type="button" onClick={clearFilters} className="mt-3 text-sm font-semibold text-indigo-700 hover:underline">Clear filters</button>
      )}

      <div className="mt-8">
        {jobsQuery.isPending && <Loader />}
        {jobsQuery.isError && <ErrorMessage message={jobsQuery.error?.response?.data?.message || jobsQuery.error.message} />}
        {jobsQuery.isSuccess && jobsQuery.data.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <h2 className="text-xl font-bold text-slate-900">No jobs found</h2>
            <p className="mt-2 text-slate-600">Try changing or clearing your filters.</p>
          </div>
        )}
        {jobsQuery.data?.length > 0 && (
          <>
            <p className="mb-4 text-sm text-slate-500">{jobsQuery.data.length} job{jobsQuery.data.length === 1 ? '' : 's'} found</p>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {jobsQuery.data.map((job) => <JobCard key={job._id} job={job} />)}
            </div>
          </>
        )}
      </div>
    </section>
  )
}

export default Jobs
