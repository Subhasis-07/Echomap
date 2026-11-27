import { Compass, PlusCircle, MapPin, Sparkles, Layers, Users } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { SAMPLE_STORIES, DEMO_STATS } from '../data/sampleStories';

export default function Home({ onNavigate }) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-8 pb-4">
      {/* Hero Section */}
      <section className="grid items-center gap-8 rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] p-6 sm:p-10 shadow-sm lg:grid-cols-12">
        <div className="lg:col-span-7">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFEAF7] px-3 py-1 text-xs font-semibold text-[#24193B]">
            <Sparkles className="h-3.5 w-3.5 text-[#C99A2E]" />
            Community Memory & Place Archive
          </span>

          <h1 className="font-display mt-4 text-4xl sm:text-5xl font-bold tracking-tight text-[#24193B] leading-tight">
            Every place has a story.
          </h1>

          <p className="mt-4 text-base sm:text-lg text-[#4A4356] leading-relaxed max-w-2xl">
            EchoMap brings local history, neighbourhood traditions, personal memories, and photographs
            together on an interactive map so everyday places are never forgotten.
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => onNavigate('explore')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#24193B] px-5 py-3 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#362657] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
            >
              <Compass className="h-4 w-4 text-[#D4A843]" />
              <span>Explore the Map</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('add')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#C99A2E] bg-[#D4A843] px-5 py-3 text-sm font-semibold text-[#1F1B24] transition hover:brightness-95 focus:outline-none focus:ring-2 focus:ring-[#24193B]"
            >
              <PlusCircle className="h-4 w-4" />
              <span>Share a Memory</span>
            </button>
          </div>
        </div>

        {/* Archival Map Preview Illustration */}
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden rounded-2xl border border-[#DFD6EA] bg-[#EFEAF7] p-5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#24193B]">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-[#C99A2E]" />
                Interactive Map Preview
              </span>
              <span className="rounded bg-[#FFFDF9] px-2 py-0.5 text-[11px] text-[#4A4356] border border-[#DFD6EA]">
                Demo Preview
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              {SAMPLE_STORIES.map((story, idx) => (
                <button
                  key={story.id}
                  type="button"
                  onClick={() => onNavigate('explore')}
                  className="flex w-full items-center justify-between rounded-xl border border-[#DFD6EA] bg-[#FFFDF9] px-3.5 py-2.5 text-left transition hover:border-[#8E7AB5] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
                >
                  <div className="min-w-0 pr-2">
                    <p className="truncate text-sm font-semibold text-[#24193B]">{story.title}</p>
                    <p className="text-xs text-[#4A4356]">{story.historicalDate.label}</p>
                  </div>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#24193B] text-xs font-bold text-[#D4A843]">
                    {idx + 1}
                  </span>
                </button>
              ))}
            </div>

            <p className="mt-3 text-xs text-[#4A4356]">
              Live map pins and panning arrive in Phase 3.
            </p>
          </div>
        </div>
      </section>

      {/* Clearly Marked Demo Stats */}
      <section aria-label="Archive overview stats" className="mt-8 grid gap-4 sm:grid-cols-3">
        {DEMO_STATS.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-[#DFD6EA] bg-[#FFFDF9] p-5 text-center"
          >
            <p className="font-display text-2xl font-bold text-[#24193B]">{stat.value}</p>
            <p className="mt-1 text-sm font-medium text-[#4A4356]">{stat.label}</p>
            <span className="mt-2 inline-block rounded-full bg-[#EFEAF7] px-2.5 py-0.5 text-[11px] font-medium text-[#4A4356]">
              Demo value
            </span>
          </div>
        ))}
      </section>

      {/* Featured Demo Stories */}
      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#24193B]">
              Featured Memories
            </h2>
            <p className="mt-1 text-sm text-[#4A4356]">
              Illustrative sample entries created for demonstration purposes.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('stories')}
            className="text-sm font-semibold text-[#24193B] underline hover:text-[#362657]"
          >
            View Story Library
          </button>
        </div>

        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {SAMPLE_STORIES.map((story) => (
            <article
              key={story.id}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] shadow-xs transition hover:border-[#8E7AB5]"
            >
              <img
                src={story.imageUrl}
                alt={`${story.title} — ${story.locationName}`}
                className="h-44 w-full object-cover"
                loading="lazy"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[#EFEAF7] px-2.5 py-0.5 text-xs font-semibold capitalize text-[#24193B]">
                    {story.category}
                  </span>
                  <span className="rounded bg-[#FAF7F2] border border-[#DFD6EA] px-2 py-0.5 text-[11px] font-medium text-[#4A4356]">
                    Demo Story
                  </span>
                </div>

                <h3 className="font-display mt-3 text-lg font-bold text-[#24193B]">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm text-[#4A4356] leading-relaxed flex-1">
                  {story.excerpt}
                </p>

                <div className="mt-4 border-t border-[#EFEAF7] pt-3 text-xs text-[#4A4356]">
                  <p className="font-medium text-[#24193B]">{story.locationName}</p>
                  <p className="mt-0.5">{story.historicalDate.label}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Story Categories */}
      <section className="mt-12">
        <div className="flex items-center gap-2">
          <Layers className="h-5 w-5 text-[#C99A2E]" />
          <h2 className="font-display text-2xl font-bold text-[#24193B]">Explore by Category</h2>
        </div>
        <p className="mt-1 text-sm text-[#4A4356]">
          Stories span local landmarks, traditions, nature, and lived experiences.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onNavigate('explore')}
              className="rounded-xl border border-[#DFD6EA] bg-[#FFFDF9] p-4 text-left transition hover:border-[#8E7AB5] hover:bg-[#EFEAF7]/40 focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
            >
              <p className="font-semibold text-[#24193B]">{cat.label}</p>
              <p className="mt-1 text-xs text-[#4A4356] leading-relaxed">{cat.description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="mt-12 rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] p-6 sm:p-8">
        <div className="flex items-center gap-2">
          <Users className="h-5 w-5 text-[#C99A2E]" />
          <h2 className="font-display text-2xl font-bold text-[#24193B]">How EchoMap Works</h2>
        </div>
        <div className="mt-5 grid gap-6 md:grid-cols-3">
          <div className="rounded-xl bg-[#FAF7F2] p-4 border border-[#EFEAF7]">
            <span className="text-xs font-bold text-[#C99A2E]">STEP 01</span>
            <h3 className="mt-1 font-semibold text-[#24193B]">Discover Places</h3>
            <p className="mt-1 text-sm text-[#4A4356]">
              Browse markers across a neighbourhood map or filter by category and era.
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF7F2] p-4 border border-[#EFEAF7]">
            <span className="text-xs font-bold text-[#C99A2E]">STEP 02</span>
            <h3 className="mt-1 font-semibold text-[#24193B]">Read & Listen</h3>
            <p className="mt-1 text-sm text-[#4A4356]">
              Explore personal recollections, photos, and approximate time periods with context.
            </p>
          </div>
          <div className="rounded-xl bg-[#FAF7F2] p-4 border border-[#EFEAF7]">
            <span className="text-xs font-bold text-[#C99A2E]">STEP 03</span>
            <h3 className="mt-1 font-semibold text-[#24193B]">Share a Memory</h3>
            <p className="mt-1 text-sm text-[#4A4356]">
              Contribute your own story and pin a general or community location with consent.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}