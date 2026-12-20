import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { TechIcon } from '../components/TechIcon';
import { RevealBlock, StaggerGrid, StaggerItem } from '../components/MotionPrimitives';
import { skillCategories } from '../data/portfolio';

const accentBadge = {
  cyan: { bg: 'var(--accent-soft-cyan)', text: 'var(--accent-cyan)' },
  blue: { bg: 'var(--accent-soft-blue)', text: 'var(--accent-blue)' },
  purple: { bg: 'var(--accent-soft-purple)', text: 'var(--accent-purple)' },
  emerald: { bg: 'var(--accent-soft-emerald)', text: 'var(--accent-emerald)' },
};

export function SkillsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [query, setQuery] = useState('');

  const filteredCategories = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skillCategories
      .filter((cat) => selectedCategory === 'all' || cat.id === selectedCategory)
      .map((cat) => ({
        ...cat,
        items: q ? cat.items.filter((item) => item.name.toLowerCase().includes(q)) : cat.items,
      }))
      .filter((cat) => cat.items.length > 0);
  }, [selectedCategory, query]);

  return (
    <div className="relative z-10 pb-24">
      <PageHero
        breadcrumb="Skills"
        tag="// 02. TECHNICAL STACK"
        title="Technical Skills"
        subtitle="Production technologies, frameworks, databases, blockchain tooling, and core computer science principles applied across my work."
      />

      <section className="mx-auto mt-10 w-full max-w-6xl px-5 sm:px-6">
        <RevealBlock className="glass-panel mb-8 flex flex-col gap-4 rounded-2xl p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter skills by category">
            <button
              type="button"
              onClick={() => setSelectedCategory('all')}
              aria-pressed={selectedCategory === 'all'}
              className="min-h-10 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm"
              style={{
                backgroundColor: selectedCategory === 'all' ? 'var(--accent-soft-cyan)' : 'var(--bg-secondary)',
                borderColor: selectedCategory === 'all' ? 'var(--border-accent)' : 'var(--border-subtle)',
                color: selectedCategory === 'all' ? 'var(--accent-cyan)' : 'var(--text-secondary)',
              }}
            >
              All Domains
            </button>
            {skillCategories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setSelectedCategory(cat.id)}
                  aria-pressed={active}
                  className="min-h-10 rounded-xl border px-3.5 py-1.5 text-xs font-semibold transition-colors sm:text-sm"
                  style={{
                    backgroundColor: active ? 'var(--accent-soft-cyan)' : 'var(--bg-secondary)',
                    borderColor: active ? 'var(--border-accent)' : 'var(--border-subtle)',
                    color: active ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                  }}
                >
                  {cat.title}
                </button>
              );
            })}
          </div>

          <search className="relative w-full lg:w-64">
            <label htmlFor="skill-search" className="visually-hidden">
              Search technical skills
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
              aria-hidden="true"
            />
            <input
              id="skill-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter skills (e.g. TypeScript)..."
              autoCorrect="off"
              autoCapitalize="none"
              spellCheck={false}
              className="field-control pl-10 text-sm"
            />
          </search>
        </RevealBlock>

        {filteredCategories.length === 0 ? (
          <div className="glass-panel rounded-2xl p-10 text-center">
            <p className="text-base font-semibold" style={{ color: 'var(--text-main)' }}>
              No matching skills found for &ldquo;{query}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setSelectedCategory('all');
              }}
              className="mt-4 inline-flex min-h-10 items-center rounded-xl border px-4 py-2 text-sm font-semibold"
              style={{
                borderColor: 'var(--border-accent)',
                color: 'var(--accent-cyan)',
              }}
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <StaggerGrid className="grid gap-6 md:grid-cols-2">
            {filteredCategories.map((category) => {
              const badge = accentBadge[category.accent];
              return (
                <StaggerItem key={category.id}>
                  <section className="glass-panel glass-panel-hover flex h-full flex-col rounded-2xl p-6 sm:p-7">
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div>
                        <h2 className="text-xl font-bold" style={{ color: 'var(--text-main)' }}>
                          {category.title}
                        </h2>
                        <p className="mt-1 text-sm" style={{ color: 'var(--text-muted)' }}>
                          {category.subtitle}
                        </p>
                      </div>
                      <span
                        className="font-mono-code shrink-0 rounded-full px-3 py-1 text-xs font-medium"
                        style={{ backgroundColor: badge.bg, color: badge.text }}
                      >
                        {category.items.length} skills
                      </span>
                    </div>

                    <div className="mt-2 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {category.items.map((skill) => (
                        <div
                          key={skill.name}
                          className="flex items-center gap-3 rounded-xl border px-3.5 py-2.5 transition-colors"
                          style={{
                            backgroundColor: 'var(--bg-secondary)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          <span
                            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg"
                            style={{ backgroundColor: badge.bg, color: badge.text }}
                          >
                            <TechIcon iconKey={skill.iconKey} className="h-4 w-4" />
                          </span>
                          <span className="text-sm font-medium" style={{ color: 'var(--text-main)' }}>
                            {skill.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        )}
      </section>
    </div>
  );
}
