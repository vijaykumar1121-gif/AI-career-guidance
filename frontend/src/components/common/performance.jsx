import React, { Suspense, lazy } from 'react';
import { LoadingSpinner } from './index.jsx';

// Lazy load components for better performance
export const LazyAssessmentForm = lazy(() => import('../Dashboard/AssessmentForm'));
export const LazyCareerPaths = lazy(() => import('../Dashboard/CareerPaths'));
export const LazyResumeUpload = lazy(() => import('../Dashboard/ResumeUpload'));
export const LazyChatbot = lazy(() => import('../Dashboard/Chatbot'));
export const LazyLearningPath = lazy(() => import('../Dashboard/LearningPath'));
export const LazyAdminPanel = lazy(() => import('../Dashboard/AdminPanel'));
export const LazyProfilePage = lazy(() => import('../Dashboard/ProfilePage'));
export const LazyRoadmap = lazy(() => import('../Dashboard/Roadmap'));

// Loading wrapper component
export const LoadingWrapper = ({ children, fallback }) => {
  return React.createElement(Suspense, {
    fallback: fallback || React.createElement(LoadingSpinner, { size: 'lg', className: 'mx-auto my-8' })
  }, children);
};

// Error boundary for lazy loaded components
export class LazyErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Lazy component error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return React.createElement('div', { className: 'text-center py-12' }, [
        React.createElement('div', {
          key: 'icon',
          className: 'w-16 h-16 mx-auto mb-4 text-red-500'
        }, React.createElement('svg', {
          fill: 'none',
          stroke: 'currentColor',
          viewBox: '0 0 24 24'
        }, React.createElement('path', {
          strokeLinecap: 'round',
          strokeLinejoin: 'round',
          strokeWidth: 2,
          d: 'M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z'
        }))),
        React.createElement('h3', {
          key: 'title',
          className: 'text-lg font-semibold text-gray-900 dark:text-white mb-2'
        }, 'Something went wrong'),
        React.createElement('p', {
          key: 'description',
          className: 'text-gray-600 dark:text-gray-300 mb-4'
        }, 'Failed to load this component. Please try refreshing the page.'),
        React.createElement('button', {
          key: 'refresh',
          onClick: () => window.location.reload(),
          className: 'px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors'
        }, 'Refresh Page')
      ]);
    }

    return this.props.children;
  }
}

// Image optimization component
export const OptimizedImage = ({ 
  src, 
  alt, 
  className = '', 
  loading = 'lazy',
  ...props 
}) => {
  const [imageError, setImageError] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState(true);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setImageError(true);
    setIsLoading(false);
  };

  if (imageError) {
    return React.createElement('div', {
      className: `bg-gray-200 dark:bg-gray-700 flex items-center justify-center ${className}`
    }, React.createElement('svg', {
      className: 'w-8 h-8 text-gray-400',
      fill: 'none',
      stroke: 'currentColor',
      viewBox: '0 0 24 24'
    }, React.createElement('path', {
      strokeLinecap: 'round',
      strokeLinejoin: 'round',
      strokeWidth: 2,
      d: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z'
    })));
  }

  return React.createElement('div', { className: `relative ${className}` }, [
    isLoading && React.createElement('div', {
      key: 'loading',
      className: 'absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse rounded'
    }),
    React.createElement('img', {
      key: 'image',
      src: src,
      alt: alt,
      loading: loading,
      onLoad: handleLoad,
      onError: handleError,
      className: `transition-opacity duration-300 ${isLoading ? 'opacity-0' : 'opacity-100'} ${className}`,
      ...props
    })
  ]);
};

// Virtual scrolling hook for large lists
export const useVirtualScroll = (items, itemHeight, containerHeight) => {
  const [scrollTop, setScrollTop] = React.useState(0);
  
  const visibleStart = Math.floor(scrollTop / itemHeight);
  const visibleEnd = Math.min(
    visibleStart + Math.ceil(containerHeight / itemHeight) + 1,
    items.length
  );
  
  const visibleItems = items.slice(visibleStart, visibleEnd);
  const totalHeight = items.length * itemHeight;
  const offsetY = visibleStart * itemHeight;
  
  return {
    visibleItems,
    totalHeight,
    offsetY,
    setScrollTop
  };
};

// Debounce hook for search inputs
export const useDebounce = (value, delay) => {
  const [debouncedValue, setDebouncedValue] = React.useState(value);

  React.useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// Intersection Observer hook for lazy loading
export const useIntersectionObserver = (ref, options = {}) => {
  const [isIntersecting, setIsIntersecting] = React.useState(false);
  const [hasIntersected, setHasIntersected] = React.useState(false);

  React.useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting);
        if (entry.isIntersecting && !hasIntersected) {
          setHasIntersected(true);
        }
      },
      {
        threshold: 0.1,
        ...options
      }
    );

    observer.observe(element);

    return () => {
      observer.unobserve(element);
    };
  }, [ref, options, hasIntersected]);

  return { isIntersecting, hasIntersected };
};

// Performance monitoring hook
export const usePerformanceMonitor = (componentName) => {
  React.useEffect(() => {
    const startTime = performance.now();
    
    return () => {
      const endTime = performance.now();
      const renderTime = endTime - startTime;
      
      if (process.env.NODE_ENV === 'development') {
        console.log(`${componentName} render time: ${renderTime.toFixed(2)}ms`);
      }
    };
  }, [componentName]);
};

// Memory usage hook
export const useMemoryUsage = () => {
  const [memoryInfo, setMemoryInfo] = React.useState(null);

  React.useEffect(() => {
    if ('memory' in performance) {
      const updateMemoryInfo = () => {
        setMemoryInfo({
          used: Math.round(performance.memory.usedJSHeapSize / 1048576), // MB
          total: Math.round(performance.memory.totalJSHeapSize / 1048576), // MB
          limit: Math.round(performance.memory.jsHeapSizeLimit / 1048576) // MB
        });
      };

      updateMemoryInfo();
      const interval = setInterval(updateMemoryInfo, 5000);

      return () => clearInterval(interval);
    }
  }, []);

  return memoryInfo;
};