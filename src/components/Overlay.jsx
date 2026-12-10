const eur = new Intl.NumberFormat('en-IE', { style: 'currency', currency: 'EUR' });

// A pop-up that appears over the dashboard.
// step === 'alert'   -> "Wrong material detected" with the reason
// step === 'options' -> three replacement materials to choose from
export default function Overlay({ item, step, substitutes, onOpenOptions, onChoose, onClose }) {
  if (!item || !step) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        {step === 'alert' && (
          <>
            <p className="text-sm font-medium text-[#FA5456]">Wrong material detected</p>
            <h2 className="mt-1 text-2xl font-semibold">{item.name}</h2>
            <p className="mt-2 text-sm text-[#23282c]/70">
              Non-compliant means it breaks the rules for this building.
            </p>
            <p className="mt-4 rounded-lg border border-[#FA5456]/40 bg-[#FA5456]/5 p-4 text-sm leading-relaxed">
              {item.reason}
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                onClick={onClose}
                className="rounded-full border border-[#23282c]/30 px-5 py-2 text-sm"
              >
                Close
              </button>
              <button
                onClick={onOpenOptions}
                className="rounded-full bg-[#23282c] px-5 py-2 text-sm font-semibold text-white"
              >
                Choose a replacement
              </button>
            </div>
          </>
        )}

        {step === 'options' && (
          <>
            <p className="text-sm text-[#23282c]/70">Replacing: {item.name}</p>
            <h2 className="mt-1 text-2xl font-semibold">Choose a replacement</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              {substitutes.map((sub) => (
                <div
                  key={sub.id}
                  className={`flex flex-col rounded-xl border p-4 ${
                    sub.recommended ? 'border-[#23282c] border-2' : 'border-dashed border-[#23282c]/40'
                  }`}
                >
                  <p className="font-semibold leading-snug">{sub.name}</p>
                  <p className="mt-2 text-sm text-[#23282c]/70">{sub.note}</p>
                  <p className="mt-3 text-sm">
                    {eur.format(sub.unitPrice)} <span className="text-[#23282c]/60">per unit</span>
                  </p>
                  <button
                    onClick={() => onChoose(sub)}
                    className={`mt-auto pt-4`}
                  >
                    <span
                      className={`block w-full rounded-full px-4 py-2 text-sm font-semibold ${
                        sub.recommended
                          ? 'bg-[#23282c] text-white'
                          : 'border border-[#23282c]/40 text-[#23282c]'
                      }`}
                    >
                      Use this
                    </span>
                  </button>
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={onClose}
                className="rounded-full border border-[#23282c]/30 px-5 py-2 text-sm"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
