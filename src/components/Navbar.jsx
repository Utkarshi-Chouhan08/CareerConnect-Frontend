import { useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { useDispatch, useSelector } from 'react-redux'
import { NavLink } from 'react-router-dom'
import { logout } from '../features/auth/authSlice'

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-2 text-sm font-medium transition ${
    isActive ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950'
  }`

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const { user } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const queryClient = useQueryClient()

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between px-4 py-4 sm:px-6">
        <NavLink to="/" onClick={closeMenu} className="text-xl font-bold tracking-tight text-indigo-700">
          CareerConnect
        </NavLink>
        <button
          type="button"
          className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
          onClick={() => setIsOpen((value) => !value)}
          aria-expanded={isOpen}
          aria-label="Toggle navigation"
        >
          <span className="block h-0.5 w-5 bg-current" />
          <span className="my-1 block h-0.5 w-5 bg-current" />
          <span className="block h-0.5 w-5 bg-current" />
        </button>
        <div className={`${isOpen ? 'flex' : 'hidden'} w-full flex-col gap-2 pt-4 md:flex md:w-auto md:flex-row md:items-center md:pt-0`}>
          <NavLink to="/" onClick={closeMenu} className={linkClass}>Home</NavLink>
          <NavLink to="/jobs" onClick={closeMenu} className={linkClass}>Jobs</NavLink>
          {user?.role === 'student' && (
            <NavLink to="/student/dashboard" onClick={closeMenu} className={linkClass}>Student Dashboard</NavLink>
          )}
          {user?.role === 'recruiter' && (
            <>
              <NavLink to="/recruiter/dashboard" onClick={closeMenu} className={linkClass}>Recruiter Dashboard</NavLink>
              <NavLink to="/recruiter/create-job" onClick={closeMenu} className={linkClass}>Create Job</NavLink>
            </>
          )}
          {user ? (
            <>
              <NavLink to="/profile" onClick={closeMenu} className={linkClass}>Profile</NavLink>
              <button
                type="button"
                onClick={() => {
                  dispatch(logout())
                  queryClient.clear()
                  closeMenu()
                }}
                className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={closeMenu} className={linkClass}>Login</NavLink>
              <NavLink to="/register" onClick={closeMenu} className="rounded-lg bg-indigo-600 px-4 py-2 text-center text-sm font-semibold text-white hover:bg-indigo-700">
                Register
              </NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
