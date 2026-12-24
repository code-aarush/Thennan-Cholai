'use client';

import { useMemo, useState } from 'react';
import { Check, MessageCircle, Plus, Search, Trash2, X } from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '@/data/menu';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { buildWhatsAppUrl } from '@/lib/inquiries';
import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';
import type { DietaryType, MenuItem } from '@/types';

type DietaryFilter = 'all' | DietaryType;

const DIETARY_FILTERS: readonly { id: DietaryFilter; label: string }[] = [
  { id: 'all', label: 'All Dishes' },
  { id: 'veg', label: 'Veg' },
  { id: 'non-veg', label: 'Non-Veg' },
  { id: 'egg', label: 'Egg' },
  { id: 'beverage-dessert', label: 'Desserts & Drinks' },
];

function dietaryLabel(d: DietaryType): string {
  switch (d) {
    case 'veg':
      return 'Veg';
    case 'non-veg':
      return 'Non-Veg';
    case 'egg':
      return 'Egg';
    default:
      return 'Cooler / Sweet';
  }
}

function dietaryBadgeVariant(d: DietaryType): 'veg' | 'non-veg' | 'egg' | 'gold' {
  if (d === 'veg') return 'veg';
  if (d === 'non-veg') return 'non-veg';
  if (d === 'egg') return 'egg';
  return 'gold';
}

export function MenuExplorer() {
  const [query, setQuery] = useState('');
  const [dietary, setDietary] = useState<DietaryFilter>('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [trayOpen, setTrayOpen] = useState(false);

  const normalizedQuery = query.trim().toLowerCase();

  const groupedCategories = useMemo(() => {
    return MENU_CATEGORIES.map((category) => {
      const items = MENU_ITEMS.filter((item) => {
        if (item.categoryId !== category.id) return false;
        if (dietary !== 'all' && item.dietary !== dietary) return false;
        if (!normalizedQuery) return true;
        return (
          item.name.toLowerCase().includes(normalizedQuery) ||
          (item.description?.toLowerCase().includes(normalizedQuery) ?? false)
        );
      });
      return { category, items };
    }).filter((group) => group.items.length > 0);
  }, [dietary, normalizedQuery]);

  const totalMatches = groupedCategories.reduce(
    (sum, g) => sum + g.items.length,
    0
  );

  const selectedItems = useMemo(
    () =>
      selectedIds
        .map((id) => MENU_ITEMS.find((item) => item.id === id))
        .filter((item): item is MenuItem => Boolean(item)),
    [selectedIds]
  );

  const toggleItem = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const clearFilters = () => {
    setQuery('');
    setDietary('all');
  };

  const whatsappMessage = useMemo(() => {
    const lines = [
      `Vanakkam ${RESTAURANT_PROFILE.name}!`,
      'Dish inquiry list from the menu preview:',
      ...selectedItems.map(
        (item) => `- ${item.name} (${item.priceLabel ?? 'Ask at table'})`
      ),
    ];
    return lines.join('\n');
  }, [selectedItems]);

  return (
    <div className="relative flex flex-col">
      {/* Search, Dietary Filters & Category Jump Links */}
      <div className="border-y border-sand-border bg-sand/50 py-6">
        <Container>
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            {/* Underlined minimal search input */}
            <div className="relative w-full max-w-md">
              <label htmlFor="menu-search" className="sr-only">
                Search menu dishes
              </label>
              <Search
                className="pointer-events-none absolute left-0 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                strokeWidth={1.6}
                aria-hidden="true"
              />
              <input
                id="menu-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search parotta, Nallampatti, biryani, mojito..."
                className="min-h-[44px] w-full border-b border-charcoal/35 bg-transparent pl-7 pr-8 font-sans text-sm text-charcoal placeholder:text-muted/80 focus:border-burgundy focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-0 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center text-muted hover:text-burgundy"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>

            {/* Dietary filter tabs */}
            <div
              role="group"
              aria-label="Filter dishes by dietary type"
              className="flex flex-wrap gap-2"
            >
              {DIETARY_FILTERS.map((filter) => {
                const active = dietary === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setDietary(filter.id)}
                    className={`min-h-[44px] rounded-full border px-4 font-sans text-xs font-medium tracking-[0.04em] transition-colors ${
                      active
                        ? 'border-burgundy bg-burgundy text-ivory'
                        : 'border-charcoal/25 bg-transparent text-charcoal hover:border-burgundy hover:text-burgundy'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Horizontal category anchors */}
          {groupedCategories.length > 1 ? (
            <nav
              aria-label="Menu categories"
              className="no-scrollbar mt-5 flex gap-5 overflow-x-auto border-t border-sand-border pt-4"
            >
              {groupedCategories.map(({ category }) => (
                <a
                  key={category.id}
                  href={`#cat-${category.id}`}
                  className="inline-flex min-h-[44px] shrink-0 items-center font-sans text-xs font-medium tracking-[0.06em] text-muted transition-colors hover:text-burgundy"
                >
                  {category.name}
                </a>
              ))}
            </nav>
          ) : null}

          <p
            aria-live="polite"
            className="tabular-nums-data mt-3 font-sans text-xs text-muted"
          >
            Showing {totalMatches} {totalMatches === 1 ? 'dish' : 'dishes'} across{' '}
            {groupedCategories.length}{' '}
            {groupedCategories.length === 1 ? 'category' : 'categories'}
          </p>
        </Container>
      </div>

      {/* Empty state (R-27) */}
      {groupedCategories.length === 0 ? (
        <section className="bg-cream py-24 text-center">
          <Container size="narrow">
            <h2 className="font-display text-3xl font-medium text-charcoal">
              No dishes matched &ldquo;{query}&rdquo;
            </h2>
            <p className="mt-3 font-sans text-sm text-muted">
              Try another keyword such as &ldquo;chicken&rdquo;, &ldquo;parotta&rdquo;,
              or reset the dietary filter to browse the full dine-in card.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 inline-flex min-h-[44px] items-center rounded-full bg-burgundy px-6 font-sans text-sm font-medium text-ivory transition-colors hover:bg-burgundy-hover"
            >
              Clear Filters
            </button>
          </Container>
        </section>
      ) : (
        groupedCategories.map(({ category, items }, groupIndex) => {
          const isDark = groupIndex % 2 === 1;
          const sectionBg = isDark
            ? 'bg-obsidian text-ivory'
            : 'bg-cream text-charcoal';
          const borderClass = isDark
            ? 'border-hairline-dark'
            : 'border-sand-border';
          const subtitleColor = isDark ? 'text-ivory-muted' : 'text-muted';
          const priceColor = isDark ? 'text-peach-glow' : 'text-burgundy';
          const accentTitle = isDark ? 'text-gold' : 'text-burgundy';

          return (
            <section
              key={category.id}
              id={`cat-${category.id}`}
              aria-labelledby={`heading-${category.id}`}
              className={`${sectionBg} py-20 lg:py-24`}
            >
              <Container>
                <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
                  <div className="max-w-xl space-y-2">
                    <p
                      className={`tabular-nums-data font-sans text-xs font-medium tracking-[0.2em] ${accentTitle}`}
                    >
                      {String(groupIndex + 1).padStart(2, '0')} · {items.length}{' '}
                      {items.length === 1 ? 'Item' : 'Items'}
                    </p>
                    <h2
                      id={`heading-${category.id}`}
                      className="font-display text-[clamp(2.1rem,3.6vw,3.1rem)] font-medium leading-[1.08]"
                    >
                      {category.name}
                    </h2>
                    <p className={`font-sans text-[15px] ${subtitleColor}`}>
                      {category.summary}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-x-10 gap-y-0 md:grid-cols-2 lg:grid-cols-3">
                  {items.map((item) => {
                    const isPicked = selectedIds.includes(item.id);
                    return (
                      <article
                        key={item.id}
                        className={`flex flex-col justify-between gap-4 border-t py-6 ${borderClass}`}
                      >
                        <div className="space-y-2.5">
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="font-display text-2xl font-medium leading-snug">
                              {item.name}
                            </h3>
                            <span
                              className={`tabular-nums-data shrink-0 pt-1 font-sans text-sm font-medium ${priceColor}`}
                            >
                              {item.priceLabel ?? 'Ask at table'}
                            </span>
                          </div>

                          {item.description ? (
                            <p
                              className={`font-sans text-sm leading-relaxed ${subtitleColor}`}
                            >
                              {item.description}
                            </p>
                          ) : null}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <Badge
                              variant={dietaryBadgeVariant(item.dietary)}
                              className={
                                isDark
                                  ? 'border-ivory/25 bg-ivory/10 text-ivory'
                                  : ''
                              }
                            >
                              {dietaryLabel(item.dietary)}
                            </Badge>
                            {item.popularTag ? (
                              <span
                                className={`font-sans text-[11px] font-medium ${
                                  isDark ? 'text-peach-glow' : 'text-burgundy'
                                }`}
                              >
                                {item.popularTag}
                              </span>
                            ) : null}
                          </div>

                          <button
                            type="button"
                            onClick={() => toggleItem(item.id)}
                            aria-pressed={isPicked}
                            className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-full border px-3.5 font-sans text-xs font-medium transition-colors ${
                              isPicked
                                ? 'border-gold bg-gold text-obsidian'
                                : isDark
                                  ? 'border-ivory/30 text-ivory hover:border-gold hover:text-gold'
                                  : 'border-charcoal/25 text-charcoal hover:border-burgundy hover:text-burgundy'
                            }`}
                          >
                            {isPicked ? (
                              <>
                                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Saved</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Shortlist</span>
                              </>
                            )}
                          </button>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </Container>
            </section>
          );
        })
      )}

      {/* Floating non-transactional Dish Inquiry Tray */}
      {selectedItems.length > 0 ? (
        <div className="fixed bottom-5 right-5 z-30 w-[calc(100vw-2.5rem)] max-w-sm border border-gold/40 bg-obsidian text-ivory shadow-2xl sm:bottom-6 sm:right-6">
          <div className="flex items-center justify-between gap-3 px-5 py-3.5">
            <button
              type="button"
              onClick={() => setTrayOpen((prev) => !prev)}
              aria-expanded={trayOpen}
              className="inline-flex min-h-[44px] flex-1 items-center gap-2 text-left font-sans text-sm font-medium text-ivory"
            >
              <span className="tabular-nums-data inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-gold px-1.5 text-xs font-semibold text-obsidian">
                {selectedItems.length}
              </span>
              <span>Dish Inquiry Shortlist</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setSelectedIds([]);
                setTrayOpen(false);
              }}
              aria-label="Clear dish shortlist"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ivory-muted hover:text-gold"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {trayOpen ? (
            <div className="max-h-60 space-y-2 overflow-y-auto border-t border-hairline-dark px-5 py-3">
              {selectedItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between gap-2 text-xs"
                >
                  <span className="truncate text-ivory">{item.name}</span>
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center text-ivory-muted hover:text-gold"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          ) : null}

          <div className="border-t border-hairline-dark px-5 py-3">
            <a
              href={buildWhatsAppUrl(whatsappMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-gold px-4 font-sans text-xs font-semibold tracking-[0.04em] text-obsidian transition-colors hover:bg-gold-hover"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>Share Shortlist on WhatsApp</span>
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}
