import { Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Custom pin icon so it renders reliably across bundlers without missing default image paths
function createPinIcon(isSelected) {
  const bg = isSelected ? '#C99A2E' : '#24193B';
  const border = isSelected ? '#24193B' : '#FAF7F2';
  const ring = isSelected ? '0 0 0 4px rgba(201, 154, 46, 0.35)' : '0 2px 6px rgba(0,0,0,0.3)';

  return L.divIcon({
    className: 'echomap-pin',
    html: `<div style="
      width: 24px;
      height: 24px;
      border-radius: 9999px;
      background: ${bg};
      border: 2.5px solid ${border};
      box-shadow: ${ring};
      transform: translate(-2px, -2px);
    "></div>`,
    iconSize: [24, 24],
    iconAnchor: [12, 12],
    popupAnchor: [0, -14],
  });
}

export default function StoryMarker({ story, isSelected, onSelect }) {
  const { latitude, longitude } = story.coordinates || {};
  if (typeof latitude !== 'number' || typeof longitude !== 'number') {
    return null;
  }

  return (
    <Marker
      position={[latitude, longitude]}
      icon={createPinIcon(isSelected)}
      eventHandlers={{
        click: () => onSelect(story),
      }}
    >
      <Popup>
        <div className="max-w-[200px] text-[#1F1B24]">
          <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6B4FA0]">
            {story.category} • Demo
          </p>
          <p className="mt-0.5 text-sm font-bold leading-snug">{story.title}</p>
          <p className="mt-1 text-xs text-[#4A4356]">{story.historicalDate?.label || 'Date not provided'}</p>
        </div>
      </Popup>
    </Marker>
  );
}