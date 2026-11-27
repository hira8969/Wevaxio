import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock, Search } from 'lucide-react';
import { ArtworkVisual } from '@/components/common/ArtworkVisual';
import { SeoHead } from '@/components/common/SeoHead';
import { api } from '@/lib/api';
import type { BlogPostItem } from '@/types/cms';

export function BlogPage() {
  const [posts, setPosts] = useState<BlogPostItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    api
      .get<{ data: BlogPostItem[] }>('/blog')
      .then((res) => setPosts(res.data.data))
      .finally(() => setLoading(false));
  }, []);

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(posts.map((p) => p.category)))],
    [posts]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((p) => {
      const catMatch = category === 'All' || p.category === category;
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [posts, category, search]);

  return (
    <>
      <SeoHead pageKey="blog" />
      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx space-y-6">
          <div className="text-xs font-mono uppercase tracking-[0.2em] text-wvx-accent">
            WEVAXIO Journal
          </div>
          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text">
            Insights & Architecture Notes
          </h1>
          <p className="max-w-2xl text-base md:text-lg text-wvx-secondary leading-relaxed">
            Technical writing from our engineers and designers on AI UX, Three.js performance, and
            production MERN software.
          </p>

          <div className="pt-4 flex flex-col md:flex-row gap-4 md:items-center justify-between">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  className={`rounded-lg px-3.5 py-2 text-xs font-medium border transition-colors ${
                    category === cat
                      ? 'border-wvx-accent bg-wvx-elevated text-wvx-text'
                      : 'border-wvx-border bg-wvx-surface text-wvx-muted hover:text-wvx-text'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-wvx-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-xl border border-wvx-border bg-wvx-surface pl-10 pr-4 py-2 text-sm text-wvx-text placeholder:text-wvx-muted focus:border-wvx-accent focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="h-80 rounded-2xl surface-panel animate-pulse" />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div className="surface-panel rounded-2xl p-12 text-center text-wvx-muted">
              No published articles matched your search.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((post) => (
                <Link
                  key={post._id}
                  to={`/blog/${post.slug}`}
                  className="group surface-panel rounded-2xl overflow-hidden flex flex-col hover:border-wvx-accent transition-colors"
                >
                  <ArtworkVisual
                    imageUrl={post.coverImage}
                    title={post.title}
                    category={post.category}
                    seedKey={post.slug}
                    className="h-48 w-full"
                  />
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <div>
                      <div className="flex items-center gap-2 font-mono text-xs text-wvx-muted mb-2">
                        <Clock className="w-3.5 h-3.5 text-wvx-accent" />
                        <span>{post.readTimeMinutes} min read</span>
                      </div>
                      <h2 className="font-display text-xl font-semibold text-wvx-text group-hover:text-wvx-accent transition-colors">
                        {post.title}
                      </h2>
                      <p className="mt-2 text-sm text-wvx-muted leading-relaxed">{post.excerpt}</p>
                    </div>
                    <div className="pt-4 border-t border-wvx-border flex items-center justify-between text-xs">
                      <span className="text-wvx-secondary">{post.authorName}</span>
                      <span className="inline-flex items-center gap-1 text-wvx-accent">
                        Read Article <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

