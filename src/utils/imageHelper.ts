export interface ProcessedImagePayload {
  dataUrl: string;
  base64: string;
  mimeType: string;
}

export async function processImageFile(file: File): Promise<ProcessedImagePayload> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a valid image file (JPG, PNG, or WebP).');
  }

  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read selected image file.'));
    reader.readAsDataURL(file);
  });

  return compressDataUrl(rawDataUrl, 1400, 0.86);
}

export async function loadImageUrlAsPayload(url: string): Promise<ProcessedImagePayload> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error('Could not load sample image.');
  }
  const blob = await response.blob();
  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = () => reject(new Error('Failed to read sample image.'));
    reader.readAsDataURL(blob);
  });
  return compressDataUrl(dataUrl, 1400, 0.88);
}

export async function compressDataUrl(
  dataUrl: string,
  maxDimension = 1400,
  quality = 0.86,
): Promise<ProcessedImagePayload> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      let {width, height} = img;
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
        reject(new Error('Browser image canvas is unavailable.'));
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      const outputDataUrl = canvas.toDataURL('image/jpeg', quality);
      const base64 = outputDataUrl.split(',')[1] ?? '';
      resolve({
        dataUrl: outputDataUrl,
        base64,
        mimeType: 'image/jpeg',
      });
    };
    img.onerror = () => reject(new Error('Could not decode selected image.'));
    img.src = dataUrl;
  });
}
