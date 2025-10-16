import React from 'react';

// Accessibility utilities and hooks

// Focus management hook
export const useFocusManagement = () => {
  const focusRef = React.useRef(null);

  const focusElement = () => {
    if (focusRef.current) {
      focusRef.current.focus();
    }
  };

  const trapFocus = (element) => {
    const focusableElements = element.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTabKey = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    element.addEventListener('keydown', handleTabKey);
    
    return () => {
      element.removeEventListener('keydown', handleTabKey);
    };
  };

  return { focusRef, focusElement, trapFocus };
};

// Screen reader announcements
export const useScreenReaderAnnouncements = () => {
  const announce = (message, priority = 'polite') => {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', priority);
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    
    document.body.appendChild(announcement);
    
    setTimeout(() => {
      document.body.removeChild(announcement);
    }, 1000);
  };

  return { announce };
};

// Keyboard navigation hook
export const useKeyboardNavigation = (items, onSelect) => {
  const [activeIndex, setActiveIndex] = React.useState(-1);

  const handleKeyDown = (e) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActiveIndex(prev => 
          prev < items.length - 1 ? prev + 1 : 0
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveIndex(prev => 
          prev > 0 ? prev - 1 : items.length - 1
        );
        break;
      case 'Enter':
      case ' ':
        e.preventDefault();
        if (activeIndex >= 0 && onSelect) {
          onSelect(items[activeIndex], activeIndex);
        }
        break;
      case 'Escape':
        setActiveIndex(-1);
        break;
    }
  };

  return { activeIndex, setActiveIndex, handleKeyDown };
};

// Skip link component
export const SkipLink = ({ href, children }) => {
  return React.createElement('a', {
    href: href,
    className: 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-primary-500 text-white px-4 py-2 rounded-lg z-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2'
  }, children);
};

// Accessible button component
export const AccessibleButton = ({ 
  children, 
  onClick, 
  disabled = false, 
  ariaLabel, 
  ariaDescribedBy,
  className = '',
  ...props 
}) => {
  return React.createElement('button', {
    onClick: onClick,
    disabled: disabled,
    'aria-label': ariaLabel,
    'aria-describedby': ariaDescribedBy,
    className: `focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 ${className}`,
    ...props
  }, children);
};

// Accessible form field component
export const AccessibleFormField = ({ 
  label, 
  id, 
  error, 
  required = false,
  children,
  className = ''
}) => {
  return React.createElement('div', { className: `mb-4 ${className}` }, [
    React.createElement('label', {
      key: 'label',
      htmlFor: id,
      className: 'block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2'
    }, [
      label,
      required && React.createElement('span', {
        key: 'required',
        className: 'text-red-500 ml-1',
        'aria-label': 'required'
      }, '*')
    ]),
    React.createElement('div', { key: 'children' }, children),
    error && React.createElement('div', {
      key: 'error',
      id: `${id}-error`,
      className: 'mt-1 text-sm text-red-600 dark:text-red-400',
      role: 'alert',
      'aria-live': 'polite'
    }, error)
  ]);
};

// Accessible table component
export const AccessibleTable = ({ 
  caption, 
  headers, 
  data, 
  className = '',
  ...props 
}) => {
  return React.createElement('div', { className: 'overflow-x-auto' },
    React.createElement('table', {
      className: `min-w-full divide-y divide-gray-200 dark:divide-gray-700 ${className}`,
      ...props
    }, [
      caption && React.createElement('caption', {
        key: 'caption',
        className: 'sr-only'
      }, caption),
      React.createElement('thead', {
        key: 'thead',
        className: 'bg-gray-50 dark:bg-gray-800'
      }, React.createElement('tr', {},
        headers.map((header, index) =>
          React.createElement('th', {
            key: index,
            scope: 'col',
            className: 'px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider'
          }, header)
        )
      )),
      React.createElement('tbody', {
        key: 'tbody',
        className: 'bg-white dark:bg-gray-900 divide-y divide-gray-200 dark:divide-gray-700'
      }, data.map((row, rowIndex) =>
        React.createElement('tr', { key: rowIndex },
          row.map((cell, cellIndex) =>
            React.createElement('td', {
              key: cellIndex,
              className: 'px-6 py-4 whitespace-nowrap text-sm text-gray-900 dark:text-gray-100'
            }, cell)
          )
        )
      ))
    ])
  );
};

// Accessible progress bar
export const AccessibleProgressBar = ({ 
  value, 
  max = 100, 
  label, 
  className = '' 
}) => {
  return React.createElement('div', { className: className }, [
    label && React.createElement('div', {
      key: 'label',
      className: 'flex justify-between text-sm font-medium text-gray-700 dark:text-gray-300 mb-1'
    }, [
      React.createElement('span', { key: 'text' }, label),
      React.createElement('span', { key: 'percentage' }, `${Math.round((value / max) * 100)}%`)
    ]),
    React.createElement('div', {
      key: 'progress',
      className: 'w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2'
    }, React.createElement('div', {
      className: 'bg-primary-500 h-2 rounded-full transition-all duration-300',
      style: { width: `${(value / max) * 100}%` },
      role: 'progressbar',
      'aria-valuenow': value,
      'aria-valuemin': 0,
      'aria-valuemax': max,
      'aria-label': label || 'Progress'
    }))
  ]);
};

// Accessible modal with proper focus management
export const AccessibleModal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  className = '' 
}) => {
  const { focusRef, trapFocus } = useFocusManagement();
  const { announce } = useScreenReaderAnnouncements();

  React.useEffect(() => {
    if (isOpen) {
      announce(`${title} dialog opened`);
      const cleanup = trapFocus(focusRef.current);
      return cleanup;
    }
  }, [isOpen, title, trapFocus, announce]);

  if (!isOpen) return null;

  return React.createElement('div', {
    className: 'fixed inset-0 z-50 flex items-center justify-center p-4',
    role: 'dialog',
    'aria-modal': 'true',
    'aria-labelledby': 'modal-title'
  }, [
    React.createElement('div', {
      key: 'backdrop',
      className: 'absolute inset-0 bg-black/50 backdrop-blur-sm',
      onClick: onClose,
      'aria-hidden': 'true'
    }),
    React.createElement('div', {
      key: 'modal',
      ref: focusRef,
      className: `relative bg-white dark:bg-dark-800 rounded-xl shadow-hard max-w-lg w-full ${className}`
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
        React.createElement(AccessibleButton, {
          key: 'close',
          onClick: onClose,
          ariaLabel: 'Close dialog',
          className: 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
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

// High contrast mode detection
export const useHighContrastMode = () => {
  const [isHighContrast, setIsHighContrast] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-contrast: high)');
    setIsHighContrast(mediaQuery.matches);

    const handleChange = (e) => setIsHighContrast(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return isHighContrast;
};

// Reduced motion detection
export const useReducedMotion = () => {
  const [prefersReducedMotion, setPrefersReducedMotion] = React.useState(false);

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (e) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
};

// Color scheme detection
export const useColorScheme = () => {
  const [colorScheme, setColorScheme] = React.useState('light');

  React.useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    setColorScheme(mediaQuery.matches ? 'dark' : 'light');

    const handleChange = (e) => setColorScheme(e.matches ? 'dark' : 'light');
    mediaQuery.addEventListener('change', handleChange);

    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return colorScheme;
};