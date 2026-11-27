import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import { RotateCcw, ChevronUp, ChevronDown, MapPin } from 'lucide-react';
import StoryMarker from './StoryMarker';
import StoryPreview from './StoryPreview';

const DEFAULT_CENTER = [22.5726, 88.3639];
const DEFAULT_ZOOM = 13;

function MapRecenter({ selectedStory, resetSignal }) {
  const map = useMap();

  useEffect(() => {
    if (selectedStory?.coordinates) {
      map.setView(
        [selectedStory.coordinates.latitude, selectedStory.coordinates.longitude],
        Math.max(map.getZoom(), 14),
        { animate: true }
      );
    }
  }, [selectedStory, map]);

  useEffect(() => {
    if (resetSignal > 0) {
      map.setView(DEFAULT_CENTER, DEFAULT_ZOOM, { animate: true });
    }
  }, [resetSignal, map]);

  return null;
}

export default function MapView({
  stories,
  selectedStory,
  onSelectStory,
  onReadStory,
}) {
  const [resetSignal, setResetSignal] = useState(0);
  const [mobileSheetExpanded, setMobileSheetExpanded] = useState(true);

  const handleResetView = () => {
    onSelectStory(null);
    setResetSignal((n) => n + 1);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-12">
      {/* Interactive Map Column */}
      <div className="relative overflow-hidden rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] shadow-sm lg:col-span-8">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#DFD6EA] bg-[#FAF7F2] px-4 py-2.5 text-xs text-[#4A4356]">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#24193B]">
            <MapPin className="h-3.5 w-3.5 text-[#C99A2E]" />
            <span>{stories.length} demo story markers • Pan & zoom freely</span>
          </span>

          <button
            type="button"
            onClick={handleResetView}
            className="inline-flex items-center gap-1 rounded-lg border border-[#DFD6EA] bg-[#FFFDF9] px-2.5 py-1 font-medium text-[#24193B] hover:bg-[#EFEAF7] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset View</span>
          </button>
        </div>

        <div className="h-[420px] sm:h-[500px] w-full">
          <MapContainer
            center={DEFAULT_CENTER}
            zoom={DEFAULT_ZOOM}
            scrollWheelZoom={true}
            className="h-full w-full z-0"
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <MapRecenter selectedStory={selectedStory} resetSignal={resetSignal} />
            {stories.map((story) => (
              <StoryMarker
                key={story.id}
                story={story}
                isSelected={selectedStory?.id === story.id}
                onSelect={(picked) => {
                  onSelectStory(picked);
                  setMobileSheetExpanded(true);
                }}
              />
            ))}
          </MapContainer>
        </div>

        {/* Mobile Expandable Bottom Story Sheet */}
        <div className="border-t border-[#DFD6EA] bg-[#FFFDF9] lg:hidden">
          <button
            type="button"
            onClick={() => setMobileSheetExpanded((prev) => !prev)}
            className="flex w-full items-center justify-between px-4 py-2.5 text-xs font-semibold text-[#24193B]"
          >
            <span>
              {selectedStory ? `Preview: ${selectedStory.title}` : 'Story Preview Sheet'}
            </span>
            {mobileSheetExpanded ? (
              <ChevronDown className="h-4 w-4" />
            ) : (
              <ChevronUp className="h-4 w-4" />
            )}
          </button>

          {mobileSheetExpanded && (
            <div className="px-4 pb-4">
              <StoryPreview
                story={selectedStory}
                onReadStory={onReadStory}
                onClose={selectedStory ? () => onSelectStory(null) : null}
              />
            </div>
          )}
        </div>
      </div>

      {/* Desktop Side Panel */}
      <div className="hidden space-y-4 lg:block lg:col-span-4">
        <StoryPreview
          story={selectedStory}
          onReadStory={onReadStory}
          onClose={selectedStory ? () => onSelectStory(null) : null}
        />

        <div className="rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] p-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-[#24193B]">
            Demo Markers on Map
          </h3>
          <ul className="mt-2.5 space-y-1.5">
            {stories.map((story) => {
              const active = selectedStory?.id === story.id;
              return (
                <li key={story.id}>
                  <button
                    type="button"
                    onClick={() => onSelectStory(story)}
                    className={`w-full rounded-xl px-3 py-2 text-left text-xs transition ${
                      active
                        ? 'bg-[#24193B] text-[#FAF7F2] font-semibold'
                        : 'bg-[#FAF7F2] text-[#1F1B24] hover:bg-[#EFEAF7]'
                    }`}
                  >
                    <p className="truncate">{story.title}</p>
                    <p className={active ? 'text-[#D4A843]' : 'text-[#4A4356]'}>
                      {story.historicalDate?.label || 'Date not provided'}
                    </p>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}