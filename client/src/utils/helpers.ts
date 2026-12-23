export const cn = (...classes: (string | boolean | undefined | null)[]) =>
  classes.filter(Boolean).join(' ');

export const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });

export const truncate = (str: string, len: number) =>
  str.length > len ? str.substring(0, len) + '...' : str;

export const getInitials = (name: string) =>
  name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2);

export const formatDateRange = (start: string, end: string, current: boolean) => {
  if (current) return `${start} — Present`;
  return `${start} — ${end || 'Present'}`;
};

export const getSectionFlowTop = (el: HTMLElement): number => {
  return el.getBoundingClientRect().top + window.scrollY;
};

export const scrollToTopInstant = () => {
  window.scrollTo(0, 0);
};

export const scrollToSection = (hrefOrId: string) => {
  const id = hrefOrId.replace(/^#/, '');
  const el = document.getElementById(id);
  if (!el) return false;

  const header = document.querySelector('header');
  const headerH = header ? header.offsetHeight : 72;
  const targetTop = id === 'hero' ? 0 : Math.max(0, getSectionFlowTop(el) - headerH);

  window.scrollTo({ top: targetTop, behavior: 'smooth' });
  return true;
};

export const scrollToSectionWithRetry = (hrefOrId: string, maxFrames = 45) => {
  let frames = 0;
  const attempt = () => {
    if (scrollToSection(hrefOrId) || frames >= maxFrames) return;
    frames += 1;
    window.requestAnimationFrame(attempt);
  };
  window.requestAnimationFrame(attempt);
};
