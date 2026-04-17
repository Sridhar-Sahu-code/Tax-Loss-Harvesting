import React from 'react';
import Koinx from '../assets/Koinx.png';

const Navbar = () => (
  <nav className="w-full bg-[#181e28] border-b border-[#252a34] px-17 py-4 h-15">
    <img src={Koinx} alt="KoinX®" className="h-6" />
  </nav>
);

export default Navbar;