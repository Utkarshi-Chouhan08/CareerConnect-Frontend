import { useEffect, useState } from 'react'
import ErrorMessage from './ErrorMessage'

const emptyForm = {
  title: '',
  company: '',
  location: '',
  salary: '',
  jobType: 'full-time',
  skills: '',
  description: '',
}

function JobForm({ initialData, onSubmit, isPending, error, submitLabel }) {
  const [formData, setFormData] = useState(emptyForm)

  useEffect(() => {
    if (initialData) {
      setFormData({
        title: initialData.title || '',
        company: initialData.company || '',
        location: initialData.location || '',
        salary: initialData.salary || '',
        jobType: initialData.jobType || 'full-time',
        skills: initialData.skills?.join(', ') || '',
        description: initialData.description || '',
      })
    }
  }, [initialData])

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    onSubmit({
      ...formData,
      skills: formData.skills
        .split(',')
        .map((skill) => skill.trim())
        .filter(Boolean),
    })
  }

  const inputClass =
    'mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100'

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {error && <ErrorMessage message={error} />}
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">
          Job title *
          <input name="title" required value={formData.title} onChange={handleChange} className={inputClass} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Company *
          <input name="company" required value={formData.company} onChange={handleChange} className={inputClass} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Location *
          <input name="location" required value={formData.location} onChange={handleChange} className={inputClass} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Salary
          <input name="salary" value={formData.salary} onChange={handleChange} placeholder="e.g. ₹8–12 LPA" className={inputClass} />
        </label>
        <label className="text-sm font-medium text-slate-700">
          Job type
          <select name="jobType" value={formData.jobType} onChange={handleChange} className={`${inputClass} bg-white`}>
            <option value="full-time">Full time</option>
            <option value="part-time">Part time</option>
            <option value="internship">Internship</option>
            <option value="remote">Remote</option>
          </select>
        </label>
        <label className="text-sm font-medium text-slate-700">
          Skills
          <input name="skills" value={formData.skills} onChange={handleChange} placeholder="React, JavaScript, CSS" className={inputClass} />
        </label>
      </div>
      <label className="block text-sm font-medium text-slate-700">
        Description *
        <textarea name="description" required rows="7" value={formData.description} onChange={handleChange} className={`${inputClass} resize-y`} />
      </label>
      <button type="submit" disabled={isPending} className="rounded-lg bg-indigo-600 px-5 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
        {isPending ? 'Saving...' : submitLabel}
      </button>
    </form>
  )
}

export default JobForm
