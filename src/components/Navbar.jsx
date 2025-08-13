import { useState } from "react";
import { FiSearch, FiMenu, FiX } from "react-icons/fi";
import { useNavigate } from 'react-router-dom';
import Logo from "../images/Logo.png";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLoginClick = () => {
    navigate('/login');
  };

  const handleSignupClick = () => {
    navigate('/signup');
  };

  return (
    <nav className="bg-white shadow-sm fixed top-0 left-0 w-full z-50">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">

          {/* Logo */}
          <div className="flex items-center space-x-2">
            <img src={Logo} alt="HireFy" className="w-30 h-8" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-[100px]">
            <a href="#" className="hover:text-red-500">Find Talent</a>
            <a href="#" className="hover:text-red-500">Find work</a>
            <a href="#" className="hover:text-red-500">Why Hirefy</a>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center border rounded-full px-3 py-1">
            <input
              type="text"
              placeholder="Search"
              className="outline-none text-sm"
            />
            <FiSearch className="ml-2 text-gray-500" />
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-[60px]">
            <button className="text-gray-600" onClick={handleLoginClick}>Log in</button>
            <button
              className="bg-red-500 text-white px-[30px] py-2 rounded-full hover:bg-red-600"
              onClick={handleSignupClick}
            >
              Sign up
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden px-4 pb-4 space-y-4 bg-white max-w-6xl mx-auto">
          <a href="#" className="block">Find Talent</a>
          <a href="#" className="block">Find work</a>
          <a href="#" className="block">Why Hirefy</a>

          {/* Search Bar */}
          <div className="flex items-center border rounded-full px-3 py-1">
            <input
              type="text"
              placeholder="Search"
              className="outline-none text-sm w-full"
            />
            <FiSearch className="ml-2 text-gray-500" />
          </div>

          <button
            className="block w-full text-left text-gray-600"
            onClick={handleLoginClick}
          >
            Log in
          </button>
          <button
            className="block w-full bg-red-500 text-white px-4 py-2 rounded-full hover:bg-red-600"
            onClick={handleSignupClick}
          >
            Sign up
          </button>
        </div>
      )}
    </nav>
  );
}
