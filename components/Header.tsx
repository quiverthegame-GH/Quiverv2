import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-7xl font-black tracking-tighter text-brand-white">
        QUIVER!
      </h1>
      <p className="text-brand-white/80 mt-1">Not Your Grandma's Quiz Game (Unless She's Brutal)</p>
    </header>
  );
};

export default Header;