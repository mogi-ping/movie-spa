import { Navigate, useLocation } from 'react-router-dom'
import { useAuthStore } from '../features/auth/authStore'
export default function ProtectedRoute({ children }) {
  const isAuth = useAuthStore(state => state.isAuth)
  const location = useLocation()
  return isAuth ? children : <Navigate to="/login" replace state={{ from: location.pathname }} />
}
