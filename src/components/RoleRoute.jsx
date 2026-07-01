import { useSelector } from 'react-redux'
import { Navigate, Outlet } from 'react-router-dom'

function RoleRoute({ allowedRoles = [], children }) {
  const user = useSelector((state) => state.auth.user)

  if (!user || !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />
  }

  return children || <Outlet />
}

export default RoleRoute
