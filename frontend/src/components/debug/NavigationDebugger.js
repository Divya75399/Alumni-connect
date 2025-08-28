import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const NavigationDebugger = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [navigationHistory, setNavigationHistory] = useState([]);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading, token } = useAuth();

  useEffect(() => {
    setNavigationHistory(prev => [...prev, {
      path: location.pathname,
      timestamp: new Date().toISOString(),
      state: location.state
    }]);
  }, [location]);

  // Only show in development
  if (process.env.NODE_ENV !== 'development') {
    return null;
  }

  const testNavigation = (path) => {
    console.log(`Testing navigation to: ${path}`);
    navigate(path);
  };

  const clearHistory = () => {
    setNavigationHistory([]);
  };

  if (!isVisible) {
    return (
      <button
        onClick={() => setIsVisible(true)}
        className="fixed bottom-4 right-4 bg-red-500 text-white p-2 rounded-full shadow-lg z-50"
        title="Navigation Debugger"
      >
        🐛
      </button>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 bg-white border border-gray-300 rounded-lg shadow-lg p-4 max-w-md z-50">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Navigation Debugger</h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-500 hover:text-gray-700"
        >
          ✕
        </button>
      </div>

      <div className="space-y-4">
        {/* Current State */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 mb-2">Current State</h4>
          <div className="text-xs space-y-1">
            <div>Path: {location.pathname}</div>
            <div>Authenticated: {isAuthenticated ? 'Yes' : 'No'}</div>
            <div>Loading: {isLoading ? 'Yes' : 'No'}</div>
            <div>User: {user?.name || 'None'}</div>
            <div>Token: {token ? 'Present' : 'None'}</div>
          </div>
        </div>

        {/* Test Navigation */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 mb-2">Test Navigation</h4>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => testNavigation('/')}
              className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
            >
              Home
            </button>
            <button
              onClick={() => testNavigation('/dashboard')}
              className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
            >
              Dashboard
            </button>
            <button
              onClick={() => testNavigation('/login')}
              className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
            >
              Login
            </button>
            <button
              onClick={() => testNavigation('/register')}
              className="px-2 py-1 text-xs bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
            >
              Register
            </button>
          </div>
        </div>

        {/* Navigation History */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <h4 className="font-medium text-sm text-gray-700">Navigation History</h4>
            <button
              onClick={clearHistory}
              className="text-xs text-red-500 hover:text-red-700"
            >
              Clear
            </button>
          </div>
          <div className="max-h-32 overflow-y-auto text-xs space-y-1">
            {navigationHistory.slice(-5).map((entry, index) => (
              <div key={index} className="text-gray-600">
                {new Date(entry.timestamp).toLocaleTimeString()} - {entry.path}
              </div>
            ))}
          </div>
        </div>

        {/* Console Log */}
        <div>
          <h4 className="font-medium text-sm text-gray-700 mb-2">Console Log</h4>
          <button
            onClick={() => console.log('Navigation Debug Info:', {
              currentPath: location.pathname,
              isAuthenticated,
              isLoading,
              user,
              token: !!token
            })}
            className="px-2 py-1 text-xs bg-green-100 text-green-700 rounded hover:bg-green-200"
          >
            Log to Console
          </button>
        </div>
      </div>
    </div>
  );
};

export default NavigationDebugger;

