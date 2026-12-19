import { lazy, Suspense } from 'react'
import { Routes, Route, Outlet } from 'react-router-dom'
import Header from '../widgets/header/Header'
import ProtectedRoute from './ProtectedRoute'
const HomePage = lazy(() => import('../pages/home/HomePage'))
const MoviesPage = lazy(() => import('../pages/movies/MoviesPage'))
const MovieDetailsPage = lazy(() => import('../pages/movie-details/MovieDetailsPage'))
const FavoritesPage = lazy(() => import('../pages/favorites/FavoritesPage'))
const LoginPage = lazy(() => import('../pages/login/LoginPage'))
const NotFoundPage = lazy(() => import('../pages/not-found/NotFoundPage'))
function Layout() { return <><Header /><main className="page-shell"><Suspense fallback={<div className="loading-page"><span className="spinner" />Загружаем страницу...</div>}><Outlet /></Suspense></main><footer className="footer"><div className="footer-inner"><span className="brand"><span className="brand-mark">К</span> КИНОТЕКА</span><span>Учебный проект · Каталог фильмов</span><span>© 2026</span></div></footer></> }
export default function App() {
  return <Routes><Route element={<Layout />}>
    <Route path="/" element={<HomePage />} />
    <Route path="/movies" element={<MoviesPage />} />
    <Route path="/movies/:id" element={<MovieDetailsPage />} />
    <Route path="/favorites" element={<ProtectedRoute><FavoritesPage /></ProtectedRoute>} />
    <Route path="/login" element={<LoginPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route></Routes>
}
