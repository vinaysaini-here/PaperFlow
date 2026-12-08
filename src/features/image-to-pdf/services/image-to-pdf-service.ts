import * as Print from "expo-print";
import { savePdfFromBase64 } from "../../../services/file-system-service";

type PdfImage = {
  base64: string;
  mimeType: string;
};

const PAGE_WIDTH = 595;
const PAGE_HEIGHT = 840;

export async function createPdfFromImages(
  images: PdfImage[]
): Promise<string> {
  const pages = images
    .map(
      (img) => `
        <div class="page">
          <img src="data:${img.mimeType};base64,${img.base64}" />
        </div>`
    )
    .join("");

  const html = `
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        <style>
          @page { margin: 0; }
          body { margin: 0; }
          .page {
            width: ${PAGE_WIDTH}px;
            height: ${PAGE_HEIGHT}px;
            display: flex;
            align-items: center;
            justify-content: center;
            page-break-after: always;
          }
          .page:last-child { page-break-after: auto; }
          img {
            max-width: 100%;
            max-height: 100%;
            object-fit: contain;
          }
        </style>
      </head>
      <body>${pages}</body>
    </html>`;

  const { base64 } = await Print.printToFileAsync({
    html,
    width: PAGE_WIDTH,
    height: PAGE_HEIGHT,
    base64: true,
  });

  if (!base64) {
    throw new Error("PDF generation returned no data");
  }

  return savePdfFromBase64(base64);
}