import { useRef, useState } from 'react';
import {
  Download,
  FileText,
  Link2,
  Loader2,
  RotateCcw,
  Upload,
} from 'lucide-react';
import { toast } from 'sonner';
import { openOrDownloadPdf, readPdfFile } from '../../lib/pdfUtils';
import type { CvFileContent } from '../../data/defaultPortfolioContent';

interface PdfFieldProps {
  label: string;
  cvFile: CvFileContent | null;
  cvUrl: string;
  defaultUrl: string;
  defaultFileName: string;
  onChangeFile: (file: CvFileContent | null) => void;
  onChangeUrl: (url: string) => void;
}

export default function PdfField({
  label,
  cvFile,
  cvUrl,
  defaultUrl,
  defaultFileName,
  onChangeFile,
  onChangeUrl,
}: PdfFieldProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isReading, setIsReading] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);

  const activeSrc = cvFile?.dataUrl || cvUrl;
  const activeName =
    cvFile?.fileName ||
    (cvUrl === defaultUrl
      ? `${defaultFileName} (fichier d'origine)`
      : cvUrl || 'Aucun fichier');

  const isCustom = Boolean(cvFile?.dataUrl) || cvUrl !== defaultUrl;

  const handleSelectPdf = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsReading(true);
    try {
      const uploaded = await readPdfFile(file, 700);
      onChangeFile({
        dataUrl: uploaded.dataUrl,
        fileName: uploaded.fileName,
        sizeKb: uploaded.sizeKb,
      });
      toast.success(
        `CV importé (${uploaded.fileName} · ${uploaded.sizeKb} Ko). Cliquez sur « Publier les modifications » pour le mettre en ligne.`
      );
    } catch (err) {
      toast.error(
        err instanceof Error ? err.message : "Impossible d'importer ce PDF."
      );
    } finally {
      setIsReading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleReset = () => {
    onChangeFile(null);
    onChangeUrl(defaultUrl);
    setShowUrlInput(false);
  };

  return (
    <div className="space-y-2">
      <label className="block text-xs font-medium text-brand-stone">{label}</label>
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 rounded-[10px] bg-brand-cream border border-brand-border">
        <div className="w-14 h-16 rounded-[8px] bg-brand-terracotta-soft border border-brand-terracotta/25 flex flex-col items-center justify-center shrink-0 text-brand-terracotta-dark">
          <FileText className="w-6 h-6" />
          <span className="text-[9px] font-bold uppercase mt-0.5">PDF</span>
        </div>

        <div className="flex-1 min-w-0 space-y-2.5 w-full">
          <div className="min-w-0">
            <p className="text-sm font-medium text-brand-ink truncate">
              {activeName}
            </p>
            <p className="text-[11px] text-brand-muted">
              {cvFile
                ? `PDF importé directement (${cvFile.sizeKb} Ko)`
                : cvUrl.startsWith('http')
                  ? 'Lien externe (Google Drive / web)'
                  : 'CV inclus par défaut · Remplaçable à tout moment'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf,.pdf"
              onChange={handleSelectPdf}
              className="hidden"
            />

            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              disabled={isReading}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-brand-ink hover:bg-brand-terracotta text-brand-cream text-xs font-medium transition-colors disabled:opacity-60"
            >
              {isReading ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Upload className="w-3.5 h-3.5" />
              )}
              <span>{isReading ? 'Import...' : 'Importer un nouveau CV (PDF)'}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowUrlInput((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-brand-paper border border-brand-border hover:border-brand-terracotta text-brand-stone hover:text-brand-terracotta text-xs font-medium transition-colors"
            >
              <Link2 className="w-3.5 h-3.5" />
              <span>Coller un lien</span>
            </button>

            {activeSrc && (
              <button
                type="button"
                onClick={() =>
                  openOrDownloadPdf(activeSrc, cvFile?.fileName || defaultFileName)
                }
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-brand-paper border border-brand-border hover:border-brand-ink text-brand-ink text-xs font-medium transition-colors"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tester</span>
              </button>
            )}

            {isCustom && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full bg-brand-sand text-brand-stone hover:text-brand-ink text-xs font-medium transition-colors"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Par défaut</span>
              </button>
            )}
          </div>

          {showUrlInput && (
            <input
              type="url"
              value={cvUrl === defaultUrl ? '' : cvUrl}
              onChange={(e) => {
                onChangeFile(null);
                onChangeUrl(e.target.value || defaultUrl);
              }}
              placeholder="https://drive.google.com/file/d/... (lien public)"
              className="ada-warm-input text-xs py-2"
            />
          )}

          <p className="text-[11px] text-brand-muted">
            Import direct jusqu’à 700 Ko (parfait pour un CV PDF), ou lien Google Drive sans limite de taille.
          </p>
        </div>
      </div>
    </div>
  );
}
