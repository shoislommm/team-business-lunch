export const SPEAKER_PHOTOS: Record<string, string> = {
  "01": "/speakers/abbos-halmuratov.jpg",
  "02": "/speakers/zarina-karimova.jpg",
};

export function speakerPhotoFor(index: string): string {
  return SPEAKER_PHOTOS[index] ?? "";
}
