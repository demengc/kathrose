export type RoomSpecRow =
  | { type: 'text'; key: string }
  | { type: 'placeholder'; key: string; kind?: 'placeholder' | 'confirm' }
  | { type: 'mixed'; key: string; kind?: 'placeholder' | 'confirm' }

export interface RoomContent {
  id: 'a' | 'b' | 'c' | 'd'
  image: string | null
  specs: RoomSpecRow[]
}

export const ROOMS: RoomContent[] = [
  {
    id: 'a',
    image: 'primary-bedroom.jpg',
    specs: [
      { type: 'text', key: 'beds' },
      { type: 'placeholder', key: 'occupancy' },
      { type: 'placeholder', key: 'bathroom' },
      { type: 'placeholder', key: 'monthly' },
      { type: 'placeholder', key: 'available' },
    ],
  },
  {
    id: 'b',
    image: 'bedroom.jpg',
    specs: [
      { type: 'text', key: 'type' },
      { type: 'text', key: 'occupancy' },
      { type: 'placeholder', key: 'bathroom' },
      { type: 'placeholder', key: 'monthly' },
      { type: 'placeholder', key: 'available' },
    ],
  },
  {
    id: 'c',
    image: null,
    specs: [
      { type: 'text', key: 'type' },
      { type: 'placeholder', key: 'occupancy' },
      { type: 'placeholder', key: 'bathroom' },
      { type: 'placeholder', key: 'monthly' },
      { type: 'placeholder', key: 'note', kind: 'confirm' },
    ],
  },
  {
    id: 'd',
    image: 'bathroom.jpg',
    specs: [
      { type: 'text', key: 'type' },
      { type: 'placeholder', key: 'occupancy' },
      { type: 'mixed', key: 'bathroom', kind: 'confirm' },
      { type: 'placeholder', key: 'monthly' },
      { type: 'placeholder', key: 'available' },
    ],
  },
]
