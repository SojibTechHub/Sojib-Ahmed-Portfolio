import { useMemo, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, Clock, Search } from 'lucide-react';
import { getBlogs } from '../../api/blogApi';
import { Badge } from '../ui/Badge';
import { Container } from '../ui/Container';
import { SectionHeading } from '../ui/SectionHeading';
import { Blog } from '../../types';
import { FALLBACK_BLOGS } from '../../utils/constants';
import { cn, formatDate } from '../../utils/helpers';

export const BlogSection = () => {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');

  const { data } = useQuery({ queryKey: ['blogs'], queryFn: () => getBlogs(1), staleTime: 300000, retry: 0 });

  const apiBlogs: Blog[] = data?.data?.blogs || [];
  const allBlogs = apiBlogs.length > 0 ? apiBlogs : FALLBACK_BLOGS;

  const categories = useMemo(() => {
    const cats = Array.from(new Set(allBlogs.map((b) => b.category).filter(Boolean)));
    return ['All', ...cats];
  }, [allBlogs]);

  const blogs = useMemo(() => {
    return allBlogs.filter((post) => {
      const catOk = selectedCat === 'All' || post.category.toLowerCase() === selectedCat.toLowerCase();
      const q = search.trim().toLowerCase();
      const searchOk =
        !q ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.tags?.some((t) => t.toLowerCase().includes(q));
      return catOk && searchOk;
    });
  }, [allBlogs, selectedCat, search]);

  if (allBlogs.length === 0) return null;

  return (
    <section id="blog" className="scroll-mt-20 py-20 border-t border-border/60">
      <Container size="lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <SectionHeading
            eyebrow="Writing & Insights"
            title="Thinking Out Loud"
            description="Technical articles on MERN Stack architecture, React performance, MongoDB indexing, and JWT security."
            className="mb-0"
          />
          <Link
            to={`/blog/${allBlogs[0].slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-accent hover:underline group shrink-0"
          >
            <span>Read Featured Post</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Search + Category Pills */}
        <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center justify-between mb-10">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-secondary-muted" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search articles..."
              className="w-full rounded-xl border border-border bg-surface pl-10 pr-4 py-2 text-xs sm:text-sm text-primary placeholder:text-secondary-muted focus:border-accent/50 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCat(cat)}
                className={cn(
                  'rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors',
                  selectedCat === cat
                    ? 'border-accent/40 bg-accent-subtle text-accent'
                    : 'border-border bg-surface text-secondary hover:border-accent/30 hover:text-primary'
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {blogs.length === 0 ? (
          <div className="rounded-2xl border border-border bg-surface p-10 text-center">
            <p className="text-sm text-secondary">No articles match your filter.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {blogs.map((post) => (
              <article
                key={post._id}
                className="group relative flex flex-col justify-between p-6 sm:p-7 rounded-2xl border border-border bg-surface hover:border-accent/40 hover:bg-surface-elevated transition-[background-color,border-color] duration-200"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3 text-xs font-mono text-secondary-muted">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5" />
                      <time dateTime={post.createdAt}>{formatDate(post.createdAt)}</time>
                    </div>
                    <div className="flex items-center gap-2">
                      {post.category && <Badge variant="accent">{post.category}</Badge>}
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" />
                        {post.readTime} min read
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-primary group-hover:text-accent transition-colors">
                      <Link to={`/blog/${post.slug}`}>{post.title}</Link>
                    </h3>
                    <p className="mt-3 text-sm text-secondary leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {post.tags?.map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="mt-6 pt-5 border-t border-border flex items-center justify-between">
                  <Link
                    to={`/blog/${post.slug}`}
                    className="text-xs font-semibold text-accent group-hover:underline inline-flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </Container>
    </section>
  );
};
