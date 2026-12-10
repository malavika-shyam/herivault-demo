import { useMemo, useState } from 'react';
import { project, materials as initialMaterials, substitutes, statusLabels } from './data.js';
import Overlay from './components/Overlay.jsx';

const eur = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });
const lineTotal = (m) => m.quantity * m.unitPrice;

const badgeStyles = {
  approved: 'border-[#5FA65A] text-[#5FA65A]',
  pending: 'border-[#FB8926] text-[#FB8926]',
  flagged: 'bg-[#FA5456] border-[#FA5456] text-white',
};

export default function App() {
  const [items, setItems] = useState(initialMaterials);
  const [activeId, setActiveId] = useState(null);
  const [step, setStep] = useState(null); // 'alert' | 'options' | null
  const [lastChange, setLastChange] = useState(null);

  const total = useMemo(() => items.reduce((sum, m) => sum + lineTotal(m), 0), [items]);
  const flaggedCount = items.filter((m) => m.status === 'flagged').length;
  const active = items.find((m) => m.id === activeId);

  function openAlert(id) {
    setActiveId(id);
    setStep('alert');
  }

  function closeOverlay() {
    setStep(null);
    setActiveId(null);
  }

  function approve(id) {
    setItems((prev) => prev.map((m) => (m.id === id ? { ...m, status: 'approved' } : m)));
  }

  function useSubstitute(sub) {
    const before = lineTotal(active);
    const updated = { ...active, name: sub.name, unitPrice: sub.unitPrice, status: 'approved' };
    setItems((prev) => prev.map((m) => (m.id === active.id ? updated : m)));
    setLastChange({ name: sub.name, change: lineTotal(updated) - before });
    closeOverlay();
  }

  return (
    <div className="mx-auto max-w-5xl p-6 sm:p-10">
      <header className="mb-6">
        <p className="text-sm text-[#23282c]/60">HeriVault · Project</p>
        <h1 className="text-3xl font-semibold">{project.name}</h1>
        <p className="text-sm text-[#23282c]/60">{project.location}</p>
      </header>

      <section className="mb-6 grid gap-4 sm:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-[#23282c]/60">Total material cost</p>
          <p className="mt-1 text-2xl font-semibold">{eur.format(total)}</p>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-[#23282c]/60">Flagged materials</p>
          <p className="mt-1 text-2xl font-semibold text-[#FA5456]">{flaggedCount}</p>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-sm">
          <p className="text-sm text-[#23282c]/60">Last change</p>
          {lastChange ? (
            <p className="mt-1 text-sm">
              Now using <strong>{lastChange.name}</strong>.{' '}
              <span className={lastChange.change > 0 ? 'text-[#FA5456]' : 'text-[#5FA65A]'}>
                Cost {lastChange.change > 0 ? '+' : '-'}
                {eur.format(Math.abs(lastChange.change))}
              </span>
            </p>
          ) : (
            <p className="mt-1 text-sm text-[#23282c]/60">No changes yet</p>
          )}
        </div>
      </section>

      <section className="overflow-hidden rounded-xl bg-white shadow-sm">
        <div className="grid grid-cols-7 gap-3 border-b border-[#23282c]/10 px-5 py-3 text-xs font-semibold uppercase tracking-wide text-[#23282c]/60">
          <span className="col-span-2">Element / material</span>
          <span>Quantity</span>
          <span>Total</span>
          <span>Status</span>
          <span>Artisan</span>
          <span>Action</span>
        </div>

        {items.map((m) => (
          <div
            key={m.id}
            className="grid grid-cols-7 items-center gap-3 border-b border-[#23282c]/10 px-5 py-4 text-sm last:border-b-0"
          >
            <div className="col-span-2">
              <p className="font-semibold">{m.element}</p>
              <p className="text-[#23282c]/70">{m.name}</p>
            </div>
            <span>
              {m.quantity} {m.unit}
            </span>
            <span>{eur.format(lineTotal(m))}</span>
            <span>
              <span
                className={`inline-block rounded-full border px-3 py-0.5 text-xs font-medium ${badgeStyles[m.status]}`}
              >
                {statusLabels[m.status]}
              </span>
            </span>
            <span className="text-[#23282c]/70">{m.artisan}</span>
            <span>
              {m.status === 'flagged' && (
                <button
                  onClick={() => openAlert(m.id)}
                  className="rounded-full bg-[#FA5456] px-4 py-1.5 text-xs font-semibold text-white"
                >
                  Resolve
                </button>
              )}
              {m.status === 'pending' && (
                <button
                  onClick={() => approve(m.id)}
                  className="rounded-full border border-[#FB8926] px-4 py-1.5 text-xs font-semibold text-[#FB8926]"
                >
                  Approve
                </button>
              )}
              {m.status === 'approved' && <span className="text-xs text-[#23282c]/50">Done</span>}
            </span>
          </div>
        ))}
      </section>

      <Overlay
        item={active}
        step={step}
        substitutes={substitutes}
        onOpenOptions={() => setStep('options')}
        onChoose={useSubstitute}
        onClose={closeOverlay}
      />
    </div>
  );
}
