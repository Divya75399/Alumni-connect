import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useNavigation } from '../hooks/useNavigation';

const TestNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, isLoading } = useAuth();
  const { navigateTo, currentPath } = useNavigation();

  const testRoutes = [
    { path: '/', label: 'Home' },
    { path: '/login', label: 'Login' },
    { path: '/register', label: 'Register' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/profile', label: 'Profile' },
    { path: '/mentorship', label: 'Mentorship' },
    { path: '/jobs', label: 'Jobs' },
    { path: '/events', label: 'Events' },
    { path: '/forum', label: 'Forum' },
    { path: '/contests', label: 'Contests' },
    { path: '/chat', label: 'Chat' },
    { path: '/admin', label: 'Admin' }
  ];

  const handleDirectNavigation = (path) => {
    console.log('Direct navigation to:', path);
    navigate(path);
  };

  const handleCustomNavigation = (path) => {
    console.log('Custom navigation to:', path);
    navigateTo(path);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-8 text-center">
            Navigation Test Page
          </h1>

          {/* Current State */}
          <div className="bg-gray-50 rounded-lg p-6 mb-8">
            <h2 className="text-xl font-semibold mb-4">Current State</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <span className="font-medium">Current Path:</span>
                <div className="text-blue-600">{currentPath}</div>
              </div>
              <div>
                <span className="font-medium">Authenticated:</span>
                <div className={isAuthenticated ? 'text-green-600' : 'text-red-600'}>
                  {isAuthenticated ? 'Yes' : 'No'}
                </div>
              </div>
              <div>
                <span className="font-medium">Loading:</span>
                <div className={isLoading ? 'text-yellow-600' : 'text-green-600'}>
                  {isLoading ? 'Yes' : 'No'}
                </div>
              </div>
              <div>
                <span className="font-medium">User:</span>
                <div className="text-gray-600">{user?.name || 'None'}</div>
              </div>
            </div>
          </div>

          {/* Test Navigation Methods */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Direct Navigation */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Direct Navigation (useNavigate)</h2>
              <div className="grid grid-cols-2 gap-2">
                {testRoutes.map((route) => (
                  <button
                    key={route.path}
                    onClick={() => handleDirectNavigation(route.path)}
                    className="px-3 py-2 bg-blue-100 text-blue-700 rounded-md hover:bg-blue-200 transition-colors text-sm"
                  >
                    {route.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Navigation */}
            <div>
              <h2 className="text-xl font-semibold mb-4">Custom Navigation (useNavigation)</h2>
              <div className="grid grid-cols-2 gap-2">
                {testRoutes.map((route) => (
                  <button
                    key={route.path}
                    onClick={() => handleCustomNavigation(route.path)}
                    className="px-3 py-2 bg-green-100 text-green-700 rounded-md hover:bg-green-200 transition-colors text-sm"
                  >
                    {route.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Debug Information */}
          <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <h3 className="font-medium text-yellow-800 mb-2">Debug Information</h3>
            <p className="text-sm text-yellow-700">
              Open your browser's console (F12) to see navigation logs. 
              The NavigationDebugger component (🐛) should also be visible in the bottom-right corner.
            </p>
          </div>

          {/* Back to Home */}
          <div className="mt-8 text-center">
            <button
              onClick={() => navigate('/')}
              className="px-6 py-3 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestNavigation;

