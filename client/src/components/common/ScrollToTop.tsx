import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { scrollToSectionWithRetry, scrollToTopInstant } from '../../utils/helpers';

export const ScrollToTop = () => {
  const { pathname, state, hash } = useLocation();

  useEffect(() => {
    const target = (state as { scrollTo?: string } | null)?.scrollTo || hash;
    if (pathname === '/' && target) {
      scrollToSectionWithRetry(target);
      return;
    }
    scrollToTopInstant();
  }, [pathname, state, hash]);

  return null;
};
