import React from 'react';
import './Card.css';

const Card = ({ title, value, icon: Icon, color, trend }) => {
  return (
    <div className="stat-card" style={{ borderLeft: `4px solid ${color}` }}>
      <div className="card-content">
        <div className="card-text">
          <p className="card-label">{title}</p>
          <h3 className="card-value">{value}</h3>
          {trend && (
            <span className={`trend ${trend.type}`}>
              {trend.type === 'up' ? '↑' : '↓'} {trend.value}
            </span>
          )}
        </div>
        <div className="card-icon" style={{ background: `${color}20`, color }}>
          <Icon size={32} />
        </div>
      </div>
    </div>
  );
};

export default Card;