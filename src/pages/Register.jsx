import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser } from '../api/authApi'
import ErrorMessage from '../components/ErrorMessage'
import { loginSuccess } from '../features/auth/authSlice'

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    role: 'student',
  })
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const registerMutation = useMutation({
    mutationFn: registerUser,
    onSuccess: ({ user, token }) => {
      dispatch(loginSuccess({ user, token }))
      navigate(user.role === 'recruiter' ? '/recruiter/dashboard' : '/student/dashboard', {
        replace: true,
      })
    },
  })

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((current) => ({ ...current, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    registerMutation.mutate(formData)
  }

  const errorMessage =
    registerMutation.error?.response?.data?.message ||
    registerMutation.error?.message

  return (
    <section className="mx-auto flex w-full max-w-md items-center px-4 py-14">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-bold text-slate-950">Create your account</h1>
        <p className="mt-2 text-slate-600">Join CareerConnect and start exploring.</p>
        <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
          {registerMutation.isError && <ErrorMessage message={errorMessage} />}
          <label className="block text-sm font-medium text-slate-700">
            Full name
            <input name="name" type="text" required value={formData.name} onChange={handleChange} placeholder="Your full name" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Email
            <input name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="you@example.com" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Phone
            <input name="phone" type="tel" required value={formData.phone} onChange={handleChange} placeholder="Your phone number" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Password
            <input name="password" type="password" required value={formData.password} onChange={handleChange} placeholder="Create a password" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            I am a
            <select name="role" value={formData.role} onChange={handleChange} className="mt-2 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100">
              <option value="student">Student</option>
              <option value="recruiter">Recruiter</option>
            </select>
          </label>
          <button type="submit" disabled={registerMutation.isPending} className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
            {registerMutation.isPending ? 'Creating account...' : 'Create account'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          Already registered? <Link to="/login" className="font-semibold text-indigo-700 hover:underline">Sign in</Link>
        </p>
      </div>
    </section>
  )
}

export default Register
