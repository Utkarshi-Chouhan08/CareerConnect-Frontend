import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { createJob } from '../api/jobApi'
import JobForm from '../components/JobForm'

function CreateJob() {
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const mutation = useMutation({
    mutationFn: createJob,
    onSuccess: (job) => {
      queryClient.invalidateQueries({ queryKey: ['jobs'] })
      queryClient.invalidateQueries({ queryKey: ['dashboard', 'recruiter'] })
      navigate(`/jobs/${job._id}`)
    },
  })

  return (
    <section className="mx-auto w-full max-w-3xl px-4 py-14 sm:px-6">
      <h1 className="text-4xl font-bold text-slate-950">Post a new job</h1>
      <p className="mt-2 text-slate-600">Share the role details with potential candidates.</p>
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <JobForm
          onSubmit={(data) => mutation.mutate(data)}
          isPending={mutation.isPending}
          error={mutation.isError ? mutation.error?.response?.data?.message || mutation.error.message : ''}
          submitLabel="Publish job"
        />
      </div>
    </section>
  )
}

export default CreateJob
