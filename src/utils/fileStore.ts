const DB_NAME = 'plu_lxp_files_v1';
const STORE_NAME = 'uploads';

interface StoredFileRecord {
  id: string;
  name: string;
  mime: string;
  size: number;
  blob: Blob;
  uploadedAt: number;
}

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function saveUploadedFile(id: string, file: File): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const record: StoredFileRecord = {
        id,
        name: file.name,
        mime: file.type || 'application/octet-stream',
        size: file.size,
        blob: file,
        uploadedAt: Date.now(),
      };
      store.put(record);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // Graceful fallback if IndexedDB is unavailable in restricted browser contexts
  }
}

export async function getUploadedFile(
  id: string
): Promise<{ url: string; mime: string; name: string; size: number } | null> {
  try {
    const db = await openDb();
    const record = await new Promise<StoredFileRecord | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(id);
      req.onsuccess = () => resolve(req.result as StoredFileRecord | undefined);
      req.onerror = () => reject(req.error);
    });
    db.close();
    if (!record) return null;
    return {
      url: URL.createObjectURL(record.blob),
      mime: record.mime,
      name: record.name,
      size: record.size,
    };
  } catch {
    return null;
  }
}

export async function deleteUploadedFile(id: string): Promise<void> {
  try {
    const db = await openDb();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
    db.close();
  } catch {
    // ignore
  }
}

export function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 B';
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

export const FILE_ACCEPT_BY_TYPE: Record<string, { accept: string; hint: string; isUrl?: boolean }> = {
  SCORM: { accept: '.zip', hint: 'SCORM package (.zip)' },
  'Non SCORM': { accept: '.zip,.html,.pdf', hint: 'HTML/ZIP package (.zip, .html, .pdf)' },
  H5P: { accept: '.h5p,.zip', hint: 'H5P interactive package (.h5p, .zip)' },
  'xAPI/CMI5': { accept: '.zip', hint: 'xAPI / CMI5 package (.zip)' },
  Document: { accept: '.pdf,.doc,.docx,.ppt,.pptx,.txt', hint: 'PDF, Word, or PowerPoint (.pdf, .docx, .pptx)' },
  Videos: { accept: '.mp4,.webm,.mov,.mkv', hint: 'Video file (.mp4, .webm, .mov)' },
  Podcast: { accept: '.mp3,.wav,.m4a,.ogg', hint: 'Audio file (.mp3, .wav, .m4a)' },
  Images: { accept: '.png,.jpg,.jpeg,.webp,.gif,.svg', hint: 'Image file (.png, .jpg, .webp, .svg)' },
  'Youtube Videos': { accept: '.mp4,.webm', hint: 'YouTube URL or optional video file', isUrl: true },
  'External Content': { accept: '.pdf,.html,.zip', hint: 'External URL or reference file', isUrl: true },
  Assessment: { accept: '.pdf,.xlsx,.xls,.csv,.json', hint: 'Question sheet or briefing (.csv, .xlsx, .pdf, .json)' },
  'Competency Test': { accept: '.pdf,.xlsx,.csv,.json', hint: 'Test paper / template (.csv, .xlsx, .pdf)' },
  Feedback: { accept: '.pdf,.xlsx,.csv,.json', hint: 'Feedback template (.csv, .xlsx, .pdf)' },
  'Emoji Feedback': { accept: '.pdf,.xlsx,.csv,.json', hint: 'Survey template (.csv, .xlsx, .pdf)' },
  'Checklist Survey': { accept: '.pdf,.xlsx,.csv,.json', hint: 'Checklist file (.csv, .xlsx, .pdf)' },
  Microlearning: { accept: '.pdf,.mp4,.zip,.png,.jpg', hint: 'Micro-module asset (.pdf, .mp4, .zip, image)' },
  'Learning Mastery': { accept: '.pdf,.zip,.xlsx,.csv', hint: 'Mastery resource (.pdf, .zip, .xlsx)' },
  Assignment: { accept: '.pdf,.doc,.docx,.ppt,.pptx,.zip', hint: 'Assignment brief (.pdf, .docx, .zip)' },
  'E-Learning': { accept: '.zip,.pdf,.mp4,.pptx,.html', hint: 'SCORM .zip, PDF, video, or slide deck' },
  Blended: { accept: '.pdf,.pptx,.docx,.mp4,.zip', hint: 'Workshop deck, handbook, or video' },
  VILT: { accept: '.pdf,.pptx,.docx,.mp4', hint: 'Session slides or pre-read PDF' },
  Classroom: { accept: '.pdf,.pptx,.docx,.zip', hint: 'Participant workbook or slide deck' },
};
