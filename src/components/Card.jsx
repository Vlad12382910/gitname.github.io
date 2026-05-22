export default function Card({ painting }) {
  return (
    <div className="card">
      <div className="card-inner">
        <img src={painting.image} alt={painting.title} />
      </div>
      <div className="card-content">
        <div className="content-flex-wrapper">
          <div className="text-container">
            <div className="text-wrapper">
              <div className="state-default">
                <h3 className="main-title">{painting.title}</h3>
                <p className="year">{painting.year}</p>
              </div>
              <div className="state-hover">
                <h3 className="hover-title">{painting.artist}</h3>
                <p className="year hover-location">{painting.location}</p>
              </div>
            </div>
          </div>
          <div className="mobile-arrow">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}