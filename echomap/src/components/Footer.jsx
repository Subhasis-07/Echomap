import { MapPin, ShieldCheck, BookMarked } from 'lucide-react';

export default function Footer({ onNavigate }) {
  return (
    <footer className="mt-16 border-t border-[#DFD6EA] bg-[#FFFDF9] text-[#4A4356]">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2 text-[#24193B]">
              <MapPin className="h-5 w-5 text-[#C99A2E]" />
              <span className="font-display text-lg font-bold">EchoMap</span>
            </div>
            <p className="mt-2 text-sm leading-relaxed">
              A community digital memory archive preserving local stories, traditions, and places.
              Sample entries are clearly labeled as demo content.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#24193B]">
              Archive & Guidelines
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-[#24193B] hover:underline focus:outline-none focus:ring-2 focus:ring-[#C99A2E] rounded"
                >
                  About EchoMap & Accuracy Note
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1.5 hover:text-[#24193B] hover:underline focus:outline-none focus:ring-2 focus:ring-[#C99A2E] rounded"
                >
                  <ShieldCheck className="h-4 w-4 text-[#8E7AB5]" />
                  <span>Privacy, Consent & Sensitive Locations</span>
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-1.5 hover:text-[#24193B] hover:underline focus:outline-none focus:ring-2 focus:ring-[#C99A2E] rounded"
                >
                  <BookMarked className="h-4 w-4 text-[#8E7AB5]" />
                  <span>Community Guidelines</span>
                </button>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#DFD6EA] bg-[#EFEAF7]/60 p-4 text-xs leading-relaxed">
            <p className="font-semibold text-[#24193B]">Memory & Consent Note</p>
            <p className="mt-1">
              Stories shared in EchoMap reflect personal recollections and community memory. Please
              share with consent and avoid posting private home addresses or sensitive personal data.
            </p>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-[#DFD6EA] pt-5 text-xs text-[#675F75]">
          <span>EchoMap — Every place has a story. Let it live forever.</span>
          <span>Phase 2 UI Foundation • Demo Content Labeled</span>
        </div>
      </div>
    </footer>
  );
}