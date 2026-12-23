import { useQuery } from '@tanstack/react-query';
import { Star, Quote } from 'lucide-react';
import api from '../../api/axiosInstance';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Testimonial } from '../../types';
import { getInitials } from '../../utils/helpers';

const isImageUrl = (val?: string) => Boolean(val && (val.startsWith('http') || val.startsWith('/')));

export const Testimonials = () => {
  const { data } = useQuery({
    queryKey: ['testimonials'],
    queryFn: () => api.get('/testimonials').then((r) => r.data),
    staleTime: 300000,
    retry: 0,
  });

  const testimonials: Testimonial[] = Array.isArray(data?.data) ? data.data : [];

  if (testimonials.length === 0) return null;

  return (
    <section id="testimonials" className="scroll-mt-20 py-20 border-t border-border/60">
      <Container size="lg">
        <SectionHeading
          eyebrow="Feedback"
          title="Client Testimonials"
          description="What clients and collaborators say about working together."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <article
              key={t._id}
              className="group relative flex flex-col justify-between rounded-2xl border border-border bg-surface p-6 transition-[border-color,box-shadow] duration-200 hover:border-accent/40 hover:shadow-glow"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-full border border-accent/30 bg-accent-subtle flex items-center justify-center text-sm font-bold text-accent shrink-0 overflow-hidden">
                      {isImageUrl(t.avatar) ? (
                        <img src={t.avatar} alt={t.name} className="w-full h-full object-cover" />
                      ) : (
                        t.avatar || getInitials(t.name)
                      )}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-semibold text-sm text-primary truncate">{t.name}</h3>
                      <p className="text-xs font-mono text-secondary-muted truncate">
                        {t.role}
                        {t.company ? ` · ${t.company}` : ''}
                      </p>
                    </div>
                  </div>
                  <Quote className="w-5 h-5 text-accent/30 shrink-0" />
                </div>

                <div className="flex gap-1 mb-3">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={14}
                      className={i < t.rating ? 'text-amber-400 fill-amber-400' : 'text-border'}
                    />
                  ))}
                </div>

                <p className="text-sm text-secondary leading-relaxed">&ldquo;{t.review}&rdquo;</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
};
