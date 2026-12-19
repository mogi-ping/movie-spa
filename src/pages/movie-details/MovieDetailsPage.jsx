import { useQuery } from '@tanstack/react-query'
import { Link, useParams } from 'react-router-dom'
import { getMovieById } from '../../shared/api/movies'
import { useFavoritesStore } from '../../features/favorites/favoritesStore'
import { useToggleFavorite } from '../../features/favorites/useToggleFavorite'
export default function MovieDetailsPage() {
  const { id } = useParams()
  const { data: movie, isLoading, isError, error } = useQuery({ queryKey: ['movie', id], queryFn: () => getMovieById(id) })
  const isFavorite = useFavoritesStore(state => state.ids.includes(String(id)))
  const toggleFavorite = useToggleFavorite()
  if (isLoading) return <div className="loading-page"><span className="spinner" />Загружаем информацию...</div>
  if (isError) return <div className="error-state"><h2>{error.status === 404 ? 'Фильм не найден' : 'Ошибка загрузки'}</h2><p>{error.message}</p><Link className="button button-outline" to="/movies">Вернуться в каталог</Link></div>
  return <section className="detail-page"><Link to="/movies" className="back-link">← Вернуться в каталог</Link><div className="detail-layout"><div className="detail-poster-wrap"><img className="detail-poster" src={movie.poster} alt={`Постер фильма ${movie.title}`} onError={e => { e.currentTarget.src = 'https://placehold.co/500x750/202329/e9e9eb?text=No+poster' }} /></div><div className="detail-content"><div className="eyebrow">{movie.country.toUpperCase()} · {movie.year}</div><h1>{movie.title}</h1><p className="original-title">{movie.originalTitle}</p><div className="detail-rating"><span>★</span><strong>{movie.rating.toFixed(1)}</strong><small>оценка зрителей</small></div><p className="detail-description">{movie.description}</p><div className="detail-facts"><div><small>ЖАНР</small><strong>{movie.genre}</strong></div><div><small>РЕЖИССЁР</small><strong>{movie.director}</strong></div><div><small>ДЛИТЕЛЬНОСТЬ</small><strong>{movie.duration}</strong></div></div><button className={`button ${isFavorite ? 'button-saved' : 'button-primary'}`} onClick={() => toggleFavorite(movie.id)}>{isFavorite ? '♥ В избранном' : '♡ Добавить в избранное'}</button></div></div></section>
}
