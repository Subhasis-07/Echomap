import { useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import {
  MapPin,
  Calendar,
  Eye,
  Edit3,
  CheckCircle2,
  AlertCircle,
  Sparkles,
} from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import MediaUploader from '../components/MediaUploader';

const DEFAULT_CENTER = [22.5726, 88.3639];

const pickerPinIcon = L.divIcon({
  className: 'echomap-picker-pin',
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

function LocationClickHandler({ onPickCoords }) {
  useMapEvents({
    click(e) {
      onPickCoords(Number(e.latlng.lat.toFixed(5)), Number(e.latlng.lng.toFixed(5)));
    },
  });
  return null;
}

export default function AddMemory() {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState(CATEGORIES[0]?.id || 'history');
  const [locationName, setLocationName] = useState('');
  const [latitude, setLatitude] = useState('22.5726');
  const [longitude, setLongitude] = useState('88.3639');
  const [eraLabel, setEraLabel] = useState('');
  const [isApproximate, setIsApproximate] = useState(true);
  const [authorDisplayName, setAuthorDisplayName] = useState('Community contributor');
  const [consentChecked, setConsentChecked] = useState(false);
  const [images, setImages] = useState([]);

  const [showPreview, setShowPreview] = useState(false);
  const [errors, setErrors] = useState([]);
  const [submittedRecord, setSubmittedRecord] = useState(null);

  const parsedLat = Number(latitude);
  const parsedLng = Number(longitude);
  const hasValidCoords =
    latitude.trim() !== '' &&
    longitude.trim() !== '' &&
    Number.isFinite(parsedLat) &&
    Number.isFinite(parsedLng) &&
    parsedLat >= -90 &&
    parsedLat <= 90 &&
    parsedLng >= -180 &&
    parsedLng <= 180;

  const validateForm = () => {
    const nextErrors = [];
    if (!title.trim()) {
      nextErrors.push('Please enter a story title.');
    }
    if (!content.trim()) {
      nextErrors.push('Please write your story or memory.');
    }
    if (!category) {
      nextErrors.push('Please select a story category.');
    }
    if (!locationName.trim()) {
      nextErrors.push('Please enter a general location or place name.');
    }
    if (!hasValidCoords) {
      nextErrors.push(
        'Please click the map or enter valid coordinates (latitude -90 to 90, longitude -180 to 180).'
      );
    }
    if (!consentChecked) {
      nextErrors.push('Please confirm your sharing consent and community guidelines check.');
    }
    setErrors(nextErrors);
    return nextErrors.length === 0;
  };

  const handleTogglePreview = () => {
    if (!showPreview && !validateForm()) {
      return;
    }
    setShowPreview((prev) => !prev);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setSubmittedRecord(null);

    if (!validateForm()) {
      return;
    }

    const formattedDateLabel = eraLabel.trim()
      ? isApproximate
        ? `${eraLabel.trim()} (approximate)`
        : eraLabel.trim()
      : 'Date not provided';

    const record = {
      title: title.trim(),
      content: content.trim(),
      category,
      locationName: locationName.trim(),
      coordinates: {
        latitude: parsedLat,
        longitude: parsedLng,
      },
      historicalDate: {
        year: null,
        approximate: eraLabel.trim() ? isApproximate : false,
        label: formattedDateLabel,
      },
      imageUrls: images.map((img) => img.previewUrl),
      images,
      authorDisplayName: authorDisplayName.trim() || 'Community contributor',
      visibility: 'public',
      moderationStatus: 'pending',
      submittedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setSubmittedRecord(record);
    setShowPreview(false);
  };

  const handleStartAnother = () => {
    setTitle('');
    setContent('');
    setCategory(CATEGORIES[0]?.id || 'history');
    setLocationName('');
    setLatitude('22.5726');
    setLongitude('88.3639');
    setEraLabel('');
    setIsApproximate(true);
    setAuthorDisplayName('Community contributor');
    setConsentChecked(false);
    setImages([]);
    setErrors([]);
    setShowPreview(false);
    setSubmittedRecord(null);
  };

  const previewDateText = eraLabel.trim()
    ? isApproximate
      ? `${eraLabel.trim()} (approximate)`
      : eraLabel.trim()
    : 'Date not provided';

  return (
    <section className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6">
        <span className="rounded-full bg-[#EFEAF7] px-3 py-1 text-xs font-semibold text-[#24193B]">
          Phase 5 • Add a Memory Form (Local Draft Preview)
        </span>
        <h1 className="font-display mt-2 text-3xl font-bold text-[#24193B]">Add a Memory</h1>
        <p className="mt-1 text-sm text-[#4A4356]">
          Share a local memory, tradition, or landmark story. Avoid sharing exact private home
          addresses or personal contact details.
        </p>
      </div>

      {/* Confirmation Banner After Submitting */}
      {submittedRecord && (
        <div
          role="status"
          className="mb-8 rounded-2xl border border-[#C99A2E] bg-[#FFFDF9] p-6 shadow-sm"
        >
          <div className="flex items-start gap-3">
            <CheckCircle2 className="h-6 w-6 shrink-0 text-[#24193B] mt-0.5" />
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold text-[#24193B]">
                  Memory Ready in Local Demo ({submittedRecord.submittedAt})
                </h2>
                <span className="rounded-full bg-[#EFEAF7] px-3 py-0.5 text-xs font-semibold text-[#24193B]">
                  Status: {submittedRecord.moderationStatus}
                </span>
              </div>
              <p className="mt-1 text-sm text-[#4A4356]">
                Your form passed validation and created a local preview below. Persistent saving to
                storage/database will be connected in Phase 6.
              </p>

              <div className="mt-4 rounded-xl border border-[#DFD6EA] bg-[#FAF7F2] p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-[#6B4FA0]">
                  {submittedRecord.category} • {submittedRecord.historicalDate.label}
                </p>
                <h3 className="font-display mt-1 text-lg font-bold text-[#24193B]">
                  {submittedRecord.title}
                </h3>
                <p className="mt-1 text-xs text-[#4A4356]">
                  {submittedRecord.locationName} ({submittedRecord.coordinates.latitude},{' '}
                  {submittedRecord.coordinates.longitude}) — By {submittedRecord.authorDisplayName}
                </p>
                <p className="mt-2.5 text-sm text-[#1F1B24] whitespace-pre-line">
                  {submittedRecord.content}
                </p>
                {submittedRecord.images.length > 0 && (
                  <p className="mt-2 text-xs font-medium text-[#24193B]">
                    Attached photos: {submittedRecord.images.length}
                  </p>
                )}
              </div>

              <button
                type="button"
                onClick={handleStartAnother}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#24193B] px-4 py-2 text-xs font-semibold text-[#FAF7F2] hover:bg-[#362657]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#D4A843]" />
                <span>Write Another Memory</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Validation Errors */}
      {errors.length > 0 && (
        <div
          role="alert"
          className="mb-6 rounded-2xl border border-red-300 bg-red-50 p-4 text-sm text-red-900"
        >
          <div className="flex items-center gap-2 font-semibold">
            <AlertCircle className="h-4 w-4 shrink-0" />
            <span>Please fix the following before previewing or submitting:</span>
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-6 text-xs">
            {errors.map((err) => (
              <li key={err}>{err}</li>
            ))}
          </ul>
        </div>
      )}

      {/* Preview Mode View */}
      {showPreview ? (
        <div className="rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] p-6 sm:p-8 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EFEAF7] pb-4">
            <div>
              <span className="rounded-full bg-[#EFEAF7] px-3 py-1 text-xs font-semibold text-[#24193B]">
                Preview Before Submission
              </span>
              <h2 className="font-display mt-2 text-2xl font-bold text-[#24193B]">
                {title || 'Untitled Memory'}
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowPreview(false)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#DFD6EA] bg-[#FAF7F2] px-4 py-2 text-sm font-semibold text-[#24193B] hover:bg-[#EFEAF7]"
            >
              <Edit3 className="h-4 w-4" />
              <span>Back to Editing</span>
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-4 text-xs text-[#4A4356]">
            <span className="rounded-full bg-[#EFEAF7] px-2.5 py-1 font-semibold capitalize text-[#24193B]">
              {category}
            </span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#C99A2E]" />
              {locationName || 'Location not named'}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5 text-[#8E7AB5]" />
              {previewDateText}
            </span>
          </div>

          {images.length > 0 && (
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {images.map((img) => (
                <figure key={img.id} className="overflow-hidden rounded-xl border border-[#DFD6EA]">
                  <img
                    src={img.previewUrl}
                    alt={img.alt || title}
                    className="h-52 w-full object-cover"
                  />
                  {img.caption && (
                    <figcaption className="bg-[#FAF7F2] px-3 py-2 text-xs text-[#4A4356]">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          <p className="mt-5 whitespace-pre-line text-base leading-relaxed text-[#1F1B24]">
            {content}
          </p>

          <p className="mt-5 text-xs text-[#675F75]">
            Contributor: <strong className="text-[#24193B]">{authorDisplayName}</strong> •
            Coordinates: {hasValidCoords ? `${parsedLat}, ${parsedLng}` : 'Not set'}
          </p>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-[#EFEAF7] pt-5">
            <button
              type="button"
              onClick={handleSubmit}
              className="rounded-xl bg-[#24193B] px-5 py-2.5 text-sm font-semibold text-[#FAF7F2] hover:bg-[#362657]"
            >
              Submit Memory
            </button>
            <button
              type="button"
              onClick={() => setShowPreview(false)}
              className="rounded-xl border border-[#DFD6EA] bg-[#FFFDF9] px-5 py-2.5 text-sm font-semibold text-[#24193B] hover:bg-[#EFEAF7]"
            >
              Continue Editing
            </button>
          </div>
        </div>
      ) : (
        /* Main Form */
        <form onSubmit={handleSubmit} noValidate className="space-y-8">
          {/* Section 1: Story & Era */}
          <div className="rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] p-6 shadow-xs space-y-5">
            <h2 className="font-display text-xl font-bold text-[#24193B]">1. Your Story</h2>

            <div>
              <label htmlFor="story-title" className="block text-sm font-semibold text-[#24193B]">
                Story Title <span className="text-[#C99A2E]">*</span>
              </label>
              <input
                id="story-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Sunday Morning Chai by the Old Clock"
                className="mt-1.5 w-full rounded-xl border border-[#DFD6EA] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1F1B24] focus:border-[#8E7AB5] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="story-category"
                  className="block text-sm font-semibold text-[#24193B]"
                >
                  Category <span className="text-[#C99A2E]">*</span>
                </label>
                <select
                  id="story-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-[#DFD6EA] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1F1B24] focus:border-[#8E7AB5] focus:bg-[#FFFDF9] focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="story-era" className="block text-sm font-semibold text-[#24193B]">
                  Approximate Year or Era (optional)
                </label>
                <input
                  id="story-era"
                  type="text"
                  value={eraLabel}
                  onChange={(e) => setEraLabel(e.target.value)}
                  placeholder="e.g., 1980s, Around 1965, or leave blank"
                  className="mt-1.5 w-full rounded-xl border border-[#DFD6EA] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1F1B24] focus:border-[#8E7AB5] focus:bg-[#FFFDF9] focus:outline-none"
                />
                <label className="mt-2 inline-flex items-center gap-2 text-xs text-[#4A4356]">
                  <input
                    type="checkbox"
                    checked={isApproximate}
                    onChange={(e) => setIsApproximate(e.target.checked)}
                    className="rounded border-[#DFD6EA] text-[#24193B] focus:ring-[#C99A2E]"
                  />
                  <span>Mark date/era as approximate recollection</span>
                </label>
              </div>
            </div>

            <div>
              <label htmlFor="story-content" className="block text-sm font-semibold text-[#24193B]">
                Story Text <span className="text-[#C99A2E]">*</span>
              </label>
              <textarea
                id="story-content"
                rows={6}
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write what happened, how the place felt, or why it matters to your community..."
                className="mt-1.5 w-full rounded-xl border border-[#DFD6EA] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1F1B24] focus:border-[#8E7AB5] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>
          </div>

          {/* Section 2: Location Picker */}
          <div className="rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] p-6 shadow-xs space-y-5">
            <div>
              <h2 className="font-display text-xl font-bold text-[#24193B]">2. Place & Location</h2>
              <p className="mt-1 text-xs text-[#4A4356]">
                Click anywhere on the map below to set coordinates, or type a place name and
                coordinates manually.
              </p>
            </div>

            <div>
              <label
                htmlFor="location-name"
                className="block text-sm font-semibold text-[#24193B]"
              >
                Place / Landmark Name <span className="text-[#C99A2E]">*</span>
              </label>
              <input
                id="location-name"
                type="text"
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                placeholder="e.g., North Park Fountain or Harbour Footpath"
                className="mt-1.5 w-full rounded-xl border border-[#DFD6EA] bg-[#FAF7F2] px-3.5 py-2.5 text-sm text-[#1F1B24] focus:border-[#8E7AB5] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="location-lat"
                  className="block text-xs font-semibold text-[#24193B]"
                >
                  Latitude (-90 to 90) <span className="text-[#C99A2E]">*</span>
                </label>
                <input
                  id="location-lat"
                  type="text"
                  value={latitude}
                  onChange={(e) => setLatitude(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#DFD6EA] bg-[#FAF7F2] px-3 py-2 text-sm text-[#1F1B24] focus:border-[#8E7AB5] focus:bg-[#FFFDF9] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="location-lng"
                  className="block text-xs font-semibold text-[#24193B]"
                >
                  Longitude (-180 to 180) <span className="text-[#C99A2E]">*</span>
                </label>
                <input
                  id="location-lng"
                  type="text"
                  value={longitude}
                  onChange={(e) => setLongitude(e.target.value)}
                  className="mt-1 w-full rounded-xl border border-[#DFD6EA] bg-[#FAF7F2] px-3 py-2 text-sm text-[#1F1B24] focus:border-[#8E7AB5] focus:bg-[#FFFDF9] focus:outline-none"
                />
              </div>
            </div>

            <div className="h-64 w-full overflow-hidden rounded-xl border border-[#DFD6EA]">
              <MapContainer
                center={hasValidCoords ? [parsedLat, parsedLng] : DEFAULT_CENTER}
                zoom={13}
                scrollWheelZoom={false}
                className="h-full w-full z-0"
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <LocationClickHandler
                  onPickCoords={(lat, lng) => {
                    setLatitude(String(lat));
                    setLongitude(String(lng));
                  }}
                />
                {hasValidCoords && (
                  <Marker position={[parsedLat, parsedLng]} icon={pickerPinIcon} />
                )}
              </MapContainer>
            </div>
          </div>

          {/* Section 3: Photos & Contributor Attribution */}
          <div className="rounded-2xl border border-[#DFD6EA] bg-[#FFFDF9] p-6 shadow-xs space-y-5">
            <h2 className="font-display text-xl font-bold text-[#24193B]">
              3. Photos & Attribution
            </h2>

            <MediaUploader images={images} onChange={setImages} />

            <div className="border-t border-[#EFEAF7] pt-4">
              <label
                htmlFor="contributor-name"
                className="block text-sm font-semibold text-[#24193B]"
              >
                Contributor Display Name (optional)
              </label>
              <input
                id="contributor-name"
                type="text"
                value={authorDisplayName}
                onChange={(e) => setAuthorDisplayName(e.target.value)}
                placeholder="Community contributor"
                className="mt-1.5 w-full max-w-md rounded-xl border border-[#DFD6EA] bg-[#FAF7F2] px-3.5 py-2 text-sm text-[#1F1B24] focus:border-[#8E7AB5] focus:bg-[#FFFDF9] focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-2.5 rounded-xl bg-[#FAF7F2] p-3.5 border border-[#DFD6EA] text-xs text-[#4A4356]">
              <input
                type="checkbox"
                checked={consentChecked}
                onChange={(e) => setConsentChecked(e.target.checked)}
                className="mt-0.5 rounded border-[#DFD6EA] text-[#24193B] focus:ring-[#C99A2E]"
              />
              <span>
                I confirm this story and any attached images are shared with appropriate
                permission/consent, avoid private or sensitive personal details, and reflect
                personal memory or community context.
              </span>
            </label>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-end gap-3">
            <button
              type="button"
              onClick={handleTogglePreview}
              className="inline-flex items-center gap-2 rounded-xl border border-[#24193B] bg-[#FFFDF9] px-5 py-3 text-sm font-semibold text-[#24193B] transition hover:bg-[#EFEAF7]"
            >
              <Eye className="h-4 w-4" />
              <span>Preview Memory</span>
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[#24193B] px-6 py-3 text-sm font-semibold text-[#FAF7F2] transition hover:bg-[#362657] focus:outline-none focus:ring-2 focus:ring-[#C99A2E]"
            >
              Submit Memory
            </button>
          </div>
        </form>
      )}
    </section>
  );
}