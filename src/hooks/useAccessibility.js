import { useEffect, useRef } from 'react';

/**
 * Custom hook to manage accessibility and prevent aria-hidden conflicts
 * @param {boolean} isVisible - Whether the component is visible
 * @param {string} role - ARIA role for the component
 * @param {string} label - ARIA label for the component
 */
export const useAccessibility = (isVisible = true, role = null, label = null) => {
  const elementRef = useRef(null);

  useEffect(() => {
    if (elementRef.current && isVisible) {
      // Ensure the element is accessible
      if (role) {
        elementRef.current.setAttribute('role', role);
      }
      if (label) {
        elementRef.current.setAttribute('aria-label', label);
      }
      
      // Remove any conflicting aria-hidden attributes
      if (elementRef.current.hasAttribute('aria-hidden')) {
        elementRef.current.removeAttribute('aria-hidden');
      }
      
      // Check parent elements for aria-hidden conflicts
      let parent = elementRef.current.parentElement;
      while (parent && parent !== document.body) {
        if (parent.hasAttribute('aria-hidden') && parent.getAttribute('aria-hidden') === 'true') {
          // If parent has aria-hidden="true", ensure our element can still receive focus
          elementRef.current.setAttribute('tabindex', '0');
          break;
        }
        parent = parent.parentElement;
      }
    }
  }, [isVisible, role, label]);

  return elementRef;
};

/**
 * Hook to manage focus trap for modals and dialogs
 * @param {boolean} isOpen - Whether the modal is open
 * @param {React.RefObject} containerRef - Reference to the modal container
 */
export const useFocusTrap = (isOpen, containerRef) => {
  useEffect(() => {
    if (!isOpen || !containerRef.current) return;

    const container = containerRef.current;
    const focusableElements = container.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    
    if (focusableElements.length === 0) return;

    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    const handleTabKey = (e) => {
      if (e.key === 'Tab') {
        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            e.preventDefault();
            lastElement.focus();
          }
        } else {
          if (document.activeElement === lastElement) {
            e.preventDefault();
            firstElement.focus();
          }
        }
      }
    };

    container.addEventListener('keydown', handleTabKey);
    
    // Focus the first element when modal opens
    firstElement.focus();

    return () => {
      container.removeEventListener('keydown', handleTabKey);
    };
  }, [isOpen, containerRef]);
};
