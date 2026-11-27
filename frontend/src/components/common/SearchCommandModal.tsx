import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Boxes, Cpu, FileText, FolderKanban, Search, X } from 'lucide-react';
import { api } from '@/lib/api';

interface SearchResults {
  products: Array<{
    _id: string;
    name: string;
    slug: string;
    category: string;
    shortDescription: string;
  }>;
  services: Array<{ _id: string; title: string; slug: string; shortDescription: string; category: string }>;
  projects: Array<{ _id: string; title: string; slug: string; summary: string; category: string }>;
  posts: Array<{ _id: string; title: string; slug: string; excerpt: string; category: string }>;
}

interface SearchCommandModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchCommandModal({ open, onClose }: SearchCommandModalProps) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<SearchResults>({
    products: [],
    services: [],
    projects: [],
    posts: [],
  });

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const trimmed = query.trim();
    if (!trimmed) {
      setResults({ products: [], services: [], projects: [], posts: [] });
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      try {
        const res = await api.get<{ data: SearchResults }>('/search', { params: { q: trimmed } });
        setResults(res.data.data);
      } catch {
        // Ignore transient errors
      } finally {
        setLoading(false);
      }
    }, 220);

    return () => clearTimeout(timer);
  }, [query, open]);

  const go = (path: string) => {
    onClose();
    setQuery('');
    navigate(path);
  };

  const hasAny =
    results.products.length > 0 ||
    results.services.length > 0 ||
    results.projects.length > 0 ||
    results.posts.length > 0;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-md flex items-start justify-center pt-20 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18, ease: [0.23, 1, 0.32, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl rounded-2xl border border-wvx-border bg-wvx-surface shadow-2xl overflow-hidden"
            role="dialog"
            aria-label="Global search"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-wvx-border">
              <Search className="w-4 h-4 text-wvx-accent" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search software products, services, case studies, or insights..."
                className="flex-1 bg-transparent text-sm text-wvx-text placeholder:text-wvx-subtle focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="rounded-lg p-1.5 text-wvx-muted hover:text-wvx-text hover:bg-wvx-elevated"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-[65vh] overflow-y-auto p-4 space-y-5">
              {!query.trim() && (
                <div className="py-6 text-center text-sm text-wvx-muted">
                  Search across WEVAXIO CRM, ERP, Billing, AI software products, services, and case studies.
                </div>
              )}

              {loading && (
                <div className="py-6 text-center text-sm text-wvx-muted">Searching catalog...</div>
              )}

              {query.trim() && !loading && !hasAny && (
                <div className="py-6 text-center text-sm text-wvx-muted">
                  No matching entries found for &quot;{query}&quot;.
                </div>
              )}

              {results.products.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-wvx-accent">
                    <Boxes className="w-3.5 h-3.5" /> Software Products
                  </div>
                  <div className="space-y-1.5">
                    {results.products.map((prod) => (
                      <button
                        key={prod._id}
                        type="button"
                        onClick={() => go(`/products/${prod.slug}`)}
                        className="w-full text-left rounded-xl p-3 hover:bg-wvx-elevated flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-medium text-wvx-text">
                            {prod.name}{' '}
                            <span className="text-xs font-normal text-wvx-accent">
                              ({prod.category})
                            </span>
                          </div>
                          <div className="text-xs text-wvx-muted line-clamp-1">
                            {prod.shortDescription}
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-wvx-subtle shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.services.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-wvx-accent">
                    <Cpu className="w-3.5 h-3.5" /> Services
                  </div>
                  <div className="space-y-1.5">
                    {results.services.map((s) => (
                      <button
                        key={s._id}
                        type="button"
                        onClick={() => go(`/services/${s.slug}`)}
                        className="w-full text-left rounded-xl p-3 hover:bg-wvx-elevated flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-medium text-wvx-text">{s.title}</div>
                          <div className="text-xs text-wvx-muted line-clamp-1">{s.shortDescription}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-wvx-subtle shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.projects.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-wvx-accent">
                    <FolderKanban className="w-3.5 h-3.5" /> Case Studies
                  </div>
                  <div className="space-y-1.5">
                    {results.projects.map((p) => (
                      <button
                        key={p._id}
                        type="button"
                        onClick={() => go(`/projects/${p.slug}`)}
                        className="w-full text-left rounded-xl p-3 hover:bg-wvx-elevated flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-medium text-wvx-text">{p.title}</div>
                          <div className="text-xs text-wvx-muted line-clamp-1">{p.summary}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-wvx-subtle shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.posts.length > 0 && (
                <div>
                  <div className="mb-2 flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-wvx-accent">
                    <FileText className="w-3.5 h-3.5" /> Insights
                  </div>
                  <div className="space-y-1.5">
                    {results.posts.map((post) => (
                      <button
                        key={post._id}
                        type="button"
                        onClick={() => go(`/blog/${post.slug}`)}
                        className="w-full text-left rounded-xl p-3 hover:bg-wvx-elevated flex items-center justify-between gap-3 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-medium text-wvx-text">{post.title}</div>
                          <div className="text-xs text-wvx-muted line-clamp-1">{post.excerpt}</div>
                        </div>
                        <ArrowRight className="w-4 h-4 text-wvx-subtle shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
