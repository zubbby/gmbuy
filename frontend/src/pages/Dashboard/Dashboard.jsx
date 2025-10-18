import React, { useState, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { ThemeProvider } from '../../context/ThemeContext';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorBoundary from './components/ErrorBoundary';

const DashboardContent = () => {
  const { user, isAuthenticated, loading: authLoading } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  console.log('🔍 Dashboard Debug Info:', {
    pathname: location.pathname,
    isAuthenticated,
    user: user ? 'User exists' : 'No user',
    authLoading,
    timestamp: new Date().toISOString()
  });

  // Get the active section from the URL path
  const getActiveSectionFromPath = (pathname) => {
    const pathSegments = pathname.split('/');
    const dashboardIndex = pathSegments.indexOf('dashboard');

    if (dashboardIndex !== -1 && pathSegments.length > dashboardIndex + 1) {
      return pathSegments[dashboardIndex + 1] || 'profile';
    }

    return 'profile'; // Default to profile for /dashboard
  };

  const [activeSection, setActiveSection] = useState(getActiveSectionFromPath(location.pathname));

  // Update active section when URL changes
  useEffect(() => {
    const newSection = getActiveSectionFromPath(location.pathname);
    console.log('🔄 Section changed:', { from: activeSection, to: newSection, pathname: location.pathname });
    setActiveSection(newSection);
  }, [location.pathname]);

  // Handle section change and update URL
  const handleSectionChange = (section) => {
    console.log('🔗 Section change requested:', section);
    setActiveSection(section);
    navigate(`/dashboard/${section}`);
    setSidebarOpen(false); // Close sidebar on mobile after navigation
  };

  // Show loading while checking authentication
  if (authLoading) {
    console.log('⏳ Auth loading...');
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <LoadingSpinner />
          <p className="mt-4 text-gray-600 dark:text-gray-400">Checking authentication...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    console.log('🚫 User not authenticated, showing login message');
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-2xl">🔒</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">Access Restricted</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Please log in to access your dashboard and manage your account.
          </p>
          <a
            href="/login"
            className="inline-flex items-center px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
          >
            Sign In
          </a>
        </div>
      </div>
    );
  }

  console.log('✅ DashboardContent returning main layout');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex">
      {/* Sidebar */}
      <Sidebar
        activeSection={activeSection}
        setActiveSection={handleSectionChange}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main Content */}
      <div className={`flex-1 transition-all duration-300 ${sidebarOpen ? 'lg:ml-64' : 'ml-0 lg:ml-64'}`}>
        <Header onSidebarOpen={() => setSidebarOpen(true)} />

        <main className="p-6">
          <ErrorBoundary>
            <Outlet />
          </ErrorBoundary>
        </main>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-10 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  );
};

const Dashboard = () => {
  console.log('🏗️ Dashboard component rendering');
  return (
    <ThemeProvider>
      <ErrorBoundary>
        <DashboardContent />
      </ErrorBoundary>
    </ThemeProvider>
  );
};

export default Dashboard;
