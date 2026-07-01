import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useSelector } from 'react-redux'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { getJobById, updateJob } from '../api/jobApi'
import ErrorMessage from '../components/ErrorMessage'
import JobForm from '../components/JobForm'
import Loader from '../components/Loader'

function EditJob() {
  const { id } = useParams()
  const user = useSelector((state) => state.auth.user)
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const jobQuery = useQuery({
    queryKey: ['job', id],
    queryFn: () => getJobById(id),
  })
  const mutation = useMutation({
    mutationFn: (data) => updateJob({ jobId: id, data }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
      queryClient.invalidateQueries({ queryKey: ['job', id] })
      navigate(`/jobs/${id}`)
    },
  })

  if (jobQuery.isPending) return <Loader />
  if (jobQuery.isError) {
    return <div className="mx-auto w-full max-w-3xl px-4 py-14"><ErrorMessage message={jobQuery.error?.response?.data?.message || jobQuery.error.message} /></div>
  }

  const recruiterId = jobQuery.data.recruiter?._id || jobQuery.data.recruiter
  if (String(recruiterId) !== String(user?._id)) {
    return (
      <section className="mx-auto w-full max-w-xl px-4 py-20 text-center">
        <h1 className="text-3xl font-bold text-slate-950">You cannot edit this job</h1>
        <p className="mt-3 text-slate-600">Only the recruiter who posted this role can edit it.</p>
        <Link to={`/jobs/${id}`} className="mt-6 inline-block font-semibold text-indigo-700">Back to job</Link>
      </section>
    )
  }

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-bold text-slate-950">Edit job</h1>
      <p className="mt-2 text-slate-600">Update the details for this role.</p>
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <JobForm
          initialData={jobQuery.data}
          onSubmit={(data) => mutation.mutate(data)}
          isPending={mutation.isPending}
          error={mutation.isError ? mutation.error?.response?.data?.message || mutation.error.message : ''}
          submitLabel="Save changes"
        />
      </div>
    </section>
  )
}

export default EditJob
