// Локальный мок API: имитирует сетевой запрос и может работать без ключей и интернета.
const movies = [
  { id: '1', title: 'Побег из Шоушенка', originalTitle: 'The Shawshank Redemption', year: 1994, genre: 'Драма', rating: 9.1, duration: '2 ч 22 мин', director: 'Фрэнк Дарабонт', country: 'США', description: 'История Энди Дюфрейна, банкира, которого приговорили к пожизненному заключению. Даже за тюремными стенами он не теряет надежды и постепенно меняет жизнь людей вокруг себя.', poster: 'https://image.tmdb.org/t/p/w500/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', backdrop: 'https://image.tmdb.org/t/p/w1280/iNh3BivHyg5sqrpJ9x8b8gZ6p2x.jpg' },
  { id: '2', title: 'Крёстный отец', originalTitle: 'The Godfather', year: 1972, genre: 'Криминал', rating: 9.2, duration: '2 ч 55 мин', director: 'Фрэнсис Форд Коппола', country: 'США', description: 'Эпическая сага о семье Корлеоне. Дон Вито управляет криминальной империей, а его сын Майкл постепенно оказывается втянут в семейное дело.', poster: 'https://image.tmdb.org/t/p/w500/3bhkrj58Vtu7enYsRolD1fZdja1.jpg' },
  { id: '3', title: 'Тёмный рыцарь', originalTitle: 'The Dark Knight', year: 2008, genre: 'Боевик', rating: 9.0, duration: '2 ч 32 мин', director: 'Кристофер Нолан', country: 'США', description: 'Бэтмен вступает в противостояние с Джокером — преступником, который стремится погрузить Готэм в хаос и проверить моральные принципы его жителей.', poster: 'https://image.tmdb.org/t/p/w500/qJ2tW6WMUDux911r6m7haRef0WH.jpg' },
  { id: '4', title: 'Криминальное чтиво', originalTitle: 'Pulp Fiction', year: 1994, genre: 'Криминал', rating: 8.9, duration: '2 ч 34 мин', director: 'Квентин Тарантино', country: 'США', description: 'Несколько переплетающихся историй из жизни преступников Лос-Анджелеса, рассказанных в необычном порядке.', poster: 'https://image.tmdb.org/t/p/w500/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg' },
  { id: '5', title: 'Начало', originalTitle: 'Inception', year: 2010, genre: 'Фантастика', rating: 8.8, duration: '2 ч 28 мин', director: 'Кристофер Нолан', country: 'США', description: 'Команда специалистов проникает в сны людей, чтобы похищать секреты. На этот раз им предстоит выполнить почти невозможную задачу — внедрить идею.', poster: 'https://image.tmdb.org/t/p/w500/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg' },
  { id: '6', title: 'Форрест Гамп', originalTitle: 'Forrest Gump', year: 1994, genre: 'Драма', rating: 8.8, duration: '2 ч 22 мин', director: 'Роберт Земекис', country: 'США', description: 'Форрест Гамп с добрым сердцем и необычной судьбой оказывается участником важнейших событий американской истории.', poster: 'https://image.tmdb.org/t/p/w500/arw2vcBveWOVZr6pxd9XTd1TdQa.jpg' },
  { id: '7', title: 'Матрица', originalTitle: 'The Matrix', year: 1999, genre: 'Фантастика', rating: 8.7, duration: '2 ч 16 мин', director: 'Лана и Лилли Вачовски', country: 'США', description: 'Хакер Нео узнаёт, что привычная реальность — искусственная конструкция, созданная машинами.', poster: 'https://image.tmdb.org/t/p/w500/f89IY9b1j5pF3bW6h5p6J6p6p6p.jpg' },
  { id: '8', title: 'Интерстеллар', originalTitle: 'Interstellar', year: 2014, genre: 'Фантастика', rating: 8.6, duration: '2 ч 49 мин', director: 'Кристофер Нолан', country: 'США', description: 'Группа исследователей отправляется за пределы Солнечной системы в поисках нового дома для человечества.', poster: 'https://image.tmdb.org/t/p/w500/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg' },
  { id: '9', title: 'Паразиты', originalTitle: 'Gisaengchung', year: 2019, genre: 'Триллер', rating: 8.5, duration: '2 ч 12 мин', director: 'Пон Джун-хо', country: 'Южная Корея', description: 'Бедная семья постепенно проникает в дом богатых людей, выдавая себя за квалифицированных работников.', poster: 'https://image.tmdb.org/t/p/w500/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg' },
  { id: '10', title: 'Гладиатор', originalTitle: 'Gladiator', year: 2000, genre: 'Боевик', rating: 8.5, duration: '2 ч 35 мин', director: 'Ридли Скотт', country: 'США', description: 'Римский полководец, преданный императором, становится гладиатором и ищет справедливости на арене.', poster: 'https://image.tmdb.org/t/p/w500/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg' },
  { id: '11', title: 'Одержимость', originalTitle: 'Whiplash', year: 2014, genre: 'Драма', rating: 8.4, duration: '1 ч 47 мин', director: 'Дэмьен Шазелл', country: 'США', description: 'Молодой барабанщик поступает в престижную музыкальную консерваторию, где сталкивается с жестокими методами преподавателя.', poster: 'https://image.tmdb.org/t/p/w500/7fn624j5lj3xTme2SgiLCeuedmO.jpg' },
  { id: '12', title: 'Остров проклятых', originalTitle: 'Shutter Island', year: 2010, genre: 'Триллер', rating: 8.2, duration: '2 ч 18 мин', director: 'Мартин Скорсезе', country: 'США', description: 'Два федеральных маршала расследуют исчезновение пациентки из клиники для душевнобольных на отдалённом острове.', poster: 'https://image.tmdb.org/t/p/w500/4GDy0PHYX3VRXUeneJXgi3E2wZ.jpg' },
  { id: '13', title: 'ВАЛЛ·И', originalTitle: 'WALL·E', year: 2008, genre: 'Мультфильм', rating: 8.4, duration: '1 ч 38 мин', director: 'Эндрю Стэнтон', country: 'США', description: 'Маленький робот-уборщик остаётся на опустевшей Земле и неожиданно находит цель, которая может изменить будущее человечества.', poster: 'https://image.tmdb.org/t/p/w500/hbhFnRzzg6ZDmm8YAmxBnQpQIPh.jpg' },
  { id: '14', title: 'Джентльмены', originalTitle: 'The Gentlemen', year: 2019, genre: 'Комедия', rating: 8.1, duration: '1 ч 53 мин', director: 'Гай Ричи', country: 'Великобритания', description: 'Американский наркобарон в Лондоне решает продать свою империю, чем запускает цепочку интриг и конфликтов.', poster: 'https://image.tmdb.org/t/p/w500/jtrhTYB7xSrJxR1vusu99nvnZ1g.jpg' },
  { id: '15', title: 'Назад в будущее', originalTitle: 'Back to the Future', year: 1985, genre: 'Фантастика', rating: 8.5, duration: '1 ч 56 мин', director: 'Роберт Земекис', country: 'США', description: 'Подросток Марти Макфлай случайно отправляется в прошлое на машине времени и должен помочь своим родителям встретиться.', poster: 'https://image.tmdb.org/t/p/w500/fq3wyOs1RHyz2yfzsb4sck7aWRG.jpg' }
]

const wait = (ms = 350) => new Promise(resolve => setTimeout(resolve, ms))
export async function getMovies({ search = '', genre = 'Все жанры', sort = 'rating' } = {}) {
  await wait()
  const normalized = search.trim().toLocaleLowerCase('ru')
  let result = movies.filter(movie => movie.title.toLocaleLowerCase('ru').includes(normalized) || movie.originalTitle.toLocaleLowerCase('ru').includes(normalized))
  if (genre !== 'Все жанры') result = result.filter(movie => movie.genre === genre)
  return [...result].sort((a, b) => sort === 'year' ? b.year - a.year : sort === 'title' ? a.title.localeCompare(b.title, 'ru') : b.rating - a.rating)
}
export async function getMovieById(id) {
  await wait(250)
  const movie = movies.find(item => item.id === String(id))
  if (!movie) { const error = new Error('Фильм не найден'); error.status = 404; throw error }
  return movie
}
export async function getMoviesByIds(ids) {
  await wait(200)
  return movies.filter(movie => ids.includes(movie.id))
}
export const genres = ['Все жанры', ...new Set(movies.map(movie => movie.genre))]
