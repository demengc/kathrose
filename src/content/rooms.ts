export type RoomSpecRow =
  | { type: 'text'; key: string }
  | { type: 'placeholder'; key: string; kind?: 'placeholder' | 'confirm' }

export interface RoomContent {
  id: 'a' | 'b' | 'c' | 'd' | 'e' | 'f' | 'g'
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
    image: 'bedroom-2.jpg',
    specs: [
      { type: 'text', key: 'type' },
      { type: 'placeholder', key: 'occupancy' },
      { type: 'placeholder', key: 'bathroom' },
      { type: 'placeholder', key: 'monthly' },
      { type: 'placeholder', key: 'available' },
    ],
  },
  {
    id: 'd',
    image: 'bedroom-3.jpg',
    specs: [
      { type: 'text', key: 'type' },
      { type: 'placeholder', key: 'occupancy' },
      { type: 'placeholder', key: 'bathroom' },
      { type: 'placeholder', key: 'monthly' },
      { type: 'placeholder', key: 'available' },
    ],
  },
  {
    id: 'e',
    image: 'bedroom-4.jpg',
    specs: [
      { type: 'text', key: 'type' },
      { type: 'placeholder', key: 'occupancy' },
      { type: 'placeholder', key: 'bathroom' },
      { type: 'placeholder', key: 'monthly' },
      { type: 'placeholder', key: 'available' },
    ],
  },
  {
    id: 'f',
    image: 'bedroom-5.jpg',
    specs: [
      { type: 'text', key: 'type' },
      { type: 'placeholder', key: 'occupancy' },
      { type: 'placeholder', key: 'bathroom' },
      { type: 'placeholder', key: 'monthly' },
      { type: 'placeholder', key: 'available' },
    ],
  },
  {
    id: 'g',
    image: 'bedroom-6.jpg',
    specs: [
      { type: 'text', key: 'type' },
      { type: 'placeholder', key: 'occupancy' },
      { type: 'placeholder', key: 'bathroom' },
      { type: 'placeholder', key: 'monthly' },
      { type: 'placeholder', key: 'available' },
    ],
  },
]
