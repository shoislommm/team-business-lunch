export const SPEAKER_PHOTOS: Record<string, string> = {
  "01": "/speakers/abbos-xalmuratov.jpg",
  "02": "/speakers/zarina.jpg",
};

export function speakerPhotoFor(index: string): string {
  return SPEAKER_PHOTOS[index] ?? "";
}
