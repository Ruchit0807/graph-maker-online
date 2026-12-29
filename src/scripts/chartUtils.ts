declare global {
  function gtag(command: string, action: string, params?: Record<string, unknown>): void;
}

/**
 * Escapes HTML/XML special characters for safe interpolation inside SVG text or HTML attributes.
 */
export function escapeXml(str: string): string {
  return String(str).replace(/[<>&'"]/g, (c) => {
    switch (c) {
      case '<': return '&lt;';
      case '>': return '&gt;';
      case '&': return '&amp;';
      case "'": return '&apos;';
      case '"': return '&quot;';
      default: return c;
    }
  });
}

/**
 * Sends a GA4 export event when gtag is available on production.
 */
export function trackChartExport(format: 'svg' | 'png' | 'print', tool: string): void {
  if (typeof gtag !== 'undefined') {
    gtag('event', 'graph_exported', { format, tool });
  }
}

/**
 * Converts a user-supplied chart title into a safe download filename stem.
 */
export function toSafeFilename(rawTitle: string | undefined, fallback: string): string {
  const cleaned = (rawTitle || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-_]/g, '')
    .replace(/\s+/g, '-');
  return cleaned || fallback;
}

/**
 * Serializes an SVG chart element to a downloadable `.svg` file and tracks the export.
 */
export function exportChartSvg(svgElem: Element | null, rawTitle: string | undefined, fallbackName: string, tool: string): void {
  if (!svgElem) return;
  const svgData = new XMLSerializer().serializeToString(svgElem);
  const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${toSafeFilename(rawTitle, fallbackName)}.svg`;
  a.click();
  URL.revokeObjectURL(url);
  trackChartExport('svg', tool);
}

/**
 * Rasterizes an SVG chart element at 2x resolution to a downloadable `.png` file and tracks the export.
 */
export function exportChartPng(
  svgElem: Element | null,
  rawTitle: string | undefined,
  fallbackName: string,
  tool: string,
  width = 640,
  height = 430
): void {
  if (!svgElem) return;
  const svgData = new XMLSerializer().serializeToString(svgElem);
  const canvas = document.createElement('canvas');
  const scale = 2;
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext('2d');
  const img = new Image();
  const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
  const url = URL.createObjectURL(svgBlob);

  img.onload = () => {
    if (ctx) {
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const pngUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = pngUrl;
      a.download = `${toSafeFilename(rawTitle, fallbackName)}.png`;
      a.click();
    }
    URL.revokeObjectURL(url);
  };
  img.src = url;
  trackChartExport('png', tool);
}

/**
 * Triggers browser print and records a GA4 print export event.
 */
export function printChart(tool: string): void {
  trackChartExport('print', tool);
  window.print();
}
