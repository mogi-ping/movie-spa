import MovieCard from './MovieCard'
export default function MovieGrid({ movies }) {
  if (!movies.length) return <div className="empty-state"><div className="empty-icon">⌕</div><h3>Ничего не найдено</h3><p>Попробуйте изменить запрос или параметры фильтрации.</p></div>
  return <div className="movie-grid">{movies.map(movie => <MovieCard key={movie.id} movie={movie} />)}</div>
}
