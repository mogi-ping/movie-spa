import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getMovies, genres } from '../../shared/api/movies'
import { useDebounce } from '../../features/movie-search/useDebounce'
import MovieGrid from '../../shared/ui/MovieGrid'
export default function MoviesPage() {
  const [search, setSearch] = useState('')
  const [genre, setGenre] = useState('Все жанры')
  const [sort, setSort] = useState('rating')
  const debouncedSearch = useDebounce(search, 400)
  const queryKey = useMemo(() => ['movies', { search: debouncedSearch, genre, sort }], [debouncedSearch, genre, sort])
  const { data = [], isLoading, isError, error, isFetching } = useQuery({ queryKey, queryFn: () => getMovies({ search: debouncedSearch, genre, sort }) })
  return <section className="catalog-page"><div className="page-intro"><div className="eyebrow">КОЛЛЕКЦИЯ КИНОТЕКИ</div><h1>Каталог <em>фильмов</em></h1><p>Выбирайте историю под своё настроение.</p></div>
    <div className="catalog-toolbar"><label className="search-box"><span>⌕</span><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Название фильма..." aria-label="Поиск по названию" />{search && <button onClick={() => setSearch('')} aria-label="Очистить поиск">×</button>}</label><select value={genre} onChange={e => setGenre(e.target.value)} aria-label="Фильтр по жанру">{genres.map(item => <option key={item}>{item}</option>)}</select><select value={sort} onChange={e => setSort(e.target.value)} aria-label="Сортировка"><option value="rating">По рейтингу</option><option value="year">Сначала новые</option><option value="title">По названию</option></select></div>
    <div className="results-line"><span>{isFetching && !isLoading ? 'Обновляем результаты...' : `Найдено фильмов: ${data.length}`}</span><span>ПОИСК С ЗАДЕРЖКОЙ 400 МС</span></div>
    {isError ? <div className="error-state"><h3>Не удалось загрузить фильмы</h3><p>{error.message}</p><button className="button button-outline" onClick={() => window.location.reload()}>Повторить</button></div> : isLoading ? <div className="loading-page"><span className="spinner" />Загружаем каталог...</div> : <MovieGrid movies={data} />}
  </section>
}
