import { useRef, useState } from 'react';
import { Image as ImageIcon, Loader2, RotateCcw, Upload, Link2 } from 'lucide-react';
import { toast } from 'sonner';
import { compressImageFile } from '../../lib/imageUtils';
import { resolveAssetSrc } from '../../data/defaultPortfolioContent';

interface ImageFieldProps {
  label: string;
  value: string;
  onChange: (nextValue: string) => void;
  defaultValue?: string;
  helperText?: string;
  previewAspect?: 'square' | 'landscape' | 'portrait';
}

export default function ImageField({
  label,
  value,
  onChange,
  defaultValue,
  helperText,
  previewAspect = 'landscape',
}: ImageFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);

  const previewSrc = resolveAssetSrc(value);

  const aspectClass =
    previewAspect === 'square'
      ? 'w-24 h-24'
      : previewAspect === 'portrait'
        ? 'w-24 h-32'
        : 'w-36 h-24';

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    try {
      const { dataUrl, sizeKb } = await compressImageFile(file, {
        maxDimension: 1200,
        quality: 0.8,
      });
      onChange(dataUrl);
      toast.success(`Image importée et optimisée (${sizeKb} Ko). Pensez à publier.`);
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Erreur lors de l'import de l'image."
      );
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-brand-stone">{label}</label>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-3.5 rounded-[10px] bg-brand-cream border border-brand-border">
        <div
          className={`${aspectClass} rounded-[8px] overflow-hidden border border-brand-border bg-brand-sand shrink-0 flex items-center justify-center`}
        >
          {previewSrc ? (
            <img
              src={previewSrc}
              alt={label}
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <ImageIcon className="w-6 h-6 text-brand-muted" />
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-2.5 w-full">
          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-brand-ink hover:bg-brand-terracotta text-brand-cream text-xs font-medium transition-colors disabled:opacity-60"
            >
              {isProcessing ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span>{isProcessing ? 'Optimisation...' : 'Choisir une photo'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowUrlInput((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-brand-paper border border-brand-border hover:border-brand-terracotta text-brand-stone hover:text-brand-terracotta text-xs font-medium transition-colors"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Coller un lien</span>
            </button>

            {defaultValue && value !== defaultValue && (
              <button
                type="button"
                onClick={() => onChange(defaultValue)}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-brand-sand text-brand-stone hover:text-brand-ink text-xs font-medium transition-colors"
                title="Revenir à l'image d'origine"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Par défaut</span>
              </button>
            )}
          </div>

          {showUrlInput && (
            <input
              type="url"
              value={value.startsWith('data:') || value.startsWith('default:') ? '' : value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="https://exemple.com/mon-image.jpg"
              className="ada-warm-input text-xs py-2"
            />
          )}

          {helperText && (
            <p className="text-[11px] text-brand-muted leading-snug">{helperText}</p>
          )}
        </div>
      </div>
    </div>
  );
}
