import React from 'react';

const Navbar = ({ currentView, setCurrentView, savedCount }) => {
  return (
    <nav className="navbar">
      <div className="nav-logo" onClick={() => setCurrentView('home')}>
        🎓 PlacementPortal
      </div>
      <div className="nav-links">
        <button 
          className={currentView === 'home' ? 'active' : ''} 
          onClick={() => setCurrentView('home')}
        >
          Home
        </button>
        <button 
          className={currentView === 'saved' ? 'active' : ''} 
          onClick={() => setCurrentView('saved')}
        >
          Saved Jobs <span className="badge">{savedCount}</span>
        </button>
      </div>
    </nav>
  );
};

export default Navbar;