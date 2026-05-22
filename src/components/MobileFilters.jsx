import { useState } from 'react';
import { paintings } from '../data/paintings';

const allArtists = [...new Set(paintings.map(p => p.artist))];
const allLocations = [...new Set(paintings.map(p => p.location))];

export default function MobileFilters({ filters, setFilters, onClose }) {
  const [localFilters, setLocalFilters] = useState(filters);

  const applyFilters = () => {
    setFilters(localFilters);
    onClose();
  };

  const clearFilters = () => {
    const empty = { artist: '', location: '', yearFrom: '', yearTo: '' };
    setLocalFilters(empty);
    setFilters(empty);
    onClose();
  };

  return (
    <div className="mobile-menu-overlay" onClick={onClose}>
      <div className="mobile-menu" onClick={e => e.stopPropagation()}>
        <div className="mobile-menu-header">
          <button className="close-menu" onClick={onClose}>✕</button>
        </div>

        <div className="mobile-filters">
          <details open={!!localFilters.artist}>
            <summary>ARTIST <span className="toggle-icon"></span></summary>
            <select 
              className="custom-select-mobile"
              value={localFilters.artist} 
              onChange={e => setLocalFilters({...localFilters, artist: e.target.value})}
            >
              <option value="">Все художники</option>
              {allArtists.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </details>

          <details open={!!localFilters.location}>
            <summary>LOCATION <span className="toggle-icon"></span></summary>
            <select 
              className="custom-select-mobile"
              value={localFilters.location} 
              onChange={e => setLocalFilters({...localFilters, location: e.target.value})}
            >
              <option value="">Все локации</option>
              {allLocations.map(l => <option key={l} value={l}>{l}</option>)}
            </select>
          </details>

          <details open={!!localFilters.yearFrom || !!localFilters.yearTo}>
            <summary>YEARS <span className="toggle-icon"></span></summary>
            <div className="years-inputs-mobile">
              <input 
                type="number" 
                placeholder="От" 
                value={localFilters.yearFrom}
                onChange={e => setLocalFilters({...localFilters, yearFrom: e.target.value})}
              />
              <span>—</span>
              <input 
                type="number" 
                placeholder="До" 
                value={localFilters.yearTo}
                onChange={e => setLocalFilters({...localFilters, yearTo: e.target.value})}
              />
            </div>
          </details>
        </div>

        <div className="mobile-menu-actions">
          <button className="btn-primary-mobile" onClick={applyFilters}>ПОКАЗАТЬ РЕЗУЛЬТАТЫ</button>
          <button className="btn-secondary-mobile" onClick={clearFilters}>ОЧИСТИТЬ</button>
        </div>
      </div>
    </div>
  );
}