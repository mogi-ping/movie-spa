import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { getMovies } from '../../shared/api/movies'
import MovieGrid from '../../shared/ui/MovieGrid'
export default function HomePage() {
  const { data = [], isLoading } = useQuery({ queryKey: ['movies', { search: '', genre: 'Все жанры', sort: 'rating' }], queryFn: () => getMovies() })
  return <>
    <section className="hero"><div className="hero-content"><div className="eyebrow"><span className="eyebrow-line" /> ВАША СЛЕДУЮЩАЯ ИСТОРИЯ НАЧИНАЕТСЯ ЗДЕСЬ</div><h1>Кино, которое<br /><em>остаётся с вами.</em></h1><p>Находите фильмы под настроение, открывайте новые истории и собирайте собственную коллекцию.</p><div className="hero-actions"><Link className="button button-primary" to="/movies">Перейти в каталог <span>↗</span></Link><Link className="text-link" to="/favorites">Моя коллекция <span>→</span></Link></div><div className="hero-note"><span className="hero-note-dot" /> 15 фильмов в подборке <span className="note-divider">/</span> Обновляемая коллекция</div></div><div className="hero-art"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-poster poster-back"><img src="https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg" alt="Постер Тёмный рыцарь"/></div><div className="hero-poster poster-front"><img src="https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg" alt="Постер Начало"/></div><div className="hero-rating-card"><span>★</span><div><strong>9.0</strong><small>выбор зрителей</small></div></div></div></section>
    <section className="section-block"><div className="section-heading"><div><div className="eyebrow">ВЫБОР РЕДАКЦИИ</div><h2>Фильмы, с которых <em>стоит начать</em></h2></div><Link to="/movies" className="text-link">Весь каталог <span>→</span></Link></div>{isLoading ? <div className="loading-page"><span className="spinner" /></div> : <MovieGrid movies={data.slice(0, 4)} />}</section>
  </>
}
