import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';

const NavigationButton = ({ 
  to, 
  children, 
  className = '', 
  onClick, 
  disabled = false,
  variant = 'default',
  ...props 
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isAuthenticated, isLoading, navigationBlocked } = useAuth();

  const handleClick = (e) => {
    e.preventDefault();
    
    // Don't navigate if loading or navigation is blocked
    if (isLoading || navigationBlocked) {
      console.log('Navigation blocked:', { isLoading, navigationBlocked });
      return;
    }

    // Don't navigate to the same page
    if (location.pathname === to) {
      console.log('Already on page:', to);
      return;
    }

    // Custom onClick handler
    if (onClick) {
      onClick(e);
    }

    // Navigate to the new page
    console.log('Navigating to:', to);
    navigate(to);
  };

  const baseClasses = 'inline-flex items-center justify-center px-4 py-2 border text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variantClasses = {
    default: 'border-gray-300 text-gray-700 bg-white hover:bg-gray-50 focus:ring-primary-500',
    primary: 'border-transparent text-white bg-primary-600 hover:bg-primary-700 focus:ring-primary-500',
    secondary: 'border-transparent text-primary-700 bg-primary-100 hover:bg-primary-200 focus:ring-primary-500',
    danger: 'border-transparent text-white bg-red-600 hover:bg-red-700 focus:ring-red-500',
    success: 'border-transparent text-white bg-green-600 hover:bg-green-700 focus:ring-green-500'
  };

  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${className}`;

  return (
    <button
      onClick={handleClick}
      disabled={disabled || isLoading || navigationBlocked}
      className={buttonClasses}
      {...props}
    >
      {children}
    </button>
  );
};

export default NavigationButton;
