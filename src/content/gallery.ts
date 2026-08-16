export interface GalleryImage {
  key: string
  file: string
  span: 2 | 3 | 4
  height: 240 | 260 | 300 | 340
}

export const GALLERY: GalleryImage[] = [
  { key: 'front', file: 'front.jpg', span: 4, height: 340 },
  { key: 'back', file: 'back.jpg', span: 2, height: 340 },
  { key: 'backyard', file: 'backyard.jpg', span: 2, height: 240 },
  { key: 'backPatio', file: 'back-patio.jpg', span: 2, height: 240 },
  { key: 'balcony', file: 'balcony.jpg', span: 2, height: 240 },
  { key: 'livingEntry', file: 'living-entry.jpg', span: 3, height: 300 },
  { key: 'livingRoom', file: 'living-room.jpg', span: 3, height: 300 },
  { key: 'kitchen', file: 'kitchen.jpg', span: 2, height: 240 },
  { key: 'diningRoom', file: 'dining-room.jpg', span: 2, height: 240 },
  { key: 'diningView', file: 'dining-view.jpg', span: 2, height: 240 },
  { key: 'primaryBedroom', file: 'primary-bedroom.jpg', span: 2, height: 260 },
  { key: 'bedroom', file: 'bedroom.jpg', span: 2, height: 260 },
  { key: 'bathroom', file: 'bathroom.jpg', span: 2, height: 260 },
  // Closing row mirrors the opening one (span 4 + span 2 at a shared height)
  // so the grid ends on a full row instead of a short, lopsided one.
  { key: 'bathroom2', file: 'bathroom-2.jpg', span: 2, height: 340 },
  { key: 'familyRoom', file: 'family-room.jpg', span: 4, height: 340 },
]
