import { memo } from 'react'
import { Link } from 'react-router-dom'
import { useFavoritesStore } from '../../features/favorites/favoritesStore'
import { useToggleFavorite } from '../../features/favorites/useToggleFavorite'

function MovieCard({ movie }) {
  const isFavorite = useFavoritesStore(state => state.ids.includes(movie.id))
  const toggleFavorite = useToggleFavorite()
  return <article className="movie-card">
    <Link className="poster-link" to={`/movies/${movie.id}`} aria-label={`Подробнее: ${movie.title}`}>
      <img className="poster" src={movie.poster} alt={`Постер фильма «${movie.title}»`} loading="lazy" onError={e => { e.currentTarget.src = 'https://placehold.co/500x750/202329/e9e9eb?text=No+poster' }} />
      <span className="rating"><span>★</span> {movie.rating.toFixed(1)}</span>
    </Link>
    <button className={`favorite-btn ${isFavorite ? 'active' : ''}`} onClick={() => toggleFavorite(movie.id)} aria-label={isFavorite ? 'Убрать из избранного' : 'Добавить в избранное'} title={isFavorite ? 'Убрать из избранного' : 'В избранное'}>{isFavorite ? '♥' : '♡'}</button>
    <div className="movie-card-info"><Link to={`/movies/${movie.id}`} className="movie-title">{movie.title}</Link><div className="movie-meta">{movie.year} <span>·</span> {movie.genre}</div></div>
  </article>
}
export default memo(MovieCard)
