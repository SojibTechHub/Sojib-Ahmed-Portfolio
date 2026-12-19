import { Link } from 'react-router-dom';
import { Github, Linkedin, Mail, Phone, ShieldCheck } from 'lucide-react';
import { Container } from '../ui/Container';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { useProfile } from '../../hooks/useProfile';
import { NAV_LINKS } from '../../utils/constants';
import { scrollToSection } from '../../utils/helpers';

export const Footer = () => {
  const { profile } = useProfile();
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Github, href: profile.github, label: 'GitHub' },
    { icon: Linkedin, href: profile.linkedin, label: 'LinkedIn' },
    { icon: WhatsAppIcon, href: profile.whatsapp, label: 'WhatsApp' },
    { icon: Mail, href: profile.email ? `mailto:${profile.email}` : '', label: 'Email' },
    { icon: Phone, href: profile.phone ? `tel:${profile.phone}` : '', label: 'Phone' },
  ].filter((s) => Boolean(s.href));

  const scrollTo = (href: string) => scrollToSection(href);

  return (
    <footer className="w-full border-t border-border bg-surface/40 mt-24">
      <Container size="lg" className="py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={() => scrollTo('#hero')}
              className="inline-flex items-center gap-2 text-xl font-bold tracking-tight text-primary hover:text-accent transition-colors"
            >
              <span className="font-mono text-accent">&lt;/&gt;</span>
              <span className="lowercase">{profile.wordmark}</span>
            </button>
            <p className="text-sm text-secondary leading-relaxed max-w-sm">
              {profile.role} from {profile.location}. {profile.bio}
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 text-xs font-mono text-secondary-muted">
                <span className="w-2 h-2 rounded-full bg-accent/80" />
                {profile.availability
                  ? 'Available for freelance & full-time developer roles'
                  : 'Currently engaged in ongoing projects'}
              </span>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2">
              {NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <button
                    type="button"
                    onClick={() => scrollTo(item.href)}
                    className="text-sm text-secondary hover:text-accent transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social / Channels Column */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-primary font-semibold">
              Verified Presence
            </h4>
            <p className="text-xs text-secondary">
              Connect through verified channels:
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {socialLinks.map((link) => {
                const isDirect = link.href.startsWith('mailto:') || link.href.startsWith('tel:');
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target={isDirect ? undefined : '_blank'}
                    rel={isDirect ? undefined : 'noopener noreferrer'}
                    aria-label={link.label}
                    className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg border border-border bg-surface text-secondary hover:text-accent hover:border-accent/40 hover:bg-surface-elevated transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    <link.icon className="w-5 h-5" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-secondary-muted font-mono">
          <p>
            &copy; {currentYear} {profile.wordmark}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <span className="flex items-center gap-1.5">
              Designed with <span className="text-accent">#38BDF8</span> editorial aesthetics
            </span>
            <Link
              to="/admin/login"
              className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-2.5 py-1 text-[11px] font-medium text-secondary hover:border-accent/50 hover:text-accent transition-colors"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-accent" />
              <span>Admin Login</span>
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
