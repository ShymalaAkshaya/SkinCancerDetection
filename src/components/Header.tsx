
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, LogIn } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';
import LoginModal from './LoginModal';
import SignupModal from './SignupModal';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [signupModalOpen, setSignupModalOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <header className="bg-white shadow-md fixed w-full top-0 z-50">
      <div className="container mx-auto px-4 py-2 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2" onClick={closeMobileMenu}>
          <div className="w-10 h-10 bg-derma-purple rounded-full flex items-center justify-center text-white font-bold text-xl">
            DV
          </div>
          <span className="text-xl font-bold text-derma-purple">DermaVision<span className="text-derma-dark-purple">Aware</span></span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <Link 
            to="/" 
            className={`font-medium transition-colors hover:text-derma-purple ${isActive('/') ? 'text-derma-purple' : 'text-gray-700'}`}
          >
            Home
          </Link>
          <Link 
            to="/detection" 
            className={`font-medium transition-colors hover:text-derma-purple ${isActive('/detection') ? 'text-derma-purple' : 'text-gray-700'}`}
          >
            Detection
          </Link>
          <Link 
            to="/skin-care-tips" 
            className={`font-medium transition-colors hover:text-derma-purple ${isActive('/skin-care-tips') ? 'text-derma-purple' : 'text-gray-700'}`}
          >
            Skin Care Tips
          </Link>
          <Link 
            to="/doctor-consultation" 
            className={`font-medium transition-colors hover:text-derma-purple ${isActive('/doctor-consultation') ? 'text-derma-purple' : 'text-gray-700'}`}
          >
            Doctor Consultation
          </Link>
        </nav>

        {/* Auth Buttons */}
        <div className="hidden md:flex items-center space-x-4">
          {isAuthenticated ? (
            <div className="flex items-center space-x-3">
              <span className="text-sm font-medium text-gray-700">Hi, {user?.username}</span>
              <Button 
                variant="outline" 
                className="border-derma-purple text-derma-purple hover:bg-derma-soft-purple"
                onClick={logout}
              >
                Logout
              </Button>
            </div>
          ) : (
            <>
              <Button 
                variant="outline" 
                className="border-derma-purple text-derma-purple hover:bg-derma-soft-purple"
                onClick={() => setLoginModalOpen(true)}
              >
                <LogIn className="w-4 h-4 mr-2" /> Login
              </Button>
              <Button 
                className="bg-derma-purple hover:bg-derma-deep-purple text-white"
                onClick={() => setSignupModalOpen(true)}
              >
                <User className="w-4 h-4 mr-2" /> Sign Up
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-gray-700" onClick={toggleMobileMenu}>
          {mobileMenuOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <Menu className="w-6 h-6" />
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="container mx-auto px-4 py-2 flex flex-col">
            <Link 
              to="/" 
              className={`py-3 font-medium text-lg hover:text-derma-purple ${isActive('/') ? 'text-derma-purple' : 'text-gray-700'}`}
              onClick={closeMobileMenu}
            >
              Home
            </Link>
            <Link 
              to="/detection" 
              className={`py-3 font-medium text-lg hover:text-derma-purple ${isActive('/detection') ? 'text-derma-purple' : 'text-gray-700'}`}
              onClick={closeMobileMenu}
            >
              Detection
            </Link>
            <Link 
              to="/skin-care-tips" 
              className={`py-3 font-medium text-lg hover:text-derma-purple ${isActive('/skin-care-tips') ? 'text-derma-purple' : 'text-gray-700'}`}
              onClick={closeMobileMenu}
            >
              Skin Care Tips
            </Link>
            <Link 
              to="/doctor-consultation" 
              className={`py-3 font-medium text-lg hover:text-derma-purple ${isActive('/doctor-consultation') ? 'text-derma-purple' : 'text-gray-700'}`}
              onClick={closeMobileMenu}
            >
              Doctor Consultation
            </Link>
            
            {/* Mobile Auth Buttons */}
            <div className="mt-4 flex flex-col space-y-2">
              {isAuthenticated ? (
                <>
                  <div className="text-sm font-medium text-gray-700 py-1">Hi, {user?.username}</div>
                  <Button 
                    variant="outline" 
                    className="border-derma-purple text-derma-purple hover:bg-derma-soft-purple"
                    onClick={() => {
                      logout();
                      closeMobileMenu();
                    }}
                  >
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button 
                    variant="outline" 
                    className="border-derma-purple text-derma-purple hover:bg-derma-soft-purple w-full"
                    onClick={() => {
                      setLoginModalOpen(true);
                      closeMobileMenu();
                    }}
                  >
                    <LogIn className="w-4 h-4 mr-2" /> Login
                  </Button>
                  <Button 
                    className="bg-derma-purple hover:bg-derma-deep-purple text-white w-full"
                    onClick={() => {
                      setSignupModalOpen(true);
                      closeMobileMenu();
                    }}
                  >
                    <User className="w-4 h-4 mr-2" /> Sign Up
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Auth Modals */}
      <LoginModal 
        isOpen={loginModalOpen} 
        onClose={() => setLoginModalOpen(false)}
        onOpenSignup={() => {
          setLoginModalOpen(false);
          setSignupModalOpen(true);
        }} 
      />
      <SignupModal 
        isOpen={signupModalOpen} 
        onClose={() => setSignupModalOpen(false)} 
        onOpenLogin={() => {
          setSignupModalOpen(false);
          setLoginModalOpen(true);
        }}
      />
    </header>
  );
};

export default Header;
