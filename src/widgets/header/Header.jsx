import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../features/auth/authStore'
export default function Header() {
  const { isAuth, username, logout } = useAuthStore()
  const navigate = useNavigate()
  const handleLogout = () => { logout(); navigate('/') }
  return <header className="header"><div className="header-inner">
    <Link to="/" className="brand"><span className="brand-mark">К</span><span>КИНОТЕКА</span></Link>
    <nav className="main-nav"><NavLink to="/" end>Главная</NavLink><NavLink to="/movies">Фильмы</NavLink>{isAuth && <NavLink to="/favorites">Избранное</NavLink>}</nav>
    <div className="header-user">{isAuth ? <><span className="user-name">{username}</span><button className="button button-ghost button-small" onClick={handleLogout}>Выйти</button></> : <button className="button button-outline button-small" onClick={() => navigate('/login')}>Войти</button>}</div>
  </div></header>
}
