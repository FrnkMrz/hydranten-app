// Keep the original file selected until both decoding paths have finished.
async function scan(source, width, height, jsQR) {
  // Screen photos can have a fine pixel grid that interferes with detection.
  // Try a smaller rendering first, then retain detail for distant codes.
  const longest = Math.max(width, height);
  const first = await scanAtScale(source, width, height, Math.min(1, 800 / longest), jsQR);
  if (first || longest <= 800) return first;
  return scanAtScale(source, width, height, Math.min(1, 1600 / longest), jsQR);
}

async function scanAtScale(source, width, height, scale, jsQR) {
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  try {
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
    if (typeof BarcodeDetector === 'function') {
      try {
        const detector = new BarcodeDetector({ formats: ['qr_code'] });
        const codes = await detector.detect(canvas);
        if (codes.length === 1 && codes[0].rawValue) return codes[0].rawValue;
      } catch { /* Native QR support varies by browser. */ }
    }
    const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
    return jsQR(pixels.data, pixels.width, pixels.height)?.data;
  } finally {
    canvas.width = canvas.height = 0;
  }
}

export async function decodeQrImage(file) {
  const { default: jsQR } = await import('jsqr');
  let readable = false;
  if (typeof createImageBitmap === 'function') {
    let bitmap;
    try {
      bitmap = await createImageBitmap(file);
      const result = await scan(bitmap, bitmap.width, bitmap.height, jsQR);
      if (result) return result;
      readable = true;
    } catch { /* Retry through the browser's image element below. */ }
    finally { bitmap?.close?.(); }
  }

  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = url;
    });
    return await scan(image, image.naturalWidth, image.naturalHeight, jsQR);
  } catch (error) {
    if (!readable) throw error;
    return undefined;
  } finally {
    URL.revokeObjectURL(url);
  }
}
