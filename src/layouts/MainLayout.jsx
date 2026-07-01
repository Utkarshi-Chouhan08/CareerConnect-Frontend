import { Outlet } from 'react-router-dom'
import Navbar from '../components/Navbar'

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex flex-1">
        <Outlet />
      </main>
      <footer className="border-t border-slate-200 bg-white py-5 text-center text-sm text-slate-500">
        © {new Date().getFullYear()} CareerConnect
      </footer>
    </div>
  )
}

export default MainLayout
