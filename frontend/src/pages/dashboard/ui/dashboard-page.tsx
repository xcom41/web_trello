import { useState } from 'react';
import { ArrowRight, LayoutDashboard, Plus, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatDate } from '../../../shared/lib/format';
import { Button, InlineError, LoadingState } from '../../../shared/ui';
import { useWorkspace } from '../../../widgets/workspace-shell';

export function DashboardPage() {
  const { boards, boardsLoading, boardError, refreshBoards, openCreateBoard } = useWorkspace();
  const [search, setSearch] = useState('');
  const filtered = boards.filter(board => board.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="page dashboard-page">
      <header className="directory-heading">
        <div><h1>Доски</h1><span className="directory-count">Всего: {boards.length}</span></div>
        <Button icon={<Plus size={17} />} onClick={openCreateBoard}>Новая доска</Button>
      </header>
      <section className="directory">
        <div className="directory-tools"><label className="board-search"><Search size={16} /><input aria-label="Поиск досок" placeholder="Поиск" value={search} onChange={event => setSearch(event.target.value)} /></label></div>
        {boardError && <div className="dashboard-load-error"><InlineError>{boardError}</InlineError><Button variant="secondary" onClick={() => void refreshBoards()}>Повторить</Button></div>}
        {boardsLoading && !boards.length && <LoadingState label="Загрузка…" />}
        {!boardsLoading && !boardError && !filtered.length && <div className="directory-empty">{search ? 'Ничего не найдено' : 'Нет досок'}</div>}
        {filtered.length > 0 && <div className="directory-list">
          <div className="directory-labels"><span>Название</span><span>Обновлено</span><span /></div>
          {filtered.map(board => <Link className="directory-row" key={board.id} to={`/boards/${board.id}`}>
            <div className="directory-name"><span className="directory-icon"><LayoutDashboard size={20} /></span><div><strong>{board.name}</strong>{board.description?.trim() && <p>{board.description}</p>}</div></div>
            <span className="directory-date">{formatDate(board.updated_at)}</span><ArrowRight size={17} />
          </Link>)}
        </div>}
      </section>
    </div>
  );
}
