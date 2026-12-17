import React, { useState } from 'react';
import { ArrowUp, ArrowDown } from 'lucide-react';

export function SortableList<T extends { id: string | number; name: string }>({
  items,
  amount,
  renderItem,
  showSorting = true,
}: {
  items: T[];
  amount: (item: T) => number;
  renderItem: (item: T) => React.ReactNode;
  showSorting?: boolean;
}) {
  const [sortBy, setSortBy] = useState<'name' | 'amount'>('name');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  const toggleSort = (newSortBy: 'name' | 'amount') => {
    if (sortBy === newSortBy) {
      setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
    } else {
      setSortBy(newSortBy);
      setSortOrder('asc');
    }
  };

  const sortedItems = [...items].sort((a, b) => {
    const diff =
      sortBy === 'name'
        ? a.name.toLowerCase().localeCompare(b.name.toLowerCase())
        : amount(a) - amount(b);
    return sortOrder === 'asc' ? diff : -diff;
  });
  return (
    <div>
      {showSorting && items.length > 1 && (
        <div
          role="group"
          aria-label="Sort by"
          className="mb-1 flex justify-end gap-1 text-sm"
        >
          {(['name', 'amount'] as const).map((key) => {
            const isActive = sortBy === key;

            return (
              <button
                key={key}
                type="button"
                aria-pressed={isActive}
                onClick={() => toggleSort(key)}
                className={`inline-flex items-center gap-1 rounded-lg px-2 py-1 capitalize hover:bg-hover ${
                  isActive
                    ? 'bg-accent-tag font-semibold text-accent-ink-strong'
                    : 'text-muted'
                }`}
              >
                {key}
                {isActive &&
                  (sortOrder === 'asc' ? (
                    <ArrowUp className="h-3 w-3" aria-label="ascending" />
                  ) : (
                    <ArrowDown className="h-3 w-3" aria-label="descending" />
                  ))}
              </button>
            );
          })}
        </div>
      )}

      <div className="divide-y divide-line">
        {sortedItems.map((item) => (
          <div key={item.id}>{renderItem(item)}</div>
        ))}
      </div>
    </div>
  );
}
