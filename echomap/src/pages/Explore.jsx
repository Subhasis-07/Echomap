import { useState } from 'react';
import { SAMPLE_STORIES } from '../data/sampleStories';
import MapView from '../components/MapView';

export default function Explore({ initialStoryId = null, onOpenStory }) {
  const initialStory =
    SAMPLE_STORIES.find((item) => item.id === initialStoryId) || SAMPLE_STORIES[0];
  const [selectedStory, setSelectedStory] = useState(initialStory);

  return (
    <section className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-6 flex flex-wrap items-end justify-between gap-2">
        <div>
          <span className="rounded-full bg-[#EFEAF7] px-3 py-1 text-xs font-semibold text-[#24193B]">
            Phase 3–4 • Interactive Map (Demo Data)
          </span>
          <h1 className="font-display mt-2 text-3xl font-bold text-[#24193B]">Explore Map</h1>
          <p className="mt-1 text-sm text-[#4A4356]">
            Pan, zoom, and select pins to preview local memories. Demo coordinates are illustrative.
          </p>
        </div>
      </div>

      <MapView
        stories={SAMPLE_STORIES}
        selectedStory={selectedStory}
        onSelectStory={setSelectedStory}
        onReadStory={(story) => onOpenStory?.(story.id)}
      />
    </section>
  );
}