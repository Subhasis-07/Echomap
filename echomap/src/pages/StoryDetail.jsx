import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { ArrowLeft, MapPin, Calendar, User, Compass, Images } from 'lucide-react';
import { SAMPLE_STORIES } from '../data/sampleStories';

const detailPinIcon = L.divIcon({
  className: 'echomap-detail-pin',
  html: `<div style="
    width: 24px;
    height: 24px;
    border-radius: 9999px;
    background: #C99A2E;
    border: 2.5px solid #24193B;
    box-shadow: 0 0 0 4px rgba(201, 154, 46, 0.35);
  "></div>`,
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

export default function StoryDetail({ storyId, onBack, onSelectStory, onExploreMap }) {
  const story = SAMPLE_STORIES.find((item) => item.id === storyId);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  useEffect(() => {
    setActivePhotoIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [storyId]);

  if (!story) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-12">
        <div className="rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] p-8 text-center">
          <h1 className="font-display text-2xl font-bold text-[#24193B]">Story not found</h1>
          <p className="mt-2 text-sm text-[#4A4356]">
            We could not find that memory in the current sample archive.
          </p>
          <button
            type="button"
            onClick={onBack}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#24193B] px-4 py-2.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#362657]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go Back</span>
          </button>
        </div>
      </section>
    );
  }

  const galleryItems =
    Array.isArray(story.gallery) && story.gallery.length > 0
      ? story.gallery
      : story.imageUrl
      ? [
          {
            url: story.imageUrl,
            caption: `${story.title} — ${story.locationName}`,
            alt: `${story.title} at ${story.locationName}`,
          },
        ]
      : [];

  const currentPhoto = galleryItems[activePhotoIndex] || null;

  const relatedStories = SAMPLE_STORIES.filter(
    (item) => item.id !== story.id && item.category === story.category
  ).concat(
    SAMPLE_STORIES.filter(
      (item) => item.id !== story.id && item.category !== story.category
    )
  ).slice(0, 3);

  const hasCoords =
    typeof story.coordinates?.latitude === 'number' &&
    typeof story.coordinates?.longitude === 'number';

  return (
    <article className="mx-auto max-w-5xl px-4 py-8">
      {/* Top Back Bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 rounded-xl border border-[#DFD6EA] bg-[#FFFDF9] px-4 py-2 text-sm font-semibold text-[#24193B] transition hover:bg-[#EFEAF7] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={() => onExploreMap?.(story)}
          className="inline-flex items-center gap-2 rounded-xl bg-[#24193B] px-4 py-2 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#362657] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
        >
          <Compass className="h-4 w-4 text-[#D4A843]" />
          <span>View on Explore Map</span>
        </button>
      </div>

      {/* Main Story Card */}
      <div className="overflow-hidden rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] shadow-sm">
        {currentPhoto && (
          <div className="border-b border-[#EFEAF7] bg-[#FAF7F2]">
            <img
              src={currentPhoto.url}
              alt={currentPhoto.alt || story.title}
              className="h-64 sm:h-96 w-full object-cover"
            />
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 text-xs text-[#4A4356]">
              <span>{currentPhoto.caption}</span>
              {galleryItems.length > 1 && (
                <span className="inline-flex items-center gap-1 font-medium text-[#24193B]">
                  <Images className="h-3.5 w-3.5 text-[#C99A2E]" />
                  Photo {activePhotoIndex + 1} of {galleryItems.length}
                </span>
              )}
            </div>

            {/* Gallery Thumbnails */}
            {galleryItems.length > 1 && (
              <div className="flex gap-2.5 overflow-x-auto px-5 pb-4">
                {galleryItems.map((photo, index) => (
                  <button
                    key={`${photo.url}-${index}`}
                    type="button"
                    onClick={() => setActivePhotoIndex(index)}
                    className={`h-16 w-24 shrink-0 overflow-hidden rounded-lg border-2 transition ${
                      index === activePhotoIndex
                        ? 'border-[#C99A2E]'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={photo.url}
                      alt={photo.alt || `Thumbnail ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[#EFEAF7] px-3 py-1 text-xs font-semibold capitalize text-[#24193B]">
              {story.category}
            </span>
            <span className="rounded-full border border-[#DFD6EA] bg-[#FAF7F2] px-3 py-1 text-xs font-medium text-[#4A4356]">
              {story.isDemo ? 'Illustrative Demo Story' : 'Community Story'}
            </span>
          </div>

          <h1 className="font-display mt-3 text-3xl sm:text-4xl font-bold text-[#24193B]">
            {story.title}
          </h1>

          {/* Metadata Row */}
          <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 border-y border-[#EFEAF7] py-3 text-sm text-[#4A4356]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#C99A2E]" />
              <span>{story.locationName}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#8E7AB5]" />
              <span>{story.historicalDate?.label || 'Date not provided'}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-[#24193B]" />
              <span>{story.authorDisplayName || 'Community contributor'}</span>
            </span>
          </div>

          {/* Full Story Text */}
          <div className="mt-6 space-y-4 text-base leading-relaxed text-[#1F1B24]">
            <p>{story.content}</p>
          </div>

          <p className="mt-6 rounded-xl bg-[#FAF7F2] border border-[#EFEAF7] p-3.5 text-xs text-[#4A4356]">
            <strong>Archival Note:</strong> Community entries represent personal recollections and
            illustrative sample content. Dates marked approximate are recollections rather than
            verified historical records.
          </p>
        </div>
      </div>

      {/* Location Map Preview */}
      {hasCoords && (
        <section aria-label="Story location preview" className="mt-8">
          <h2 className="font-display text-xl font-bold text-[#24193B]">Place on the Map</h2>
          <p className="mt-1 text-xs text-[#4A4356]">
            {story.locationName} ({story.coordinates.latitude.toFixed(4)},{' '}
            {story.coordinates.longitude.toFixed(4)})
          </p>
          <div className="mt-3 h-64 w-full overflow-hidden rounded-2xl border border-[#DFD6EA] shadow-xs">
            <MapContainer
              key={story.id}
              center={[story.coordinates.latitude, story.coordinates.longitude]}
              zoom={14}
              scrollWheelZoom={false}
              className="h-full w-full z-0"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <Marker
                position={[story.coordinates.latitude, story.coordinates.longitude]}
                icon={detailPinIcon}
              >
                <Popup>{story.title}</Popup>
              </Marker>
            </MapContainer>
          </div>
        </section>
      )}

      {/* Related Stories */}
      <section aria-label="Related stories" className="mt-10">
        <h2 className="font-display text-2xl font-bold text-[#24193B]">More Memories to Explore</h2>
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          {relatedStories.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectStory(item.id)}
              className="flex flex-col overflow-hidden rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] text-left transition hover:border-[#8E7AB5] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
            >
              <img
                src={item.imageUrl}
                alt={item.title}
                className="h-36 w-full object-cover"
              />
              <div className="flex flex-1 flex-col p-4">
                <span className="w-fit rounded-full bg-[#EFEAF7] px-2.5 py-0.5 text-[11px] font-semibold capitalize text-[#24193B]">
                  {item.category}
                </span>
                <h3 className="font-display mt-2 text-base font-bold text-[#24193B]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-[#4A4356] line-clamp-2">{item.excerpt}</p>
                <p className="mt-auto pt-3 text-[11px] text-[#675F75]">
                  {item.historicalDate?.label || 'Date not provided'}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>
    </article>
  );
}