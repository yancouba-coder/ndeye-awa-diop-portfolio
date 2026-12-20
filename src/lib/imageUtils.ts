/**
 * Compresses an uploaded image file client-side via HTML5 Canvas so it stays
 * lightweight (typically 40–120 KB) and works cleanly with Firestore's 1 MB
 * per-document limit without requiring paid storage.
 */
export async function compressImageFile(
  file: File,
  options: { maxDimension?: number; quality?: number } = {}
): Promise<{ dataUrl: string; sizeKb: number }> {
  const maxDimension = options.maxDimension ?? 1200;
  const quality = options.quality ?? 0.8;

  if (!file.type.startsWith('image/')) {
    throw new Error('Veuillez sélectionner une image valide (JPG, PNG ou WebP).');
  }

  const objectUrl = URL.createObjectURL(file);

  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error("Impossible de lire cette image."));
      image.src = objectUrl;
    });

    let { width, height } = img;
    if (width > maxDimension || height > maxDimension) {
      if (width >= height) {
        height = Math.round((height * maxDimension) / width);
        width = maxDimension;
      } else {
        width = Math.round((width * maxDimension) / height);
        height = maxDimension;
      }
    }

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Erreur interne lors du traitement de l’image.');
    }

    // White background so transparent PNGs convert cleanly to JPEG
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
    ctx.drawImage(img, 0, 0, width, height);

    let currentQuality = quality;
    let dataUrl = canvas.toDataURL('image/jpeg', currentQuality);

    // If still larger than ~220 KB, gently lower quality to keep Firestore fast & safe
    while (dataUrl.length * 0.75 > 220 * 1024 && currentQuality > 0.45) {
      currentQuality -= 0.08;
      dataUrl = canvas.toDataURL('image/jpeg', currentQuality);
    }

    const sizeKb = Math.max(1, Math.round((dataUrl.length * 0.75) / 1024));
    return { dataUrl, sizeKb };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export function estimateJsonSizeKb(data: unknown): number {
  const bytes = new Blob([JSON.stringify(data)]).size;
  return Math.round(bytes / 1024);
}
