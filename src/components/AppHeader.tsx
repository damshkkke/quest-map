import { SlidersHorizontal } from 'lucide-react';

interface Props {
  view: 'map' | 'list';
  onViewChange: (view: 'map' | 'list') => void;
  onOpenFilter: () => void;
  filterActive: boolean;
}

export function AppHeader({ view, onViewChange, onOpenFilter, filterActive }: Props) {
  return (
    <header className="app-header">
      <h1 className="app-header__title">
        <span className="app-header__icon">⚔</span>
        <span className="app-header__text">MyQuest Map</span>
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

      <button
        type="button"
        className={`filter-btn ${filterActive ? 'is-active' : ''}`}
        onClick={onOpenFilter}
        aria-label="Открыть фильтр"
      >
        <SlidersHorizontal size={18} />
        {filterActive && <span className="filter-btn__dot" />}
      </button>
    </header>
  );
}