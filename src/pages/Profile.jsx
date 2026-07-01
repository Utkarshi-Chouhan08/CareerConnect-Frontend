import { useEffect, useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useDispatch, useSelector } from 'react-redux'
import { getProfile, updateProfile, uploadResume } from '../api/userApi'
import ErrorMessage from '../components/ErrorMessage'
import Loader from '../components/Loader'
import { loginSuccess } from '../features/auth/authSlice'

const getResumeUrl = (resume) => {
  if (!resume) return ''
  if (/^https?:\/\//i.test(resume)) return resume
  const normalizedPath = resume.replace(/\\/g, '/').replace(/^\/+/, '')
  return `${import.meta.env.VITE_API_BASE_URL}/${normalizedPath}`
}

function Profile() {
  const [formData, setFormData] = useState({ name: '', phone: '' })
  const [resumeFile, setResumeFile] = useState(null)
  const token = useSelector((state) => state.auth.token)
  const dispatch = useDispatch()
  const queryClient = useQueryClient()
  const profileQuery = useQuery({
    queryKey: ['profile'],
    queryFn: getProfile,
  })

  useEffect(() => {
    if (profileQuery.data) {
      setFormData({
        name: profileQuery.data.name || '',
        phone: profileQuery.data.phone || '',
      })
    }
  }, [profileQuery.data])

  const updateMutation = useMutation({
    mutationFn: updateProfile,
    onSuccess: (updatedUser) => {
      dispatch(loginSuccess({ user: updatedUser, token }))
      queryClient.invalidateQueries({ queryKey: ['profile'] })
    },
  })
  const uploadMutation = useMutation({
    mutationFn: uploadResume,
    onSuccess: () => {
      setResumeFile(null)
      queryClient.invalidateQueries({ queryKey: ['profile'] })
    },
  })

  const handleProfileSubmit = (event) => {
    event.preventDefault()
    updateMutation.mutate(formData)
  }

  const handleResumeSubmit = (event) => {
    event.preventDefault()
    if (resumeFile) uploadMutation.mutate(resumeFile)
  }

  if (profileQuery.isPending) return <Loader />
  if (profileQuery.isError) {
    return <div className="mx-auto w-full max-w-3xl px-4 py-14"><ErrorMessage message={profileQuery.error?.response?.data?.message || profileQuery.error.message} /></div>
  }

  const profile = profileQuery.data

  return (
    <section className="mx-auto w-full max-w-4xl px-4 py-14 sm:px-6">
      <p className="text-sm font-semibold uppercase tracking-wide text-indigo-600">Account settings</p>
      <h1 className="mt-2 text-4xl font-bold text-slate-950">Your profile</h1>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <aside className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-indigo-100 text-2xl font-bold text-indigo-700">
            {profile.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <h2 className="mt-4 text-2xl font-bold text-slate-950">{profile.name}</h2>
          <p className="mt-1 text-slate-600">{profile.email}</p>
          <span className="mt-4 inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-slate-700">
            {profile.role}
          </span>
          <dl className="mt-6 space-y-4 border-t border-slate-100 pt-5 text-sm">
            <div><dt className="text-slate-500">Phone</dt><dd className="mt-1 font-medium text-slate-900">{profile.phone || 'Not provided'}</dd></div>
            <div>
              <dt className="text-slate-500">Resume</dt>
              <dd className="mt-2">
                {profile.resume ? (
                  <a href={getResumeUrl(profile.resume)} target="_blank" rel="noreferrer" className="inline-block rounded-lg bg-indigo-50 px-4 py-2 font-semibold text-indigo-700 hover:bg-indigo-100">
                    View Resume ↗
                  </a>
                ) : (
                  <span className="text-slate-600">Not uploaded</span>
                )}
              </dd>
            </div>
          </dl>
        </aside>

        <div className="space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-slate-950">Edit profile</h2>
            <form onSubmit={handleProfileSubmit} className="mt-5 space-y-4">
              {updateMutation.isError && <ErrorMessage message={updateMutation.error?.response?.data?.message || updateMutation.error.message} />}
              {updateMutation.isSuccess && <p role="status" className="rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">Profile updated successfully.</p>}
              <label className="block text-sm font-medium text-slate-700">
                Name
                <input value={formData.name} onChange={(event) => setFormData((current) => ({ ...current, name: event.target.value }))} required className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
              </label>
              <label className="block text-sm font-medium text-slate-700">
                Phone
                <input type="tel" value={formData.phone} onChange={(event) => setFormData((current) => ({ ...current, phone: event.target.value }))} className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
              </label>
              <button type="submit" disabled={updateMutation.isPending} className="rounded-lg bg-indigo-600 px-5 py-2.5 font-semibold text-white hover:bg-indigo-700 disabled:opacity-60">
                {updateMutation.isPending ? 'Saving...' : 'Save changes'}
              </button>
            </form>
          </div>

          {profile.role === 'student' && (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
              <h2 className="text-xl font-bold text-slate-950">Resume</h2>
              <p className="mt-1 text-sm text-slate-600">Upload your resume as a PDF file.</p>
              <form onSubmit={handleResumeSubmit} className="mt-5 space-y-4">
                {uploadMutation.isError && <ErrorMessage message={uploadMutation.error?.response?.data?.message || uploadMutation.error.message} />}
                {uploadMutation.isSuccess && <p role="status" className="rounded-lg bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">Resume uploaded successfully.</p>}
                <input
                  key={uploadMutation.data?.resume || 'resume-input'}
                  type="file"
                  accept="application/pdf,.pdf"
                  required
                  onChange={(event) => setResumeFile(event.target.files?.[0] || null)}
                  className="block w-full rounded-lg border border-slate-300 bg-slate-50 text-sm text-slate-600 file:mr-4 file:border-0 file:bg-indigo-600 file:px-4 file:py-2.5 file:font-semibold file:text-white"
                />
                <button type="submit" disabled={!resumeFile || uploadMutation.isPending} className="rounded-lg bg-slate-900 px-5 py-2.5 font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50">
                  {uploadMutation.isPending ? 'Uploading...' : 'Upload resume'}
                </button>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default Profile
