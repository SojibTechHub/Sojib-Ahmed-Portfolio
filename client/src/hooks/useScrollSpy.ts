import { useEffect, useRef } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { setActiveSection } from '../store/uiSlice';
import { getSectionFlowTop } from '../utils/helpers';

const SECTION_IDS = [
  'hero',
  'about',
  'skills',
  'projects',
  'services',
  'certificates',
  'education',
  'resume',
  'contact',
];

let navLockUntil = 0;

export const lockScrollSpyTemporarily = (ms = 900) => {
  navLockUntil = Date.now() + ms;
};

export const useScrollSpy = () => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const ticking = useRef(false);
  const lastSectionRef = useRef<string>('hero');

  useEffect(() => {
    const commitSection = (next: string) => {
      if (lastSectionRef.current !== next) {
        lastSectionRef.current = next;
        dispatch(setActiveSection(next));
      }
    };

    if (pathname.startsWith('/projects')) {
      commitSection('projects');
      return;
    }
    if (pathname !== '/') {
      commitSection('');
      return;
    }

    const cancelLock = () => {
      navLockUntil = 0;
    };

    const detectSection = () => {
      if (Date.now() < navLockUntil) return;

      const header = document.querySelector('header');
      const headerH = header ? header.offsetHeight : 72;
      const scrollPos = window.scrollY + headerH + 140;

      for (let i = SECTION_IDS.length - 1; i >= 0; i--) {
        const el = document.getElementById(SECTION_IDS[i]);
        if (el && getSectionFlowTop(el) <= scrollPos) {
          commitSection(SECTION_IDS[i]);
          return;
        }
      }

      commitSection('hero');
    };

    const handleScroll = () => {
      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          detectSection();
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    // Wait one frame after route mount so home sections & sticky panels are measured accurately
    const initRaf = window.requestAnimationFrame(detectSection);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    window.addEventListener('wheel', cancelLock, { passive: true });
    window.addEventListener('touchstart', cancelLock, { passive: true });

    return () => {
      window.cancelAnimationFrame(initRaf);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.removeEventListener('wheel', cancelLock);
      window.removeEventListener('touchstart', cancelLock);
    };
  }, [dispatch, pathname]);
};
