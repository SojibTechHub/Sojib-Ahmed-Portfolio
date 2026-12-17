import React from 'react';
import { cn } from '../../utils/helpers';

interface StackingSectionProps {
  index: number;
  className?: string;
  children: React.ReactNode;
}

export function StackingSection({ index, className, children }: StackingSectionProps) {
  const ref = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const update = () => {
      const section = el.firstElementChild as HTMLElement | null;
      if (!section) return;

      const navbar = document.querySelector('header');
      const navbarHeight = navbar ? navbar.offsetHeight : 72;
      const viewport = document.documentElement.clientHeight || window.innerHeight;
      const overflow = el.offsetHeight - viewport;

      // On mobile (< 768px), normal document flow keeps scrolling smooth without sticky overlaps
      if (window.innerWidth < 768) {
        el.style.setProperty('--stack-top', '0px');
        return;
      }

      if (overflow <= 0) {
        el.style.setProperty('--stack-top', `${navbarHeight}px`);
        return;
      }

      const paddingBottom = parseFloat(window.getComputedStyle(section).paddingBottom) || 0;
      let windowStart = Math.max(0, overflow);

      const heading = section.querySelector('h1, h2, h3');
      if (heading) {
        const panelTop = el.getBoundingClientRect().top;
        const headerTop = (
          heading.parentElement && heading.parentElement !== section
            ? heading.parentElement
            : heading
        ).getBoundingClientRect().top - panelTop;

        let headerEnd: Element = heading;
        for (
          let sibling = heading.nextElementSibling;
          sibling && sibling.tagName === 'P';
          sibling = sibling.nextElementSibling
        ) {
          headerEnd = sibling;
        }
        const headerBottom = headerEnd.getBoundingClientRect().bottom - panelTop;
        const collides = headerBottom > windowStart && headerTop - windowStart < navbarHeight;
        if (collides) {
          const minWindowStart = overflow - paddingBottom;
          const clearsNavbar = Math.max(0, headerTop - navbarHeight);
          windowStart =
            clearsNavbar >= minWindowStart
              ? clearsNavbar
              : headerBottom >= minWindowStart
                ? headerBottom
                : windowStart;
        }
      }

      el.style.setProperty('--stack-top', `${-windowStart}px`);
    };

    update();

    const observer = new ResizeObserver(update);
    observer.observe(el);
    window.addEventListener('resize', update);

    let disposed = false;
    document.fonts?.ready.then(() => {
      if (!disposed) update();
    });

    return () => {
      disposed = true;
      observer.disconnect();
      window.removeEventListener('resize', update);
    };
  }, []);

  return (
    <div
      ref={ref}
      data-stack-panel
      className={cn(
        'md:sticky w-full bg-background',
        index > 0 && 'md:overflow-clip md:rounded-t-2xl',
        className
      )}
      style={{ top: 'var(--stack-top, 0px)', zIndex: index + 1 }}
    >
      {children}
    </div>
  );
}
