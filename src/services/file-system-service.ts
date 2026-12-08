import { Directory, File, Paths } from "expo-file-system";

export type SavedFile = {
  name: string;
  uri: string;
  size: number;
};

const pdfDirectory = new Directory(Paths.document, "pdfs");

function ensurePdfDirectory() {
  if (!pdfDirectory.exists) {
    pdfDirectory.create();
  }
}

function base64ToBytes(base64: string): Uint8Array {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

export function savePdfFromBase64(base64: string): string {
  ensurePdfDirectory();

  const file = new File(pdfDirectory, `PaperFlow-${Date.now()}.pdf`);
  file.create();
  file.write(base64ToBytes(base64));

  return file.uri;
}

export function listPdfs(): SavedFile[] {
  ensurePdfDirectory();

  return pdfDirectory
    .list()
    .filter((item): item is File => item instanceof File)
    .map((file) => ({
      name: file.name,
      uri: file.uri,
      size: file.size,
    }))
    .sort((a, b) => b.name.localeCompare(a.name));
}

export function deletePdf(uri: string) {
  const file = new File(uri);
  if (file.exists) {
    file.delete();
  }
}