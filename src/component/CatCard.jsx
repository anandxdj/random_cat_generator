const CatCard = ({ cat }) => {
  if (!cat) return null;

  const renderSimpleBar = (count, max = 5) => {
    const active = Math.min(Math.max(count || 0, 0), max);
    return (
      <div className="simple-bar-track">
        <div className="simple-bar-fill" style={{ width: `${(active / max) * 100}%` }}></div>
      </div>
    );
  };

  return (
    <div className="minimal-card">
      <div className="minimal-visual">
        <img src={cat.image} alt={cat.name} className="minimal-img" />
        <div className="minimal-badge">{cat.origin}</div>
      </div>
      
      <div className="minimal-content">
        <h2 className="minimal-name">{cat.name}</h2>
        
        <div className="minimal-stats-row">
          <span>{cat.life_span} YRS</span>
          <span>{cat.weight?.metric} KG</span>
          {cat.hypoallergenic === 1 && <span>HYPOALLERGENIC</span>}
        </div>
        
        <p className="minimal-desc">{cat.description}</p>
        
        <div className="minimal-tags">
          {cat.temperament?.split(',').map((item, index) => (
            <span key={index} className="minimal-tag">{item.trim()}</span>
          ))}
        </div>

        <div className="minimal-metrics">
          <div className="metric">
            <div className="metric-header"><span>INTELLIGENCE</span> <span>{cat.intelligence}/5</span></div>
            {renderSimpleBar(cat.intelligence)}
          </div>
          <div className="metric">
            <div className="metric-header"><span>AFFECTION</span> <span>{cat.affection_level}/5</span></div>
            {renderSimpleBar(cat.affection_level)}
          </div>
          <div className="metric">
            <div className="metric-header"><span>ENERGY</span> <span>{cat.energy_level}/5</span></div>
            {renderSimpleBar(cat.energy_level)}
          </div>
          <div className="metric">
            <div className="metric-header"><span>SOCIAL</span> <span>{cat.social_needs}/5</span></div>
            {renderSimpleBar(cat.social_needs)}
          </div>
        </div>

        <div className="minimal-actions">
          <a href={cat.wikipedia_url} target="_blank" rel="noopener noreferrer" className="minimal-link">
            WIKIPEDIA ↗
          </a>
        </div>
      </div>
    </div>
  );
};

export default CatCard;
