import { Link } from 'react-router-dom'
export default function NotFoundPage() { return <div className="not-found"><div className="not-found-code">404</div><div className="eyebrow">ТАКОЙ СЦЕНЫ НЕТ В СЦЕНАРИИ</div><h1>Страница не найдена</h1><p>Возможно, ссылка устарела или адрес был введён с ошибкой.</p><Link className="button button-primary" to="/">На главную</Link></div> }
