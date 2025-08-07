import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * ScrollToTop Component
 * 
 * A utility component that automatically scrolls the page to the top when the route changes.
 * Uses React Router's useLocation hook to detect route transitions and triggers scroll reset.
 * This improves user experience by ensuring new pages start at the top instead of maintaining
 * the previous page's scroll position.
 * 
 * Note: This component doesn't render any visible content (returns null).
 * It only provides scroll behavior as a side effect.
 * 
 * @returns {null} This component doesn't render anything visible
 */
const ScrollToTop = () => {
  // Get current pathname from React Router to detect route changes
  const { pathname } = useLocation();

  /**
   * Effect hook that runs whenever the pathname changes
   * Scrolls the window to the top-left corner (0, 0) on route transitions
   */
  useEffect(() => {
    // Scroll to top when pathname changes
    window.scrollTo(0, 0);
  }, [pathname]); // Re-run effect when pathname changes

  // This component doesn't render any JSX - it's purely for side effects
  return null;
};

export default ScrollToTop;