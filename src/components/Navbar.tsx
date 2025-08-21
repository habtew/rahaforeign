import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, User, Briefcase, Globe, Phone, Shield } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';
import { useAdmin } from '../contexts/AdminContext';
import LanguageThemeToggle from './LanguageThemeToggle';
import AdminLogin from './AdminLogin';
import AdminDashboard from './AdminDashboard';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminDashboard, setShowAdminDashboard] = useState(false);
  const location = useLocation();
  const { t } = useLanguage();
  const { isAuthenticated } = useAdmin();

  // Listen for admin dashboard open event
  React.useEffect(() => {
    const handleOpenDashboard = () => {
      setShowAdminDashboard(true);
    };

    window.addEventListener('openAdminDashboard', handleOpenDashboard);
    return () => window.removeEventListener('openAdminDashboard', handleOpenDashboard);
  }, []);

  const isActive = (path: string) => location.pathname === path;

  const navLinks = [
    { name: t('nav.home'), path: '/' },
    { name: t('nav.about'), path: '/about' },
    { name: t('nav.contact'), path: '/contact' }
  ];

  return (
    <nav className="bg-white dark:bg-gray-800 shadow-lg sticky top-0 z-50 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-600 to-yellow-500 rounded-lg flex items-center justify-center">
              <Globe className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-800 dark:text-white">Raha Recruitment</h1>
              <p className="text-xs text-gray-600 dark:text-gray-300">Foreign Employment Agency</p>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-medium transition-colors ${
                  isActive(link.path)
                    ? 'text-green-600 dark:text-green-400 border-b-2 border-green-600 dark:border-green-400'
                    : 'text-gray-700 dark:text-gray-200 hover:text-green-600 dark:hover:text-green-400'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            {/* Admin Button */}
            <button
              onClick={() => isAuthenticated ? setShowAdminDashboard(true) : setShowAdminLogin(true)}
              className="p-2 rounded-lg border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              title={isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}
            >
              <Shield className={`w-4 h-4 ${isAuthenticated ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-gray-300'}`} />
            </button>
            <LanguageThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="lg:hidden pb-4">
            <div className="flex flex-col space-y-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    isActive(link.path)
                      ? 'bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400'
                      : 'text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t">
                <div className="px-4 py-2">
                  <button
                    onClick={() => {
                      setIsOpen(false);
                      isAuthenticated ? setShowAdminDashboard(true) : setShowAdminLogin(true);
                    }}
                    className="w-full flex items-center space-x-3 px-4 py-2 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors mb-2"
                  >
                    <Shield className={`w-5 h-5 ${isAuthenticated ? 'text-green-600 dark:text-green-400' : 'text-gray-600 dark:text-gray-300'}`} />
                    <span>{isAuthenticated ? 'Admin Dashboard' : 'Admin Login'}</span>
                  </button>
                  <LanguageThemeToggle />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Admin Login Modal */}
      {showAdminLogin && (
        <AdminLogin onClose={() => setShowAdminLogin(false)} />
      )}

      {/* Admin Dashboard Modal */}
      {showAdminDashboard && isAuthenticated && (
        <div className="fixed inset-0 bg-white dark:bg-gray-900 z-50 overflow-y-auto">
          <div className="min-h-screen">
            <div className="sticky top-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-4 py-3 flex items-center justify-between z-10">
              <h1 className="text-lg font-semibold text-gray-800 dark:text-white">Job Raha - Admin Dashboard</h1>
              <button
                onClick={() => setShowAdminDashboard(false)}
                className="flex items-center space-x-2 px-3 py-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors text-gray-600 dark:text-gray-300"
                title="Back to Website"
              >
                <X className="w-5 h-5 text-gray-600 dark:text-gray-300" />
                <span className="text-sm font-medium">Back to Website</span>
              </button>
            </div>
            <AdminDashboard />
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;