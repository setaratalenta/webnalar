import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Menu, X, Download, Calendar, LogIn } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  const educationSubmenu = [
    { name: 'Pendidikan Dasar', path: '/xr-pendidikan/dasar' },
    { name: 'Pendidikan Menengah', path: '/xr-pendidikan/menengah' },
    { name: 'Pendidikan Kejuruan', path: '/xr-pendidikan/kejuruan' },
    { name: 'Pendidikan Tinggi', path: '/xr-pendidikan/tinggi' },
    { name: 'Pendidikan Industri', path: '/xr-pendidikan/industri' },
    { name: 'Pendidikan Militer', path: '/xr-pendidikan/militer' },
  ];

  return (
    <nav className="bg-white shadow-md fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="text-2xl font-bold text-blue-600">
              NalarXR
            </Link>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600 px-3 py-2 font-medium">
              Beranda
            </Link>

            {/* Dropdown Menu */}
            <div className="relative group">
              <button
                className="flex items-center text-gray-700 hover:text-blue-600 px-3 py-2 font-medium focus:outline-none"
                onClick={toggleDropdown}
                onMouseEnter={() => setIsDropdownOpen(true)}
              >
                XR Pendidikan
                <ChevronDown className="ml-1 h-4 w-4" />
              </button>
              
              {/* Dropdown Content */}
              <div 
                className={`absolute left-0 mt-0 w-56 bg-white rounded-md shadow-lg ring-1 ring-black ring-opacity-5 transition-all duration-200 ease-out ${
                  isDropdownOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                } group-hover:opacity-100 group-hover:visible group-hover:translate-y-0`}
                onMouseLeave={() => setIsDropdownOpen(false)}
              >
                <div className="py-1">
                  {educationSubmenu.map((item) => (
                    <Link
                      key={item.name}
                      to={item.path}
                      className="block px-4 py-2 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      {item.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/manajemen-kelas" className="text-gray-700 hover:text-blue-600 px-3 py-2 font-medium">
              LMS
            </Link>
            <Link to="/produk" className="text-gray-700 hover:text-blue-600 px-3 py-2 font-medium">
              Produk
            </Link>
            <Link to="/artikel" className="text-gray-700 hover:text-blue-600 px-3 py-2 font-medium">
              Artikel
            </Link>
            <Link to="/kontak" className="text-gray-700 hover:text-blue-600 px-3 py-2 font-medium">
              Kontak
            </Link>
          </div>

          {/* Right Side Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <a
              href="#" // Placeholder for download link
              className="flex items-center px-4 py-2 border border-blue-600 text-blue-600 rounded-lg hover:bg-blue-50 transition-colors"
            >
              <Download className="w-4 h-4 mr-2" />
              Download
            </a>
            <Link
              to="/kontak?agenda=demo"
              className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
            >
              <Calendar className="w-4 h-4 mr-2" />
              Demo
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 hover:text-blue-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">
              Beranda
            </Link>
            
            <div className="px-3 py-2">
              <div className="font-medium text-gray-900 mb-2">XR Pendidikan</div>
              <div className="pl-4 space-y-1 border-l-2 border-gray-200">
                {educationSubmenu.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    className="block px-3 py-2 text-sm text-gray-600 hover:text-blue-600"
                  >
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/manajemen-kelas" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">
              LMS
            </Link>
            <Link to="/produk" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">
              Produk
            </Link>
            <Link to="/artikel" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">
              Artikel
            </Link>
            <Link to="/kontak" className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50">
              Kontak
            </Link>
            
            <div className="pt-4 pb-2 space-y-2">
              <a href="#" className="flex items-center w-full px-3 py-2 text-blue-600 font-medium border border-blue-200 rounded-lg bg-blue-50">
                <Download className="w-4 h-4 mr-2" />
                Download Profile
              </a>
              <Link to="/kontak?agenda=demo" className="flex items-center w-full px-3 py-2 text-white font-medium bg-blue-600 rounded-lg">
                <Calendar className="w-4 h-4 mr-2" />
                Jadwalkan Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
