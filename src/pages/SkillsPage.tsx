import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { SkillCard } from '../components/SkillCard';
import { skillCategories, SkillCategory, skills } from '../data/skills';
import { usePageSEO } from '../hooks/usePageSEO';

export function SkillsPage() {
  usePageSEO({
    title: 'Skills | Amanuel Bereket',
    description:
      'Technologies Amanuel Bereket is learning and practicing across AI, Programming, Backend, Databases, Application Development, and Tools.',
  });

  const [selectedCategory, setSelectedCategory] = useState<'All' | SkillCategory>('All');
  const [query, setQuery] = useState('');

  const filteredSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    return skills.filter((item) => {
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  const grouped = useMemo(() => {
    const categoriesToShow =
      selectedCategory === 'All' ? skillCategories : [selectedCategory];
    return categoriesToShow
      .map((cat) => ({
        category: cat,
        items: filteredSkills.filter((s) => s.category === cat),
      }))
      .filter((g) => g.items.length > 0);
  }, [filteredSkills, selectedCategory]);

  return (
    <div className="max-w-6xl mx-auto px-5 sm:px-8 py-14 sm:py-20 space-y-12">
      <header className="space-y-3 max-w-2xl">
        <p className="text-xs font-mono text-[#D7FF00]">Skills</p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight text-[#FFFFFF]">
          Technologies &amp; Tools
        </h1>
        <p className="text-base text-[#A3A3A3] leading-relaxed">
          Focused on AI engineering as my primary direction, supported by Python, backend APIs,
          databases, and application development—labeled honestly without skill percentages.
        </p>
      </header>

      <div className="space-y-4 pb-6 hairline-b">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative w-full md:max-w-sm">
            <Search className="w-4 h-4 text-[#A3A3A3] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Python, FastAPI, Ollama..."
              aria-label="Search skills"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[#101010] hairline-border text-sm text-[#FFFFFF] placeholder:text-[#A3A3A3]/60 focus:border-[#D7FF00] focus:outline-none transition-colors"
            />
          </div>
          <p className="text-xs font-mono tabular-nums text-[#A3A3A3]">
            {filteredSkills.length} of {skills.length}
          </p>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5"
          role="group"
          aria-label="Filter skills by category"
        >
          {(['All', ...skillCategories] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-[#D7FF00] text-[#000000]'
                    : 'bg-[#101010] text-[#A3A3A3] hover:text-[#FFFFFF] hairline-border'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {grouped.length > 0 ? (
        <div className="space-y-12">
          {grouped.map((group) => (
            <section key={group.category} className="space-y-5">
              <div className="flex items-baseline justify-between gap-4">
                <h2 className="text-xl font-semibold text-[#FFFFFF]">{group.category}</h2>
                <span className="text-xs font-mono tabular-nums text-[#A3A3A3]">
                  {group.items.length}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {group.items.map((skill) => (
                  <SkillCard key={skill.id} skill={skill} />
                ))}
              </div>
            </section>
          ))}
        </div>
      ) : (
        <div className="p-10 rounded-xl bg-[#101010] hairline-border text-center space-y-3">
          <p className="text-sm text-[#FFFFFF]">No skills matched your search.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="text-xs font-medium text-[#D7FF00] hover:text-[#E6FF66] underline underline-offset-4 cursor-pointer"
          >
            Reset filters
          </button>
        </div>
      )}
    </div>
  );
}
