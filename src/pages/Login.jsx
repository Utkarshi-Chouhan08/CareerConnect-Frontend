import { useState } from 'react'
import { useMutation } from '@tanstack/react-query'
import { useDispatch } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../api/authApi'
import ErrorMessage from '../components/ErrorMessage'
import { loginSuccess } from '../features/auth/authSlice'

function Login() {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const dispatch = useDispatch()
  const navigate = useNavigate()

  const loginMutation = useMutation({
    mutationFn: loginUser,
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
    loginMutation.mutate(formData)
  }

  const errorMessage =
    loginMutation.error?.response?.data?.message ||
    loginMutation.error?.message

  return (
    <section className="mx-auto flex w-full max-w-md items-center px-4 py-14">
      <div className="w-full rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <h1 className="text-3xl font-bold text-slate-950">Welcome back</h1>
        <p className="mt-2 text-slate-600">Sign in to continue to CareerConnect.</p>
        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {loginMutation.isError && <ErrorMessage message={errorMessage} />}
          <label className="block text-sm font-medium text-slate-700">
            Email
            <input name="email" type="email" required value={formData.email} onChange={handleChange} placeholder="you@example.com" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </label>
          <label className="block text-sm font-medium text-slate-700">
            Password
            <input name="password" type="password" required value={formData.password} onChange={handleChange} placeholder="Enter your password" className="mt-2 w-full rounded-lg border border-slate-300 px-3 py-2.5 outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100" />
          </label>
          <button type="submit" disabled={loginMutation.isPending} className="w-full rounded-lg bg-indigo-600 px-4 py-3 font-semibold text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60">
            {loginMutation.isPending ? 'Signing in...' : 'Sign in'}
          </button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-600">
          New here? <Link to="/register" className="font-semibold text-indigo-700 hover:underline">Create an account</Link>
        </p>
      </div>
    </section>
  )
}

export default Login
