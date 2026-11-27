import { useEffect, useState } from 'react';
import { ImagePlus, Trash2, AlertCircle } from 'lucide-react';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB
const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export default function MediaUploader({ images, onChange }) {
  const [uploadError, setUploadError] = useState('');

  // Clean up object URLs on unmount to avoid memory leaks
  useEffect(() => {
    return () => {
      images.forEach((img) => {
        if (img.previewUrl?.startsWith('blob:')) {
          URL.revokeObjectURL(img.previewUrl);
        }
      });
    };
  }, [images]);

  const handleFileChange = (event) => {
    setUploadError('');
    const files = Array.from(event.target.files || []);
    if (files.length === 0) return;

    const nextItems = [...images];

    for (const file of files) {
      if (!ALLOWED_TYPES.includes(file.type)) {
        setUploadError(`"${file.name}" is not a supported image (use JPG, PNG, WebP, or GIF).`);
        continue;
      }
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setUploadError(`"${file.name}" exceeds the 5 MB limit for this demo form.`);
        continue;
      }

      const previewUrl = URL.createObjectURL(file);
      nextItems.push({
        id: `${file.name}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        fileName: file.name,
        previewUrl,
        caption: '',
        alt: file.name.replace(/\.[^/.]+$/, ''),
      });
    }

    onChange(nextItems);
    event.target.value = '';
  };

  const handleMetaChange = (id, field, value) => {
    onChange(
      images.map((item) => (item.id === id ? { ...item, [field]: value } : item))
    );
  };

  const handleRemove = (id) => {
    const target = images.find((item) => item.id === id);
    if (target?.previewUrl?.startsWith('blob:')) {
      URL.revokeObjectURL(target.previewUrl);
    }
    onChange(images.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label
          htmlFor="memory-images"
          className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#DFD6EA] bg-[#EFEAF7] px-4 py-2.5 text-sm font-semibold text-[#24193B] transition hover:bg-[#E3DAF2] focus-within:ring-2 focus-within:ring-[#C99A2E]"
        >
          <ImagePlus className="h-4 w-4 text-[#C99A2E]" />
          <span>Choose Photo(s)</span>
          <input
            id="memory-images"
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            multiple
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
        <span className="text-xs text-[#4A4356]">Optional • JPG, PNG, WebP, GIF • Max 5 MB each</span>
      </div>

      <p className="text-xs text-[#4A4356]">
        Only upload photos you have permission to share. Avoid uploading images of people without their
        consent.
      </p>

      {uploadError && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-xl border border-red-300 bg-red-50 p-3 text-xs text-red-800"
        >
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
          <span>{uploadError}</span>
        </div>
      )}

      {images.length > 0 && (
        <div className="grid gap-4 sm:grid-cols-2">
          {images.map((img, index) => (
            <div
              key={img.id}
              className="overflow-hidden rounded-xl border border-[#DFD6EA] bg-[#FAF7F2] p-3"
            >
              <div className="relative">
                <img
                  src={img.previewUrl}
                  alt={img.alt || `Uploaded preview ${index + 1}`}
                  className="h-40 w-full rounded-lg object-cover"
                />
                <button
                  type="button"
                  onClick={() => handleRemove(img.id)}
                  aria-label={`Remove photo ${index + 1}`}
                  className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-lg bg-[#24193B]/85 px-2.5 py-1 text-xs font-medium text-[#FAF7F2] hover:bg-[#24193B]"
                >
                  <Trash2 className="h-3.5 w-3.5 text-[#D4A843]" />
                  <span>Remove</span>
                </button>
              </div>

              <div className="mt-3 space-y-2.5">
                <div>
                  <label
                    htmlFor={`caption-${img.id}`}
                    className="block text-xs font-semibold text-[#24193B]"
                  >
                    Caption (optional)
                  </label>
                  <input
                    id={`caption-${img.id}`}
                    type="text"
                    value={img.caption}
                    onChange={(e) => handleMetaChange(img.id, 'caption', e.target.value)}
                    placeholder="What does this photo show?"
                    className="mt-1 w-full rounded-lg border border-[#DFD6EA] bg-[#FFFDF9] px-3 py-1.5 text-xs text-[#1F1B24] focus:border-[#8E7AB5] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor={`alt-${img.id}`}
                    className="block text-xs font-semibold text-[#24193B]"
                  >
                    Alt text for screen readers
                  </label>
                  <input
                    id={`alt-${img.id}`}
                    type="text"
                    value={img.alt}
                    onChange={(e) => handleMetaChange(img.id, 'alt', e.target.value)}
                    placeholder="Brief description of the image"
                    className="mt-1 w-full rounded-lg border border-[#DFD6EA] bg-[#FFFDF9] px-3 py-1.5 text-xs text-[#1F1B24] focus:border-[#8E7AB5] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}