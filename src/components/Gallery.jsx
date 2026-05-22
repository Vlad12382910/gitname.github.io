import Card from './Card';
import { useMemo } from 'react';
import { paintings } from '../data/paintings';

export default function Gallery({ search, filters }) {
  
  const filteredPaintings = useMemo(() => {
    return paintings.filter(p => {
      const matchSearch = !search || 
        p.title.toLowerCase().includes(search.toLowerCase());
      
      const matchArtist = !filters.artist || p.artist === filters.artist;
      const matchLocation = !filters.location || p.location === filters.location;
      
      const matchYearFrom = !filters.yearFrom || p.year >= Number(filters.yearFrom);
      const matchYearTo = !filters.yearTo || p.year <= Number(filters.yearTo);

      return matchSearch && matchArtist && matchLocation && matchYearFrom && matchYearTo;
    });
  }, [search, filters]);

  if (filteredPaintings.length === 0) {
    return <p className="empty-message">Ничего не найдено</p>;
  }

  return (
    <div className="grid">
      {filteredPaintings.map(painting => (
        <Card key={painting.id} painting={painting} />
      ))}
    </div>
  );
}