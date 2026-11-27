import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ExternalLink } from 'lucide-react';
import { ArtworkVisual } from '@/components/common/ArtworkVisual';
import { MarkdownRenderer } from '@/components/common/MarkdownRenderer';
import { SeoHead } from '@/components/common/SeoHead';
import { resolveProjectVisualUrl } from '@/constants/portfolioVisuals';
import { api, resolveMediaUrl } from '@/lib/api';
import type { ProjectItem } from '@/types/cms';

export function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState<ProjectItem | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!slug) return;
    setLoading(true);
    api
      .get<{ data: ProjectItem }>(`/projects/${slug}`)
      .then((res) => setProject(res.data.data))
      .catch(() => setProject(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="container-wvx pt-36 pb-24">
        <div className="h-80 rounded-2xl surface-panel animate-pulse" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="container-wvx pt-36 pb-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-wvx-text">Case Study Not Found</h1>
        <Link to="/portfolio" className="inline-flex items-center gap-2 text-wvx-accent">
          <ArrowLeft className="w-4 h-4" /> Back to Portfolio
        </Link>
      </div>
    );
  }

  return (
    <>
      <SeoHead
        title={project.seo?.title || `${project.title} | WEVAXIO Case Study`}
        description={project.seo?.description || project.summary}
        ogImage={project.seo?.ogImage || project.thumbnailUrl}
      />
      <section className="pt-36 pb-16 border-b border-wvx-border hairline-grid">
        <div className="container-wvx space-y-6">
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2 text-xs font-mono text-wvx-muted hover:text-wvx-accent"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Back to Portfolio
          </Link>

          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-xs text-wvx-accent">{project.category}</span>
            <span className="text-wvx-muted">·</span>
            <span className="font-mono text-xs text-wvx-muted">{project.clientLabel}</span>
            {project.isSample && (
              <span className="rounded-md border sample-chip px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ">
                Sample Architectural Concept
              </span>
            )}
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-wvx-text max-w-4xl">
            {project.title}
          </h1>
          <p className="max-w-3xl text-lg text-wvx-secondary leading-relaxed">{project.summary}</p>

          <div
            className="pt-4"
            data-shared-id={`project-${project.slug}`}
            data-shared-title={project.title}
          >
            <ArtworkVisual
              imageUrl={resolveProjectVisualUrl(project.slug, project.thumbnailUrl)}
              overlay={false}
              title={project.title}
              category={project.category}
              seedKey={project.slug}
              className="h-72 md:h-[420px] w-full rounded-2xl border border-wvx-border"
            />
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container-wvx grid grid-cols-1 lg:grid-cols-12 gap-12">
          <div className="lg:col-span-8 space-y-10">
            {project.challenge && (
              <div className="surface-panel rounded-2xl p-7 space-y-3">
                <h2 className="font-display text-2xl font-semibold text-wvx-text">The Challenge</h2>
                <p className="text-wvx-secondary leading-relaxed">{project.challenge}</p>
              </div>
            )}

            {project.solution && (
              <div className="surface-panel rounded-2xl p-7 space-y-3">
                <h2 className="font-display text-2xl font-semibold text-wvx-text">
                  Engineering & Design Solution
                </h2>
                <p className="text-wvx-secondary leading-relaxed">{project.solution}</p>
              </div>
            )}

            {project.architectureNotes && (
              <div className="surface-panel rounded-2xl p-7 space-y-3">
                <h2 className="font-display text-2xl font-semibold text-wvx-text">
                  System Architecture
                </h2>
                <p className="text-wvx-secondary leading-relaxed">{project.architectureNotes}</p>
              </div>
            )}

            {project.caseStudyBody && (
              <div className="pt-2">
                <MarkdownRenderer content={project.caseStudyBody} />
              </div>
            )}

            {project.galleryUrls.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {project.galleryUrls.map((url, idx) => (
                  <img
                    key={url}
                    src={resolveMediaUrl(url)}
                    alt={`${project.title} view ${idx + 1}`}
                    className="rounded-2xl border border-wvx-border w-full h-56 object-cover"
                    loading="lazy"
                  />
                ))}
              </div>
            )}
          </div>

          <aside className="lg:col-span-4 space-y-6">
            <div className="surface-panel rounded-2xl p-7 space-y-5 sticky top-28">
              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-wvx-muted mb-2">
                  Year
                </div>
                <div className="font-mono text-sm text-wvx-text">{project.year}</div>
              </div>

              {project.deliverables.length > 0 && (
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-wvx-muted mb-2.5">
                    Deliverables
                  </div>
                  <ul className="space-y-2">
                    {project.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2 text-sm text-wvx-secondary">
                        <CheckCircle2 className="w-4 h-4 text-wvx-accent shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div>
                <div className="text-xs font-mono uppercase tracking-wider text-wvx-muted mb-2.5">
                  Technologies Used
                </div>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-wvx-border bg-wvx-surface px-3 py-1 font-mono text-xs text-wvx-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-wvx-border space-y-3">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-wvx-border py-2.5 text-sm font-medium text-wvx-text hover:border-wvx-accent"
                  >
                    Visit Deployment <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                <Link
                  to={`/contact?service=${encodeURIComponent(project.category)}`}
                  className="flex w-full items-center justify-center gap-2 rounded-xl wvx-btn-primary py-3 text-sm font-semibold  hover:brightness-110 transition-all"
                >
                  Build Something Similar <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}

