import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';
import { ArtworkVisual } from '@/components/common/ArtworkVisual';
import { MarkdownRenderer } from '@/components/common/MarkdownRenderer';
import { SeoHead } from '@/components/common/SeoHead';
import { api } from '@/lib/api';
import type { BlogPostItem } from '@/types/cms';

export function BlogDetailPage() {
  const { slug } = useParams();
  const [post, setPost] = useState<BlogPostItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    api
      .get<{ data: BlogPostItem }>(`/blog/${slug}`)
      .then((res) => setPost(res.data.data))
      .catch(() => setPost(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="container-wvx pt-36 pb-24">
        <div className="h-72 rounded-2xl surface-panel animate-pulse" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="container-wvx pt-36 pb-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-wvx-text">Article Not Found</h1>
        <Link to="/blog" className="inline-flex items-center gap-2 text-wvx-accent">
          <ArrowLeft className="w-4 h-4" /> Back to Insights
        </Link>
      </div>
    );
  }

  const displayDate = new Date(post.publishedAt || post.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <>
      <SeoHead
        title={post.seo?.title || `${post.title} | WEVAXIO Insights`}
        description={post.seo?.description || post.excerpt}
        ogImage={post.seo?.ogImage || post.coverImage}
      />
      <article className="pt-36 pb-24">
        <div className="container-wvx max-w-4xl space-y-8">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-xs font-mono text-wvx-muted hover:text-wvx-accent"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> All Insights
          </Link>

          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-wvx-muted">
              <span className="text-wvx-accent">{post.category}</span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-wvx-accent" /> {displayDate}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-wvx-accent" /> {post.readTimeMinutes} min read
              </span>
            </div>

            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-wvx-text leading-tight">
              {post.title}
            </h1>
            <p className="text-lg text-wvx-secondary leading-relaxed">{post.excerpt}</p>
            <div className="text-sm text-wvx-muted">
              By <span className="text-wvx-text font-medium">{post.authorName}</span> —{' '}
              {post.authorRole}
            </div>
          </div>

          <ArtworkVisual
            imageUrl={post.coverImage}
            title={post.title}
            category={post.category}
            seedKey={post.slug}
            className="h-64 sm:h-80 w-full rounded-2xl border border-wvx-border"
          />

          <div className="pt-4">
            <MarkdownRenderer content={post.content} />
          </div>

          {post.tags.length > 0 && (
            <div className="pt-8 border-t border-wvx-border flex flex-wrap gap-2">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border border-wvx-border bg-wvx-surface px-3 py-1 font-mono text-xs text-wvx-secondary"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </article>
    </>
  );
}

