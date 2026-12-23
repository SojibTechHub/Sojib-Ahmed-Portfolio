import { useState, useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Mail, MapPin, Clock, Send, Phone, Github, Linkedin, ArrowUpRight } from 'lucide-react';
import { toast } from 'react-toastify';
import { useMutation } from '@tanstack/react-query';
import { submitContact } from '../../api/contactApi';
import { Button } from '../ui/Button';
import { Container } from '../ui/Container';
import { Input, TextArea } from '../ui/Input';
import { WhatsAppIcon } from '../ui/WhatsAppIcon';
import { useProfile } from '../../hooks/useProfile';
import { contactSchema, ContactFormData } from '../../utils/validators';
import { BUDGET_OPTIONS } from '../../utils/constants';
import { cn } from '../../utils/helpers';

export const Contact = () => {
  const { profile } = useProfile();
  const [budget, setBudget] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const mutation = useMutation({
    mutationFn: submitContact,
    onSuccess: () => {
      toast.success('Message sent successfully! I will get back to you soon.');
      reset();
      setBudget('');
    },
    onError: () => toast.error('Failed to send message. Please try again later.'),
  });

  const onSubmit = useCallback(
    (data: ContactFormData) => {
      mutation.mutate({ ...data, budget });
    },
    [mutation, budget]
  );

  const verifiedSocials = [
    { label: 'GitHub', href: profile.github, icon: Github },
    { label: 'LinkedIn', href: profile.linkedin, icon: Linkedin },
    { label: 'WhatsApp', href: profile.whatsapp, icon: WhatsAppIcon },
    { label: 'Email', href: profile.email ? `mailto:${profile.email}` : '', icon: Mail },
  ].filter((s) => Boolean(s.href));

  return (
    <section id="contact" className="scroll-mt-20 py-20 border-t border-border/60">
      <Container size="lg">
        <div className="relative rounded-3xl border border-border bg-gradient-to-b from-surface to-surface-muted p-6 sm:p-10 lg:p-14 overflow-hidden shadow-glow">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[radial-gradient(circle,rgba(56,189,248,0.12),transparent_70%)] pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left CTA & Details */}
            <div className="lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-mono uppercase tracking-widest text-accent bg-accent-subtle border border-accent/20">
                <Mail className="w-3.5 h-3.5" />
                <span>Get in Touch</span>
              </div>

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-primary leading-tight">
                Let&apos;s build something meaningful.
              </h2>

              <p className="text-sm sm:text-base text-secondary leading-relaxed">
                Whether you have a fullstack web project, a freelance idea, or a developer opportunity—my inbox and WhatsApp are open.
              </p>

              <div className="space-y-3 pt-1">
                {profile.email && (
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-surface/70 hover:border-accent/40 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-accent-subtle text-accent shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-secondary-muted">Email</p>
                      <p className="text-sm font-medium text-primary truncate">{profile.email}</p>
                    </div>
                  </a>
                )}

                {profile.whatsapp && (
                  <a
                    href={profile.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl border border-border bg-surface/70 hover:border-accent/40 transition-colors"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="p-2 rounded-lg bg-accent-subtle text-accent shrink-0">
                        <WhatsAppIcon className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-xs font-mono text-secondary-muted">WhatsApp</p>
                        <p className="text-sm font-medium text-primary">{profile.phone}</p>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-accent shrink-0" />
                  </a>
                )}

                {profile.phone && (
                  <a
                    href={`tel:${profile.phone}`}
                    className="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-surface/70 hover:border-accent/40 transition-colors"
                  >
                    <div className="p-2 rounded-lg bg-accent-subtle text-accent shrink-0">
                      <Phone className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-mono text-secondary-muted">Direct Call</p>
                      <p className="text-sm font-medium text-primary">{profile.phone}</p>
                    </div>
                  </a>
                )}

                <div className="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-surface/70">
                  <div className="p-2 rounded-lg bg-accent-subtle text-accent shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-secondary-muted">Location</p>
                    <p className="text-sm font-medium text-primary">{profile.location}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3.5 rounded-xl border border-border bg-surface/70">
                  <div className="p-2 rounded-lg bg-accent-subtle text-accent shrink-0">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-mono text-secondary-muted">Availability</p>
                    <p className="text-sm font-medium text-accent flex items-center gap-2">
                      <span
                        className={cn(
                          'w-2 h-2 rounded-full',
                          profile.availability ? 'bg-accent animate-pulse' : 'bg-secondary-muted'
                        )}
                      />
                      {profile.availability ? 'Available for work' : 'Currently busy'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-border/80 flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-mono text-secondary-muted mr-1">Verified:</span>
                {verifiedSocials.map((s) => {
                  const isDirect = s.href.startsWith('mailto:');
                  return (
                    <a
                      key={s.label}
                      href={s.href}
                      target={isDirect ? undefined : '_blank'}
                      rel={isDirect ? undefined : 'noopener noreferrer'}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-border bg-surface text-xs font-medium text-primary hover:border-accent/50 hover:bg-surface-elevated hover:text-accent transition-all"
                    >
                      <s.icon className="w-3.5 h-3.5 text-accent" />
                      <span>{s.label}</span>
                      <ArrowUpRight className="w-3 h-3 text-secondary" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Right Contact Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-border bg-surface/90 p-6 sm:p-8">
                <h3 className="text-lg font-bold text-primary mb-1">Send a Direct Message</h3>
                <p className="text-xs text-secondary-muted font-mono mb-6">
                  Typically replies within 24 hours
                </p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Input label="Name" placeholder="Your name" error={errors.name?.message} {...register('name')} />
                    <Input
                      label="Email"
                      type="email"
                      placeholder="your@email.com"
                      error={errors.email?.message}
                      {...register('email')}
                    />
                  </div>

                  <Input
                    label="Subject"
                    placeholder="What is this about?"
                    error={errors.subject?.message}
                    {...register('subject')}
                  />

                  <TextArea
                    label="Message"
                    rows={5}
                    placeholder="Tell me about your project..."
                    error={errors.message?.message}
                    {...register('message')}
                  />

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-secondary-muted mb-2">
                      Budget Range
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {BUDGET_OPTIONS.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b === budget ? '' : b)}
                          className={cn(
                            'px-3.5 py-2 rounded-lg text-xs font-medium transition-all duration-200 border',
                            budget === b
                              ? 'border-accent/40 bg-accent-subtle text-accent'
                              : 'border-border bg-surface-muted text-secondary hover:border-accent/30 hover:text-primary'
                          )}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <Button type="submit" loading={mutation.isPending} icon={<Send className="w-4 h-4" />} size="lg" className="w-full">
                    Send Message
                  </Button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};
