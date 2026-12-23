'use client';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import {
  Check,
  ClipboardList,
  Copy,
  CupSoda,
  Egg,
  Flame,
  Leaf,
  MessageCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { MENU_CATEGORIES, MENU_ITEMS } from '@/data/menu';
import { RESTAURANT_PROFILE } from '@/data/restaurant';
import { buildWhatsAppUrl } from '@/lib/inquiries';
import type { DietaryType, MenuCategoryId, MenuItem } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';

type DietaryFilter = 'all' | DietaryType;

const DIETARY_FILTERS: readonly { id: DietaryFilter; label: string }[] = [
  { id: 'all', label: 'All Items' },
  { id: 'veg', label: 'Vegetarian' },
  { id: 'non-veg', label: 'Non-Veg' },
  { id: 'egg', label: 'Egg' },
  { id: 'beverage-dessert', label: 'Desserts & Coolers' },
];

export function MenuExplorer() {
  const [dietary, setDietary] = useState<DietaryFilter>('all');
  const [categoryId, setCategoryId] = useState<'all' | MenuCategoryId>('all');
  const [query, setQuery] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [trayExpanded, setTrayExpanded] = useState(false);
  const [copiedTray, setCopiedTray] = useState(false);

  const filteredItems = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (dietary !== 'all' && item.dietary !== dietary) return false;
      if (categoryId !== 'all' && item.categoryId !== categoryId) return false;
      if (normalized) {
        const hay = `${item.name} ${item.description ?? ''} ${item.popularTag ?? ''}`.toLowerCase();
        if (!hay.includes(normalized)) return false;
      }
      return true;
    });
  }, [dietary, categoryId, query]);

  const groupedCategories = useMemo(() => {
    return MENU_CATEGORIES.map((category) => ({
      category,
      items: filteredItems.filter((item) => item.categoryId === category.id),
    })).filter((group) => group.items.length > 0);
  }, [filteredItems]);

  const selectedEntries = useMemo(() => {
    const list: { item: MenuItem; qty: number }[] = [];
    for (const item of MENU_ITEMS) {
      const qty = quantities[item.id] ?? 0;
      if (qty > 0) list.push({ item, qty });
    }
    return list;
  }, [quantities]);

  const totalCount = useMemo(
    () => selectedEntries.reduce((sum, entry) => sum + entry.qty, 0),
    [selectedEntries]
  );

  const pricedTotal = useMemo(
    () =>
      selectedEntries.reduce(
        (sum, entry) => sum + (entry.item.priceInr ?? 0) * entry.qty,
        0
      ),
    [selectedEntries]
  );

  const hasCounterPricedItems = useMemo(
    () => selectedEntries.some((entry) => entry.item.priceInr === null),
    [selectedEntries]
  );

  const updateQty = (id: string, delta: number) => {
    setCopiedTray(false);
    setQuantities((prev) => {
      const nextQty = Math.max(0, (prev[id] ?? 0) + delta);
      if (nextQty === 0) {
        const rest = { ...prev };
        delete rest[id];
        return rest;
      }
      return { ...prev, [id]: nextQty };
    });
  };

  const clearTray = () => {
    setQuantities({});
    setTrayExpanded(false);
    setCopiedTray(false);
  };

  const traySummaryText = useMemo(() => {
    if (selectedEntries.length === 0) return '';
    const lines = [
      `Vanakkam ${RESTAURANT_PROFILE.name}!`,
      'Here is our selected dish inquiry list:',
      ...selectedEntries.map(({ item, qty }) =>
        item.priceInr !== null
          ? `- ${item.name} x ${qty} (${item.priceLabel})`
          : `- ${item.name} x ${qty} (Counter Pricing)`
      ),
    ];
    if (pricedTotal > 0) {
      lines.push(
        `Estimated dish subtotal: ₹${pricedTotal.toLocaleString('en-IN')}${
          hasCounterPricedItems ? ' (+ counter-priced items)' : ''
        }`
      );
    }
    lines.push('Could you confirm availability for dine-in / takeaway?');
    return lines.join('\n');
  }, [selectedEntries, pricedTotal, hasCounterPricedItems]);

  const handleCopyTray = async () => {
    if (!traySummaryText) return;
    try {
      await navigator.clipboard.writeText(traySummaryText);
      setCopiedTray(true);
    } catch {
      setCopiedTray(false);
    }
  };

  const resetFilters = () => {
    setDietary('all');
    setCategoryId('all');
    setQuery('');
  };

  return (
    <div className="space-y-10 pb-24">
      {/* Kitchen Standard & Filter Controls */}
      <div className="rounded-sm border border-peach-border bg-peach-soft p-5 sm:p-6">
        <div className="flex flex-col justify-between gap-4 border-b border-peach-border pb-5 lg:flex-row lg:items-center">
          <div>
            <p className="font-tamil text-sm font-medium text-red-brand">
              சமையலறை தரம் · Kitchen Standard
            </p>
            <p className="mt-1 text-sm font-medium text-ink">
              {RESTAURANT_PROFILE.kitchenPledge}
            </p>
          </div>
          <div className="text-xs text-ink-muted lg:text-right">
            <p>
              Average dine-in budget:{' '}
              <span className="tabular-nums font-medium text-ink">
                {RESTAURANT_PROFILE.costForTwo}
              </span>
            </p>
            <p>Printed dine-in prices shown; add dishes below to build a WhatsApp list.</p>
          </div>
        </div>

        {/* Search & Dietary Filters */}
        <div className="mt-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative w-full lg:max-w-sm">
            <label htmlFor="menu-search" className="sr-only">
              Search dishes
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-muted"
              aria-hidden="true"
            />
            <input
              id="menu-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search biryani, nallampatti, parotta, paneer..."
              className="min-h-[44px] w-full rounded-sm border border-peach-border bg-white-canvas py-2 pr-11 pl-10 text-sm text-ink placeholder:text-ink-muted/75 focus:border-red-brand focus:outline-none focus:ring-1 focus:ring-red-brand"
            />
            {query ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute top-1/2 right-1.5 inline-flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-sm text-ink-muted hover:text-red-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : null}
          </div>

          <div
            role="group"
            aria-label="Filter by dietary category"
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
                  className={`min-h-[44px] cursor-pointer rounded-sm border px-3.5 py-2 text-xs font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand ${
                    active
                      ? 'border-red-brand bg-red-brand text-ivory'
                      : 'border-peach-border bg-white-canvas text-ink hover:bg-peach-warm'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Tabs */}
        <div
          role="group"
          aria-label="Filter by menu section"
          className="mt-4 flex flex-wrap gap-2 border-t border-peach-border pt-4"
        >
          <button
            type="button"
            aria-pressed={categoryId === 'all'}
            onClick={() => setCategoryId('all')}
            className={`min-h-[40px] cursor-pointer rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand ${
              categoryId === 'all'
                ? 'border-red-deep bg-red-deep text-peach-glow'
                : 'border-peach-border bg-white-canvas text-ink hover:bg-peach-warm'
            }`}
          >
            All Sections (<span className="tabular-nums">{MENU_ITEMS.length}</span>)
          </button>
          {MENU_CATEGORIES.map((cat) => {
            const active = categoryId === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                aria-pressed={active}
                onClick={() => setCategoryId(cat.id)}
                className={`min-h-[40px] cursor-pointer rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand ${
                  active
                    ? 'border-red-deep bg-red-deep text-peach-glow'
                    : 'border-peach-border bg-white-canvas text-ink hover:bg-peach-warm'
                }`}
              >
                {cat.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-ink-muted">
        <p>
          Showing{' '}
          <strong className="tabular-nums text-red-brand">
            {filteredItems.length}
          </strong>{' '}
          {filteredItems.length === 1 ? 'dish' : 'dishes'} across{' '}
          <strong className="tabular-nums text-red-brand">
            {groupedCategories.length}
          </strong>{' '}
          {groupedCategories.length === 1 ? 'section' : 'sections'}
        </p>
        {dietary !== 'all' || categoryId !== 'all' || query ? (
          <button
            type="button"
            onClick={resetFilters}
            className="min-h-[36px] cursor-pointer text-xs font-semibold text-red-brand underline underline-offset-4 hover:text-red-hover"
          >
            Reset all filters
          </button>
        ) : null}
      </div>

      {/* Dish Listing or Empty State */}
      {groupedCategories.length === 0 ? (
        <div className="rounded-sm border border-peach-border bg-peach-soft px-6 py-14 text-center">
          <p className="font-display text-2xl text-red-brand">
            No menu items matched &ldquo;{query}&rdquo; with the selected filters.
          </p>
          <p className="mt-2 text-sm text-ink-muted">
            Clear your search term or switch back to All Items to browse the full
            menu.
          </p>
          <div className="mt-6">
            <Button type="button" variant="primary" onClick={resetFilters}>
              Show Full Menu
            </Button>
          </div>
        </div>
      ) : (
        <div className="space-y-12">
          {groupedCategories.map(({ category, items }) => (
            <section key={category.id} aria-labelledby={`cat-${category.id}`}>
              <div className="border-b border-peach-border pb-3">
                <h2
                  id={`cat-${category.id}`}
                  className="font-display text-3xl font-medium text-red-brand"
                >
                  {category.name}
                </h2>
                <p className="mt-1 text-sm text-ink-muted">{category.summary}</p>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
                {items.map((item) => {
                  const qty = quantities[item.id] ?? 0;
                  return (
                    <article
                      key={item.id}
                      className={`flex flex-col justify-between gap-4 rounded-sm border p-4 transition-colors sm:flex-row sm:items-start ${
                        qty > 0
                          ? 'border-red-brand/65 bg-peach-soft/75'
                          : 'border-peach-border bg-white-canvas hover:border-red-brand/45'
                      }`}
                    >
                      <div className="flex-1 space-y-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <Badge
                            variant={
                              item.dietary === 'veg'
                                ? 'veg'
                                : item.dietary === 'non-veg'
                                  ? 'non-veg'
                                  : item.dietary === 'egg'
                                    ? 'egg'
                                    : 'neutral'
                            }
                          >
                            {item.dietary === 'veg' ? (
                              <Leaf className="h-3 w-3" aria-hidden="true" />
                            ) : item.dietary === 'non-veg' ? (
                              <Flame className="h-3 w-3" aria-hidden="true" />
                            ) : item.dietary === 'egg' ? (
                              <Egg className="h-3 w-3" aria-hidden="true" />
                            ) : (
                              <CupSoda className="h-3 w-3" aria-hidden="true" />
                            )}
                            {item.dietary === 'beverage-dessert'
                              ? 'Dessert / Cooler'
                              : item.dietary}
                          </Badge>
                          {item.popularTag ? (
                            <span className="font-sans text-xs font-medium text-red-brand">
                              {item.popularTag}
                            </span>
                          ) : null}
                        </div>

                        <div className="flex items-baseline justify-between gap-3">
                          <h3 className="font-display text-2xl font-medium text-ink">
                            {item.name}
                          </h3>
                          <span className="shrink-0 font-sans text-sm font-semibold tabular-nums text-red-brand">
                            {item.priceLabel ?? 'Counter Pricing'}
                          </span>
                        </div>

                        {item.description ? (
                          <p className="text-sm leading-relaxed text-ink-muted">
                            {item.description}
                          </p>
                        ) : null}

                        <div className="pt-1">
                          {qty === 0 ? (
                            <button
                              type="button"
                              onClick={() => updateQty(item.id, 1)}
                              className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-sm border border-peach-border bg-peach-soft px-3 py-1.5 font-sans text-xs font-medium text-ink transition-colors hover:border-red-brand hover:bg-peach-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-brand"
                            >
                              <Plus className="h-3.5 w-3.5 text-red-brand" aria-hidden="true" />
                              Add to Inquiry List
                            </button>
                          ) : (
                            <div className="inline-flex items-center overflow-hidden rounded-sm border border-red-brand bg-red-brand text-ivory">
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center transition-colors hover:bg-red-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
                              >
                                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <span
                                aria-live="polite"
                                className="min-w-[2.25rem] px-2 text-center font-sans text-xs font-semibold tabular-nums"
                              >
                                {qty}
                              </span>
                              <button
                                type="button"
                                onClick={() => updateQty(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center transition-colors hover:bg-red-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
                              >
                                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>

                      {item.imageSrc ? (
                        <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-sm border border-peach-border bg-red-deep sm:h-24 sm:w-28">
                          <Image
                            src={item.imageSrc}
                            alt={item.imageAlt ?? item.name}
                            fill
                            sizes="(max-width: 640px) 100vw, 112px"
                            className="object-cover"
                          />
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Interactive Floating Dish Inquiry Tray */}
      {totalCount > 0 ? (
        <aside
          aria-label="Selected dishes inquiry tray"
          className="fixed bottom-4 left-1/2 z-30 w-[calc(100%-1.5rem)] max-w-3xl -translate-x-1/2 rounded-sm border border-peach-glow/45 bg-red-deep text-ivory shadow-[0_18px_45px_rgba(42,20,14,0.38)]"
        >
          {trayExpanded ? (
            <div className="max-h-[55svh] space-y-4 overflow-y-auto overscroll-contain border-b border-peach-glow/20 p-4 sm:p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ClipboardList
                    className="h-4 w-4 text-peach-glow"
                    aria-hidden="true"
                  />
                  <h3 className="font-display text-xl font-medium text-peach-glow">
                    Your Selected Dish Inquiry List
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={clearTray}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 rounded-sm px-2.5 text-xs font-medium text-peach-muted hover:bg-red-brand hover:text-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear All
                </button>
              </div>

              <ul className="divide-y divide-peach-glow/15 text-sm">
                {selectedEntries.map(({ item, qty }) => (
                  <li
                    key={item.id}
                    className="flex items-center justify-between gap-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-medium text-ivory">{item.name}</p>
                      <p className="text-xs tabular-nums text-peach-muted">
                        {item.priceLabel ?? 'Counter Pricing'} each
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        aria-label={`Remove one ${item.name}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-peach-glow/30 text-peach-glow hover:bg-red-brand"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="w-6 text-center text-xs font-semibold tabular-nums">
                        {qty}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        aria-label={`Add one ${item.name}`}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-sm border border-peach-glow/30 text-peach-glow hover:bg-red-brand"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          <div className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-red-brand text-peach-glow">
                <ShoppingBag className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-sans text-sm font-semibold tabular-nums text-ivory">
                  {totalCount} {totalCount === 1 ? 'dish' : 'dishes'} selected
                  {pricedTotal > 0 ? ` · Est. ₹${pricedTotal.toLocaleString('en-IN')}` : ''}
                </p>
                <p className="text-xs text-peach-muted">
                  {hasCounterPricedItems
                    ? 'Includes seasonal counter-priced items'
                    : 'Printed dine-in estimate'}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setTrayExpanded((v) => !v)}
                className="min-h-[40px] cursor-pointer rounded-sm border border-peach-glow/40 px-3 py-1.5 text-xs font-medium text-peach-glow transition-colors hover:bg-red-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
              >
                {trayExpanded ? 'Hide List' : 'View List'}
              </button>
              <button
                type="button"
                onClick={handleCopyTray}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-sm border border-peach-glow/40 px-3 py-1.5 text-xs font-medium text-peach-glow transition-colors hover:bg-red-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
              >
                {copiedTray ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
              <a
                href={buildWhatsAppUrl(traySummaryText)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-peach-accent px-4 py-1.5 text-xs font-semibold text-ink transition-colors hover:bg-peach-warm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-peach-glow"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                Send via WhatsApp
              </a>
            </div>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
