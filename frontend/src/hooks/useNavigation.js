import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCallback } from 'react';

export const useNavigation = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isLoading } = useAuth();

  const navigateTo = useCallback((path, options = {}) => {
    // Debug logging
    console.log('Navigation attempt:', {
      from: location.pathname,
      to: path,
      isAuthenticated,
      isLoading,
      options
    });

    // Don't navigate if loading
    if (isLoading) {
      console.warn('Navigation blocked: Still loading');
      return false;
    }

    // Don't navigate to the same page
    if (location.pathname === path) {
      console.log('Already on page:', path);
      return false;
    }

    try {
      // Use replace if specified, otherwise use push
      if (options.replace) {
        navigate(path, { replace: true, ...options });
      } else {
        navigate(path, options);
      }
      
      console.log('Navigation successful to:', path);
      return true;
    } catch (error) {
      console.error('Navigation failed:', error);
      return false;
    }
  }, [navigate, location.pathname, isAuthenticated, isLoading]);

  const goBack = useCallback(() => {
    console.log('Going back from:', location.pathname);
    navigate(-1);
  }, [navigate, location.pathname]);

  const goHome = useCallback(() => {
    console.log('Going home from:', location.pathname);
    navigate('/');
  }, [navigate, location.pathname]);

  const goToDashboard = useCallback(() => {
    if (isAuthenticated) {
      console.log('Going to dashboard from:', location.pathname);
      navigate('/dashboard');
    } else {
      console.log('Redirecting to login from:', location.pathname);
      navigate('/login', { state: { from: location } });
    }
  }, [navigate, location, isAuthenticated]);

  return {
    navigateTo,
    goBack,
    goHome,
    goToDashboard,
    currentPath: location.pathname,
    isAuthenticated,
    isLoading
  };
};

