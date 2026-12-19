import { useQuery } from '@tanstack/react-query'
import { Link } from 'react-router-dom'
import { getMoviesByIds } from '../../shared/api/movies'
import { useFavoritesStore } from '../../features/favorites/favoritesStore'
import MovieGrid from '../../shared/ui/MovieGrid'
export default function FavoritesPage() {
  const ids = useFavoritesStore(state => state.ids)
  const { data = [], isLoading, isError } = useQuery({ queryKey: ['favorites', ids], queryFn: () => getMoviesByIds(ids), enabled: ids.length > 0 })
  return <section className="catalog-page"><div className="page-intro"><div className="eyebrow">ВАША ЛИЧНАЯ ПОДБОРКА</div><h1>Избранное <em>кино</em></h1><p>Фильмы, к которым хочется вернуться.</p></div>{ids.length === 0 ? <div className="empty-state favorites-empty"><div className="empty-icon">♡</div><h3>Здесь пока пусто</h3><p>Добавляйте фильмы в избранное, чтобы собрать свою коллекцию.</p><Link className="button button-primary" to="/movies">Открыть каталог</Link></div> : isLoading ? <div className="loading-page"><span className="spinner" />Загружаем коллекцию...</div> : isError ? <div className="error-state">Не удалось загрузить избранное.</div> : <><div className="results-line"><span>В коллекции: {data.length}</span></div><MovieGrid movies={data} /></>}</section>
}
