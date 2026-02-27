import React, { useState } from 'react';
import { Menu, X, Phone, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

// logo image added in src/images/logo.jpg
import logo from '../images/logo.jpg';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-black shadow-md sticky top-0 z-50 border-b border-lime-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center gap-2">
              {/* actual logo from src/images */}
              <img src={logo} alt="GMC logo" className="w-12 h-12 object-contain" />
              <div className="hidden md:block">
                <h1 className="text-xl font-bold text-white">Gautam Maths Classes</h1>
                <p className="text-xs text-lime-400">Building Strong Foundations</p>
              </div>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-300 hover:text-lime-400 font-medium transition-colors">Home</Link>
            <a href="#about" className="text-gray-300 hover:text-lime-400 font-medium transition-colors">About</a>
            <a href="#courses" className="text-gray-300 hover:text-lime-400 font-medium transition-colors">Courses</a>
            <a href="#reviews" className="text-gray-300 hover:text-lime-400 font-medium transition-colors">Reviews</a>
            <a href="#contact" className="text-gray-300 hover:text-lime-400 font-medium transition-colors">Contact</a>
            <a 
              href="tel:07898790123" 
              className="bg-lime-500 text-black font-bold px-4 py-2 rounded-full flex items-center gap-2 hover:bg-lime-400 transition-colors"
            >
              <Phone size={18} />
              <span>Call Now</span>
            </a>
          </div>

          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-300 hover:text-lime-400 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-zinc-900 border-t border-zinc-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link 
              to="/" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-lime-400 hover:bg-zinc-800"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <a 
              href="#about" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-lime-400 hover:bg-zinc-800"
              onClick={() => setIsOpen(false)}
            >
              About
            </a>
            <a 
              href="#courses" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-lime-400 hover:bg-zinc-800"
              onClick={() => setIsOpen(false)}
            >
              Courses
            </a>
            <a 
              href="#reviews" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-lime-400 hover:bg-zinc-800"
              onClick={() => setIsOpen(false)}
            >
              Reviews
            </a>
            <a 
              href="#contact" 
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-lime-400 hover:bg-zinc-800"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
