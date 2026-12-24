interface Props {
  view: 'map' | 'list';
  onViewChange: (view: 'map' | 'list') => void;
}

export function AppHeader({ view, onViewChange }: Props) {
  return (
    <header className="app-header">
      <h1 className="app-header__title">
        <span className="app-header__icon">⚔</span>
        MyQuest Map
      </h1>
      <div className="view-switch" role="tablist">
        <button
          role="tab"
          aria-selected={view === 'map'}
          className={`view-switch__btn ${view === 'map' ? 'is-active' : ''}`}
          onClick={() => onViewChange('map')}
        >
          Карта
        </button>
        <button
          role="tab"
          aria-selected={view === 'list'}
          className={`view-switch__btn ${view === 'list' ? 'is-active' : ''}`}
          onClick={() => onViewChange('list')}
        >
          Список
        </button>
      </div>
    </header>
  );
}