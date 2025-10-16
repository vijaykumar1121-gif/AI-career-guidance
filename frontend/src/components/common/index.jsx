import React, { createContext, useContext, useEffect, useState } from 'react';

// Theme Context
const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};

// Theme Provider Component
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    // Check localStorage first, then system preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      return savedTheme;
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  });

  useEffect(() => {
    // Apply theme to document
    document.documentElement.classList.remove('light', 'dark');
    document.documentElement.classList.add(theme);
    
    // Save to localStorage
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prevTheme => prevTheme === 'light' ? 'dark' : 'light');
  };

  const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
    isLight: theme === 'light',
  };

  return React.createElement(ThemeContext.Provider, { value }, children);
};

// Loading Spinner Component
export const LoadingSpinner = ({ size = 'md', className = '' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
    xl: 'w-16 h-16',
  };

  return React.createElement('div', {
    className: `animate-spin rounded-full border-2 border-gray-300 border-t-primary-500 ${sizeClasses[size]} ${className}`
  }, React.createElement('span', { className: 'sr-only' }, 'Loading...'));
};

// Skeleton Loader Component
export const SkeletonLoader = ({ className = '', lines = 1 }) => {
  return React.createElement('div', { className: `animate-pulse ${className}` },
    Array.from({ length: lines }).map((_, index) =>
      React.createElement('div', {
        key: index,
        className: 'h-4 bg-gray-200 dark:bg-dark-700 rounded mb-2',
        style: { width: `${Math.random() * 40 + 60}%` }
      })
    )
  );
};

// Modal Component
export const Modal = ({ isOpen, onClose, title, children, size = 'md' }) => {
  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
    full: 'max-w-full mx-4',
  };

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return React.createElement('div', {
    className: 'fixed inset-0 z-50 flex items-center justify-center p-4'
  }, [
    React.createElement('div', {
      key: 'backdrop',
      className: 'absolute inset-0 bg-black/50 backdrop-blur-sm',
      onClick: onClose,
      'aria-hidden': true
    }),
    React.createElement('div', {
      key: 'modal',
      className: `relative w-full ${sizeClasses[size]} bg-white dark:bg-dark-800 rounded-xl shadow-hard animate-scale-in`,
      role: 'dialog',
      'aria-modal': true,
      'aria-labelledby': 'modal-title'
    }, [
      React.createElement('div', {
        key: 'header',
        className: 'flex items-center justify-between p-6 border-b border-gray-200 dark:border-dark-700'
      }, [
        React.createElement('h2', {
          key: 'title',
          id: 'modal-title',
          className: 'text-xl font-semibold text-gray-900 dark:text-white'
        }, title),
        React.createElement('button', {
          key: 'close',
          onClick: onClose,
          className: 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors',
          'aria-label': 'Close modal'
        }, React.createElement('svg', {
          className: 'w-6 h-6',
          fill: 'none',
          stroke: 'currentColor',
          viewBox: '0 0 24 24'
        }, React.createElement('path', {
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          strokeWidth: 2,
          d: 'M6 18L18 6M6 6l12 12'
        })))
      ]),
      React.createElement('div', {
        key: 'content',
        className: 'p-6'
      }, children)
    ])
  ]);
};

// Tooltip Component
export const Tooltip = ({ children, content, position = 'top' }) => {
  const [isVisible, setIsVisible] = useState(false);

  const positionClasses = {
    top: 'bottom-full left-1/2 transform -translate-x-1/2 mb-2',
    bottom: 'top-full left-1/2 transform -translate-x-1/2 mt-2',
    left: 'right-full top-1/2 transform -translate-y-1/2 mr-2',
    right: 'left-full top-1/2 transform -translate-y-1/2 ml-2',
  };

  return React.createElement('div', { className: 'relative inline-block' }, [
    React.createElement('div', {
      key: 'trigger',
      onMouseEnter: () => setIsVisible(true),
      onMouseLeave: () => setIsVisible(false),
      onFocus: () => setIsVisible(true),
      onBlur: () => setIsVisible(false)
    }, children),
    isVisible && React.createElement('div', {
      key: 'tooltip',
      className: `absolute z-10 px-3 py-2 text-sm text-white bg-gray-900 dark:bg-dark-900 rounded-lg shadow-lg animate-fade-in ${positionClasses[position]}`,
      role: 'tooltip'
    }, [
      content,
      React.createElement('div', {
        key: 'arrow',
        className: `absolute w-2 h-2 bg-gray-900 dark:bg-dark-900 transform rotate-45 ${
          position === 'top' ? 'top-full left-1/2 -translate-x-1/2 -mt-1' :
          position === 'bottom' ? 'bottom-full left-1/2 -translate-x-1/2 -mb-1' :
          position === 'left' ? 'left-full top-1/2 -translate-y-1/2 -ml-1' :
          'right-full top-1/2 -translate-y-1/2 -mr-1'
        }`
      })
    ])
  ]);
};

// Toast Notification Component
export const Toast = ({ message, type = 'info', isVisible, onClose }) => {
  const typeClasses = {
    success: 'bg-green-500 text-white',
    error: 'bg-red-500 text-white',
    warning: 'bg-yellow-500 text-white',
    info: 'bg-blue-500 text-white',
  };

  useEffect(() => {
    if (isVisible) {
      const timer = setTimeout(() => {
        onClose();
      }, 5000);

      return () => clearTimeout(timer);
    }
  }, [isVisible, onClose]);

  if (!isVisible) return null;

  return React.createElement('div', {
    className: `fixed top-4 right-4 z-50 px-6 py-4 rounded-lg shadow-lg animate-slide-down ${typeClasses[type]}`,
    role: 'alert'
  }, React.createElement('div', {
    className: 'flex items-center justify-between'
  }, [
    React.createElement('span', { key: 'message' }, message),
    React.createElement('button', {
      key: 'close',
      onClick: onClose,
      className: 'ml-4 text-white hover:text-gray-200 transition-colors',
      'aria-label': 'Close notification'
    }, React.createElement('svg', {
      className: 'w-5 h-5',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, React.createElement('path', {
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      strokeWidth: 2,
      d: 'M6 18L18 6M6 6l12 12'
    })))
  ]));
};

// Search Input Component
export const SearchInput = ({ value, onChange, placeholder = 'Search...', className = '' }) => {
  return React.createElement('div', { className: `relative ${className}` }, [
    React.createElement('div', {
      key: 'icon',
      className: 'absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none'
    }, React.createElement('svg', {
      className: 'h-5 w-5 text-gray-400',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, React.createElement('path', {
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      strokeWidth: 2,
      d: 'M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z'
    }))),
    React.createElement('input', {
      key: 'input',
      type: 'text',
      value: value,
      onChange: (e) => onChange(e.target.value),
      placeholder: placeholder,
      className: 'input-field pl-10 pr-4',
      'aria-label': 'Search'
    })
  ]);
};

// Filter Dropdown Component
export const FilterDropdown = ({ options, value, onChange, placeholder = 'Filter by...', className = '' }) => {
  return React.createElement('select', {
    value: value,
    onChange: (e) => onChange(e.target.value),
    className: `input-field ${className}`,
    'aria-label': placeholder
  }, [
    React.createElement('option', { key: 'empty', value: '' }, placeholder),
    ...options.map((option) =>
      React.createElement('option', { key: option.value, value: option.value }, option.label)
    )
  ]);
};

// Card Component
export const Card = ({ children, className = '', hover = false, ...props }) => {
  return React.createElement('div', {
    className: `card ${hover ? 'card-hover' : ''} ${className}`,
    ...props
  }, children);
};

// Button Component
export const Button = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false, 
  loading = false,
  className = '',
  ...props 
}) => {
  const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    outline: 'btn-outline',
    ghost: 'bg-transparent hover:bg-gray-100 dark:hover:bg-dark-700 text-gray-700 dark:text-gray-300 font-medium py-3 px-6 rounded-lg transition-all duration-200',
  };

  const sizeClasses = {
    sm: 'py-2 px-4 text-sm',
    md: 'py-3 px-6 text-base',
    lg: 'py-4 px-8 text-lg',
  };

  return React.createElement('button', {
    className: `${variantClasses[variant]} ${sizeClasses[size]} ${className} ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''}`,
    disabled: disabled || loading,
    ...props
  }, loading ? React.createElement('div', {
    className: 'flex items-center justify-center'
  }, [
    React.createElement(LoadingSpinner, { key: 'spinner', size: 'sm', className: 'mr-2' }),
    'Loading...'
  ]) : children);
};
