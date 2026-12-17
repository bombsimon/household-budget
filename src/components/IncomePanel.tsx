import { useState } from 'react';
import { ChevronRight, ChevronDown, Edit2, Plus } from 'lucide-react';
import type { OtherIncome } from '../types';
import { netOtherIncome, blankIncome, readOtherIncome } from '../utils/income';
import { formatMoney } from '../utils/expenseCalculations';
import { DeleteButton } from './DeleteButton';
import { SortableList } from './SortableList';

export function IncomeInputs({ source }: { source: OtherIncome }) {
  return (
    <>
      {' '}
      <label>
        <span className="field-label">Source</span>
        <input
          className="field"
          name="otherName"
          required
          pattern=".*\S.*"
          defaultValue={source.name}
          placeholder="Stocks or barnbidrag"
        />
      </label>
      <label>
        <span className="field-label">Before tax (kr)</span>
        <input
          className="field"
          name="otherAmount"
          type="number"
          min="0"
          step="0.01"
          required
          defaultValue={source.name ? source.amount : ''}
        />
      </label>
      <label>
        <span className="field-label">Tax (%)</span>
        <input
          className="field"
          name="otherRate"
          type="number"
          min="0"
          max="100"
          step="any"
          required
          defaultValue={source.taxRate}
        />
      </label>
    </>
  );
}
interface IncomePanelProps {
  title: string;
  household?: boolean;
  sources: OtherIncome[];
  onSave: (sources: OtherIncome[]) => Promise<void>;
}

export function IncomePanel({
  title,
  household,
  sources,
  onSave,
}: IncomePanelProps) {
  const [expanded, setExpanded] = useState(true);
  const [editing, setEditing] = useState<number | 'new' | null>(null);
  const [saving, setSaving] = useState(false);
  const busy = saving || editing !== null;
  const Chevron = expanded ? ChevronDown : ChevronRight;
  async function save(next: OtherIncome[]) {
    setSaving(true);
    try {
      await onSave(next);
      setEditing(null);
    } catch {
      /* HouseholdApp reports the save failure. */
    } finally {
      setSaving(false);
    }
  }
  function editor(source: OtherIncome) {
    return (
      <form
        className="form-panel my-2"
        onSubmit={(event) => {
          event.preventDefault();
          const [item] = readOtherIncome(event.currentTarget);
          void save(
            editing === 'new'
              ? [...sources, item]
              : sources.map((s, i) => (i === editing ? item : s))
          );
        }}
      >
        <fieldset disabled={saving}>
          <div className="grid gap-3 sm:grid-cols-3">
            <IncomeInputs source={source} />
          </div>
          <div className="mt-4 flex gap-2">
            <button className="btn-primary">Save</button>
            <button
              type="button"
              className="btn-secondary"
              onClick={() => setEditing(null)}
            >
              Cancel
            </button>
          </div>
        </fieldset>
      </form>
    );
  }
  return (
    <section className="panel overflow-hidden">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
        className="flex w-full flex-col gap-2 bg-subtle px-5 py-3 text-left sm:flex-row sm:items-center sm:justify-between"
      >
        <span className="flex items-center gap-2">
          <Chevron className="h-4 w-4 text-muted" />
          <span className="section-title">{title}</span>
          <span className="text-sm text-muted">({sources.length})</span>
        </span>
        <span className="ml-6 text-sm font-medium text-ink-soft sm:ml-0">
          {formatMoney(netOtherIncome(sources))} kr/month after tax
        </span>
      </button>
      <div hidden={!expanded} className="border-t border-line px-5 py-3">
        <SortableList
          items={sources.map((source, id) => ({ ...source, id }))}
          amount={(item) => netOtherIncome([item])}
          renderItem={(item) => {
            if (editing === item.id) return editor(item);
            const details = `${formatMoney(item.amount)} kr before tax, ${item.taxRate}% tax`;
            return (
              <div className="flex flex-wrap items-center gap-x-2 py-2 sm:flex-nowrap sm:gap-x-4">
                <div className="min-w-0 flex-1">
                  <p className="break-words font-medium">{item.name}</p>
                  <p className="hidden text-sm text-muted sm:block">
                    {details}
                  </p>
                </div>
                <p className="money text-right font-semibold">
                  {formatMoney(netOtherIncome([item]))} kr/month
                </p>
                <div className="flex flex-shrink-0">
                  <button
                    type="button"
                    className="icon-btn"
                    disabled={busy}
                    onClick={() => setEditing(item.id)}
                    aria-label={`Edit ${item.name}`}
                    title={`Edit ${item.name}`}
                  >
                    <Edit2 className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <DeleteButton
                    name={item.name}
                    disabled={busy}
                    onDelete={() =>
                      void save(sources.filter((_, i) => i !== item.id))
                    }
                  />
                </div>
                <p className="w-full text-sm text-muted sm:hidden">{details}</p>
              </div>
            );
          }}
        />
        {editing === 'new' ? (
          editor(blankIncome)
        ) : (
          <button
            type="button"
            className="btn-secondary my-2"
            disabled={busy}
            onClick={() => setEditing('new')}
          >
            <Plus className="h-4 w-4" />
            Add income
          </button>
        )}
        {household && (
          <p className="text-sm text-muted">
            Household income counts toward the budget without changing personal
            balances or expense splits.
          </p>
        )}
      </div>
    </section>
  );
}
