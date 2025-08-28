import React, { useState } from 'react';
import axios from 'axios';

const LoginDebugger = () => {
  const [testResults, setTestResults] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const testBackendConnection = async () => {
    setIsLoading(true);
    try {
      console.log('Testing backend connection...');
      const response = await axios.get('/api/test');
      console.log('Backend test response:', response.data);
      setTestResults(prev => ({
        ...prev,
        backend: { success: true, data: response.data }
      }));
    } catch (error) {
      console.error('Backend test failed:', error);
      setTestResults(prev => ({
        ...prev,
        backend: { success: false, error: error.message }
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const testLoginEndpoint = async () => {
    setIsLoading(true);
    try {
      console.log('Testing login endpoint...');
      const response = await axios.post('/api/auth/login', {
        email: 'test@example.com',
        password: 'testpassword'
      });
      console.log('Login endpoint test response:', response.data);
      setTestResults(prev => ({
        ...prev,
        login: { success: true, data: response.data }
      }));
    } catch (error) {
      console.error('Login endpoint test failed:', error);
      setTestResults(prev => ({
        ...prev,
        login: { success: false, error: error.message, status: error.response?.status }
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const testMongoConnection = async () => {
    setIsLoading(true);
    try {
      console.log('Testing MongoDB connection...');
      const response = await axios.get('/api/auth/me');
      console.log('MongoDB test response:', response.data);
      setTestResults(prev => ({
        ...prev,
        mongo: { success: true, data: response.data }
      }));
    } catch (error) {
      console.error('MongoDB test failed:', error);
      setTestResults(prev => ({
        ...prev,
        mongo: { success: false, error: error.message, status: error.response?.status }
      }));
    } finally {
      setIsLoading(false);
    }
  };

  const clearResults = () => {
    setTestResults({});
  };

  return (
    <div className="fixed bottom-4 left-4 bg-white border border-gray-300 rounded-lg shadow-lg p-4 max-w-md z-50">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold">Login Debugger</h3>
        <button
          onClick={clearResults}
          className="text-xs text-red-500 hover:text-red-700"
        >
          Clear
        </button>
      </div>

      <div className="space-y-3">
        <button
          onClick={testBackendConnection}
          disabled={isLoading}
          className="w-full px-3 py-2 bg-blue-100 text-blue-700 rounded hover:bg-blue-200 transition-colors text-sm"
        >
          Test Backend Connection
        </button>
        
        <button
          onClick={testLoginEndpoint}
          disabled={isLoading}
          className="w-full px-3 py-2 bg-green-100 text-green-700 rounded hover:bg-green-200 transition-colors text-sm"
        >
          Test Login Endpoint
        </button>
        
        <button
          onClick={testMongoConnection}
          disabled={isLoading}
          className="w-full px-3 py-2 bg-purple-100 text-purple-700 rounded hover:bg-purple-200 transition-colors text-sm"
        >
          Test MongoDB Connection
        </button>
      </div>

      {Object.keys(testResults).length > 0 && (
        <div className="mt-4 space-y-2">
          <h4 className="font-medium text-sm">Test Results:</h4>
          {Object.entries(testResults).map(([test, result]) => (
            <div key={test} className="text-xs">
              <div className="font-medium capitalize">{test}:</div>
              {result.success ? (
                <div className="text-green-600">✅ Success</div>
              ) : (
                <div className="text-red-600">
                  ❌ Failed: {result.error}
                  {result.status && <span> (Status: {result.status})</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="mt-4 text-xs text-gray-500">
        Check browser console for detailed logs
      </div>
    </div>
  );
};

export default LoginDebugger;

