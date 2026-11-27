import { SAMPLE_STORIES } from '../data/sampleStories';

export default function StoryLibrary({ onOpenStory }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6">
        <span className="rounded-full bg-[#EFEAF7] px-3 py-1 text-xs font-semibold text-[#24193B]">
          Phase 4 • Demo Archive Cards
        </span>
        <h1 className="font-display mt-2 text-3xl font-bold text-[#24193B]">Story Library</h1>
        <p className="mt-1 text-sm text-[#4A4356]">
          Select any story card below to view its full text, photo gallery, map location, and related
          memories.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SAMPLE_STORIES.map((story) => (
          <article
            key={story.id}
            className="flex flex-col overflow-hidden rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] shadow-xs transition hover:border-[#8E7AB5]"
          >
            <img
              src={story.imageUrl}
              alt={`${story.title} — ${story.locationName}`}
              className="h-44 w-full object-cover"
            />
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#EFEAF7] px-2.5 py-0.5 text-xs font-semibold capitalize text-[#24193B]">
                  {story.category}
                </span>
                <span className="rounded border border-[#DFD6EA] bg-[#FAF7F2] px-2 py-0.5 text-[11px] font-medium text-[#4A4356]">
                  Demo Story
                </span>
              </div>

              <h2 className="font-display mt-3 text-lg font-bold text-[#24193B]">
                {story.title}
              </h2>
              <p className="mt-2 text-sm text-[#4A4356] leading-relaxed flex-1">
                {story.excerpt}
              </p>

              <div className="mt-4 flex items-center justify-between border-t border-[#EFEAF7] pt-3 text-xs text-[#4A4356]">
                <span>{story.historicalDate?.label || 'Date not provided'}</span>
                <button
                  type="button"
                  onClick={() => onOpenStory?.(story.id)}
                  className="rounded-lg bg-[#24193B] px-3.5 py-1.5 font-semibold text-[#FAF7F2] hover:bg-[#362657] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
                >
                  Read Story
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}