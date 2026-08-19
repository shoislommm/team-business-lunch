export const SPEAKER_PHOTOS: Record<string, string> = {
  "01": "/speakers/abbos-halmuratov.jpg",
  "02": "/speakers/zarina-karimova.jpg",
};

const PHOTO_POSITIONS: Record<string, string> = {
  "01": "50% 56%",
  "02": "50% 31%",
};

const PHOTO_ZOOMS: Record<string, number> = {
  "01": 1.7,
  "02": 1,
};

export function speakerPhotoFor(index: string): string {
  return SPEAKER_PHOTOS[index] ?? "";
}

export function speakerPhotoPositionFor(index: string): string {
  return PHOTO_POSITIONS[index] ?? "center";
}

export function speakerPhotoZoomFor(index: string): number {
  return PHOTO_ZOOMS[index] ?? 1;
}
