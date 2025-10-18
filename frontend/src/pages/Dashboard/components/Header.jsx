import React from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useTheme } from '../../../context/ThemeContext';
import { Bell, Search, Menu, Sun, Moon, Settings, LogOut } from 'lucide-react';

const Header = ({ onSidebarOpen }) => {
  const { user, logout } = useAuth();
  const { darkMode, toggleDarkMode } = useTheme();

  return (
    <header className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 dark:from-gray-800 dark:via-gray-700 dark:to-gray-800 shadow-lg border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Left Side - Mobile Menu & Search */}
        <div className="flex items-center space-x-4">
          <button
            onClick={onSidebarOpen}
            className="lg:hidden p-3 rounded-xl text-white hover:bg-white/20 transition-all duration-200 shadow-md"
          >
            <Menu size={24} />
          </button>

          <div className="hidden md:flex items-center space-x-3 bg-white/10 rounded-xl px-4 py-2 backdrop-blur-sm">
            <Search size={20} className="text-white/70" />
            <input
              type="text"
              placeholder="Search dashboard..."
              className="border-none outline-none text-white placeholder-white/70 bg-transparent w-64"
            />
          </div>
        </div>

        {/* Right Side - Notifications & Profile */}
        <div className="flex items-center space-x-3">
          {/* Notifications */}
          <button className="relative p-3 rounded-xl text-white hover:bg-white/20 transition-all duration-200 shadow-md">
            <Bell size={20} />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
              <span className="text-xs text-white font-bold">3</span>
            </span>
          </button>

          {/* User Profile Dropdown */}
          <div className="relative group">
            <button className="flex items-center space-x-3 p-2 rounded-xl text-white hover:bg-white/20 transition-all duration-200">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center backdrop-blur-sm">
                <span className="text-white font-semibold text-lg">
                  {user?.first_name?.[0]}{user?.last_name?.[0]}
                </span>
              </div>
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium text-white">
                  {user?.first_name} {user?.last_name}
                </p>
              </div>
            </button>

            {/* Dropdown Menu */}
            <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
              <div className="p-2">
                <button className="w-full flex items-center space-x-3 px-3 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                  <Settings size={16} />
                  <span>Settings</span>
                </button>
                <button
                  onClick={logout}
                  className="w-full flex items-center space-x-3 px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/50 rounded-lg transition-colors"
                >
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
