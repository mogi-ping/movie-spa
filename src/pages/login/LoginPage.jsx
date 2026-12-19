import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../../features/auth/authStore'
export default function LoginPage() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const { isAuth, login } = useAuthStore()
  const navigate = useNavigate()
  const location = useLocation()
  if (isAuth) return <Navigate to="/favorites" replace />
  function handleSubmit(e) { e.preventDefault(); if (username.trim().length < 2) return setError('Имя должно содержать не менее двух символов.'); if (password.length < 4) return setError('Пароль должен содержать не менее четырёх символов.'); login(username.trim()); navigate(location.state?.from || '/favorites', { replace: true }) }
  return <section className="login-page"><div className="login-aside"><div className="eyebrow">ВАША КИНОТЕКА</div><h1>Каждому фильму<br />— своё <em>место.</em></h1><p>Войдите, чтобы сохранять любимые фильмы и возвращаться к ним в любой момент.</p><div className="login-decoration">КИНО<br /><span>ИСТОРИИ</span></div></div><div className="login-panel"><div className="eyebrow">С ВОЗВРАЩЕНИЕМ</div><h2>Войти в аккаунт</h2><p>Используйте любые данные — это демонстрационная авторизация.</p><form onSubmit={handleSubmit} className="login-form"><label>Имя пользователя<input value={username} onChange={e => { setUsername(e.target.value); setError('') }} placeholder="Например, Алексей" autoComplete="username" /></label><label>Пароль<input type="password" value={password} onChange={e => { setPassword(e.target.value); setError('') }} placeholder="Не менее 4 символов" autoComplete="current-password" /></label>{error && <div className="form-error">{error}</div>}<button className="button button-primary" type="submit">Войти <span>→</span></button></form><div className="login-hint">Нет отдельной регистрации: аккаунт создаётся автоматически при первом входе.</div><Link to="/movies" className="back-link">← Вернуться к фильмам</Link></div></section>
}
