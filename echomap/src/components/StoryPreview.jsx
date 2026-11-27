import { MapPin, Calendar, BookOpen, X } from 'lucide-react';

export default function StoryPreview({ story, onReadStory, onClose }) {
  if (!story) {
    return (
      <div className="rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] p-5 text-sm text-[#4A4356]">
        <p className="font-semibold text-[#24193B]">Select a marker on the map</p>
        <p className="mt-1">
          Click any pin on the map or pick a demo story below to preview its place, era, and excerpt.
        </p>
      </div>
    );
  }

  return (
    <aside
      aria-label="Selected story preview"
      className="overflow-hidden rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] shadow-sm"
    >
      <div className="relative">
        <img
          src={story.imageUrl}
          alt={`${story.title} — ${story.locationName}`}
          className="h-44 w-full object-cover"
        />
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close story preview"
            className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-[#24193B]/85 text-[#FAF7F2] hover:bg-[#24193B] focus:outline-none focus:ring-2 focus:ring-[#D4A843]"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[#EFEAF7] px-2.5 py-0.5 text-xs font-semibold capitalize text-[#24193B]">
            {story.category}
          </span>
          <span className="rounded border border-[#DFD6EA] bg-[#FAF7F2] px-2 py-0.5 text-[11px] font-medium text-[#4A4356]">
            {story.isDemo ? 'Demo Story' : 'Community Story'}
          </span>
        </div>

        <h2 className="font-display mt-3 text-xl font-bold text-[#24193B]">{story.title}</h2>

        <div className="mt-2 space-y-1 text-xs text-[#4A4356]">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#C99A2E]" />
            <span>{story.locationName}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#8E7AB5]" />
            <span>{story.historicalDate?.label || 'Date not provided'}</span>
          </p>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-[#4A4356]">{story.excerpt}</p>

        <p className="mt-3 text-xs text-[#675F75]">
          By <span className="font-medium text-[#24193B]">{story.authorDisplayName}</span>
        </p>

        <button
          type="button"
          onClick={() => onReadStory?.(story)}
          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#24193B] px-4 py-2.5 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#362657] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
        >
          <BookOpen className="h-4 w-4 text-[#D4A843]" />
          <span>Read Story</span>
        </button>
      </div>
    </aside>
  );
}