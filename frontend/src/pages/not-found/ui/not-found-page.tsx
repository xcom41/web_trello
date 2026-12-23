import { ArrowLeft, CircleHelp } from 'lucide-react';
import { Link } from 'react-router-dom';

export function NotFoundPage() {
  return (
    <main className="not-found-page">
      <span className="not-found-icon">
        <CircleHelp size={28} />
      </span>
      <h1>Страница не найдена</h1>
      <Link className="button button--primary" to="/">
        <ArrowLeft size={16} /> К доскам
      </Link>
    </main>
  );
}
