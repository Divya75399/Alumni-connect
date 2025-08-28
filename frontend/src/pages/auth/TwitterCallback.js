import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

const TwitterCallback = () => {
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const error = searchParams.get('error');

    if (error) {
      // Send error message to parent window
      window.opener?.postMessage({
        type: 'TWITTER_AUTH_ERROR',
        error: error
      }, window.location.origin);
      window.close();
      return;
    }

    if (code && state) {
      // Send success message with authorization code and state to parent window
      window.opener?.postMessage({
        type: 'TWITTER_AUTH_SUCCESS',
        code: code,
        state: state
      }, window.location.origin);
      
      // Close the popup
      setTimeout(() => {
        window.close();
      }, 1000);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-400 mx-auto mb-4"></div>
        <h2 className="text-xl font-semibold text-gray-900 mb-2">
          Completing Twitter Sign In...
        </h2>
        <p className="text-gray-600">
          Please wait while we complete your authentication.
        </p>
      </div>
    </div>
  );
};

export default TwitterCallback;

