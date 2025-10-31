import React from 'react';
import { Link } from 'react-router-dom';
import { IoMoon, IoSunny } from 'react-icons/io5';
import { useState, useEffect } from 'react';

const Header = () => {
  const [darkMode, setDarkMode] = useState(false);

  // On mount: Load theme from localStorage or system preference
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = savedTheme === 'dark' || (!savedTheme && prefersDark);

    setDarkMode(isDark);
    document.documentElement.classList.toggle('dark', isDark);
  }, []);

  // Toggle function
  const toggleTheme = () => {
    const newDarkMode = !darkMode;
    setDarkMode(newDarkMode);
    document.documentElement.classList.toggle('dark', newDarkMode);
    localStorage.setItem('theme', newDarkMode ? 'dark' : 'light');
  };

  return (
    <header className="bg-gray-800 dark:bg-gray-900 text-white p-4 sticky top-0 z-50 shadow-md">
      <div className="container mx-auto flex justify-between items-center">
        {/* Logo */}
        <div className="text-2xl font-bold text-primary">GymFlex</div>

        {/* Nav Links */}
        <nav className="hidden md:flex space-x-6 items-center">
          <Link to="/" className="hover:text-primary transition">Home</Link>
          <Link to="/classes" className="hover:text-primary transition">Classes</Link>
          <Link to="/trainers" className="hover:text-primary transition">Trainers</Link>
          <Link to="/pricing" className="hover:text-primary transition">Pricing</Link>
          <Link to="/contact" className="hover:text-primary transition">Contact</Link>

          {/* Theme Toggle Button */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-700 dark:bg-gray-800 hover:bg-gray-600 dark:hover:bg-gray-700 transition ml-4"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <IoSunny className="w-5 h-5 text-yellow-400" />
            ) : (
              <IoMoon className="w-5 h-5 text-gray-300" />
            )}
          </button>
        </nav>

        {/* Mobile Menu Button (Optional - add later if needed) */}
        <div className="md:hidden">
          {/* Hamburger icon can go here later */}
        </div>
      </div>
    </header>
  );
};

export default Header;