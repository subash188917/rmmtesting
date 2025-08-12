
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect, useState } from "react";
import { HiMenu, HiX, HiHome, HiSearch, HiUserGroup } from "react-icons/hi";
import { AuthContext } from "../context/AuthContext";
import { FaUser, FaCog, FaSignOutAlt } from "react-icons/fa";
import logo from "../assets/Logo with name.png"; // Adjust the path as necessary
import { HiBell } from "react-icons/hi";


const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setDropdownOpen(false);
  }, [location]);

  const protectedNavigate = (path) => {
    if (user) {
      navigate(path);
    } else {
      navigate("/login");
    }
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-4 py-2 shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
<div className="cursor-pointer" onClick={() => navigate("/")}>
  <img 
    src={logo} 
    alt="RM Matrimony" 
    className="h-12"  // Adjust height as needed
  />
</div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-6">
          <Link
            to="/"
            className={`flex items-center space-x-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              location.pathname === "/"
                ? "text-red-600 bg-red-50 font-semibold"
                : "text-gray-700 hover:text-red-600 hover:bg-gray-50"
            }`}
          >
            <HiHome className="h-4 w-4" />
            <span>Home</span>
          </Link>

          <button
            onClick={() => protectedNavigate("/search")}
            className={`flex items-center space-x-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              location.pathname === "/search"
                ? "text-red-600 bg-red-50 font-semibold"
                : "text-gray-700 hover:text-red-600 hover:bg-gray-50"
            }`}
          >
            <HiSearch className="h-4 w-4" />
            <span>Search</span>
          </button>

          <button
            onClick={() => protectedNavigate("/matches")}
            className={`flex items-center space-x-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              location.pathname === "/matches"
                ? "text-red-600 bg-red-50 font-semibold"
                : "text-gray-700 hover:text-red-600 hover:bg-gray-50"
            }`}
          >
            <HiUserGroup className="h-4 w-4" />
            <span>Matches</span>
          </button>
{/* Notification Icon */}
{user ? (
  <button
  onClick={() => navigate("/notifications")}
  className="relative mr-4 p-2 rounded-full hover:bg-gray-100 transition"
  title="Notifications"
>
  <HiBell className="h-6 w-6 text-gray-700" />
  {/* Badge indicator (example static red dot) */}
  <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-600 animate-ping"></span>
  <span className="absolute top-0 right-0 block h-2 w-2 rounded-full bg-red-600"></span>
</button>
):<></>}


          {user ? (
            <div className="relative">
              
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="flex items-center space-x-2 text-sm font-medium bg-red-600 text-white px-4 py-2 rounded-full hover:bg-red-700 transition"
              >
                <FaUser />
                <span>{user.name || "John Doe"}</span>
              </button>

              {dropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50">
                  <Link
                    to="/profile"
                    className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    <FaUser className="mr-2" />
                    My Profile
                  </Link>
                  <Link
                    to="/settings"
                    className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    <FaCog className="mr-2" />
                    Settings
                  </Link>
                  <button
                    onClick={() => {
                      logout();
                      navigate("/login");
                    }}
                    className="w-full text-left flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100"
                  >
                    <FaSignOutAlt className="mr-2" />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link
                to="/login"
                className="text-gray-700 hover:text-red-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-semibold transition-colors"
              >
                Join Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <div className="md:hidden">
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-gray-700 focus:outline-none"
          >
            {isMobileMenuOpen ? <HiX size={24} /> : <HiMenu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden mt-2 space-y-2 px-2">
          <Link
            to="/"
            className={`block px-4 py-2 rounded-md text-sm font-medium ${
              location.pathname === "/"
                ? "text-red-600 bg-red-50 font-semibold"
                : "text-gray-700 hover:text-red-600 hover:bg-gray-50"
            }`}
          >
            Home
          </Link>
          <button
            onClick={() => protectedNavigate("/search")}
            className="w-full text-left block px-4 py-2 text-gray-700 hover:text-red-600 text-sm rounded-md"
          >
            Search
          </button>
          <button
            onClick={() => protectedNavigate("/matches")}
            className="w-full text-left block px-4 py-2 text-gray-700 hover:text-red-600 text-sm rounded-md"
          >
            Matches
          </button>

          {user ? (
            <>
              <Link
                to="/profile"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm rounded-md"
              >
                My Profile
              </Link>
              <Link
                to="/settings"
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm rounded-md"
              >
                Settings
              </Link>
              <button
                onClick={() => {
                  logout();
                  navigate("/login");
                }}
                className="block px-4 py-2 text-gray-700 hover:bg-gray-100 text-sm rounded-md w-full text-left"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                className="block px-4 py-2 text-gray-700 hover:text-red-600 text-sm rounded-md"
              >
                Login
              </Link>
              <Link
                to="/register"
                className="block px-4 py-2 bg-red-600 text-white rounded-md text-sm text-center hover:bg-red-700"
              >
                Join Now
              </Link>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
