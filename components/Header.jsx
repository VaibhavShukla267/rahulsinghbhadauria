"use client";
import React from 'react';
import NavBar from './NavBar';

function Header() {
  return (
    <header className="sticky top-0 z-50 w-full bg-[#FDFBF7]/95 backdrop-blur-sm border-b border-[#1F1B16]/10">
      <NavBar />
    </header>
  );
}

export default Header;
