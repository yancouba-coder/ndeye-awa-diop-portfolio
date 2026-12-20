export interface UploadedPdf {
  dataUrl: string;
  fileName: string;
  sizeKb: number;
}

/**
 * Reads a PDF file as a base64 data URL with a safe size ceiling so it fits
 * comfortably in its own dedicated Firestore document (< 1 MB limit).
 */
export async function readPdfFile(
  file: File,
  maxSizeKb = 700
): Promise<UploadedPdf> {
  const isPdf =
    file.type === 'application/pdf' ||
    file.name.toLowerCase().endsWith('.pdf');

  if (!isPdf) {
    throw new Error('Veuillez sélectionner un fichier au format PDF (.pdf).');
  }

  const sizeKb = Math.max(1, Math.round(file.size / 1024));
  if (sizeKb > maxSizeKb) {
    throw new Error(
      `Ce fichier pèse ${sizeKb} Ko (maximum ${maxSizeKb} Ko pour l’import direct). Compressez-le gratuitement sur iLovePDF ou utilisez l’option « Coller un lien » (Google Drive).`
    );
  }

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Impossible de lire ce fichier PDF.'));
      }
    };
    reader.onerror = () => reject(new Error('Erreur lors de la lecture du PDF.'));
    reader.readAsDataURL(file);
  });

  return {
    dataUrl,
    fileName: file.name,
    sizeKb,
  };
}

/**
 * Triggers a clean download or preview for an uploaded base64 PDF, a local
 * /public PDF, or an external Google Drive / hosted link.
 */
export function openOrDownloadPdf(
  src: string,
  fileName = 'Cv Awa Diop.pdf'
): void {
  if (!src) return;

  if (src.startsWith('data:')) {
    try {
      const [meta, base64] = src.split(',');
      const mimeMatch = meta.match(/data:([^;]+);/);
      const mime = mimeMatch?.[1] || 'application/pdf';
      const binary = atob(base64);
      const bytes = new Uint8Array(binary.length);
      for (let i = 0; i < binary.length; i++) {
        bytes[i] = binary.charCodeAt(i);
      }
      const blob = new Blob([bytes], { type: mime });
      const blobUrl = URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      // Keep blob URL alive long enough for iOS Safari's inline PDF viewer
      setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
      return;
    } catch (err) {
      console.error('[PDF] Erreur téléchargement :', err);
    }
  }

  if (src.startsWith('http://') || src.startsWith('https://')) {
    window.open(src, '_blank', 'noopener,noreferrer');
    return;
  }

  const separator = src.includes('?') ? '&' : '?';
  const freshSrc = `${src}${separator}v=20261220c`;
  const link = document.createElement('a');
  link.href = freshSrc;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
