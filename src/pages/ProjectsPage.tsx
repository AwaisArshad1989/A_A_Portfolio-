import { useMemo, useState } from 'react';
import { PageHero } from '../components/PageHero';
import { ProjectCard } from '../components/ProjectCard';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { featuredProjects } from '../data/portfolio';

export function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(featuredProjects.map((p) => p.category)))],
    [],
  );

  const visibleProjects = useMemo(
    () =>
      selectedCategory === 'All'
        ? featuredProjects
        : featuredProjects.filter((p) => p.category === selectedCategory),
    [selectedCategory],
  );

  return (
    <div className="relative z-10 pb-24">
      <PageHero
        breadcrumb="Projects"
        tag="// 04. FEATURED ENGINEERING"
        title="Featured Projects"
        subtitle="A curated showcase of blockchain infrastructure, concurrent systems programming, C++ OOP architecture, and full-stack MERN applications."
      />

      <section className="mx-auto mt-10 w-full max-w-6xl px-5 sm:px-6">
        <RevealBlock className="glass-panel mb-8 flex flex-wrap items-center gap-2 rounded-2xl p-4">
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                aria-pressed={active}
                className="min-h-10 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm"
                style={{
                  backgroundColor: active ? 'var(--accent-soft-purple)' : 'var(--bg-secondary)',
                  borderColor: active ? 'var(--border-accent)' : 'var(--border-subtle)',
                  color: active ? 'var(--accent-purple)' : 'var(--text-secondary)',
                }}
              >
                {cat}
              </button>
            );
          })}
        </RevealBlock>

        <StaggerGrid className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <StaggerItem key={project.id} className="h-full">
              <ProjectCard project={project} />
            </StaggerItem>
          ))}
        </StaggerGrid>
      </section>
    </div>
  );
}
