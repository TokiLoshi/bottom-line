export interface Location {
  id: string
  order: string
  title: string
  subtitle: string
  region: string
  camera: {
    center: {
      center: [number, number] // latitude, longitude
      zoom: number
      pitch?: number // 0  straight down, up 85 for oblique
      bearing?: number // map rotation in degrees
    }
    dataFile: string
    layerType: 'heatmap' | 'fill' | 'circle'
    narration: string
    species?: string
    stockStatus: {
      label: string
      source: string
      note?: string
    }
    policy?: {
      body: string
      bodies: { name: string; url: string }[]
      countsTowards30x30: boolean
    }
  }
}

export const locations = [
  {
    id: 1,
    title: 'The Blue Wall',
    region: 'South Atlantic - Argentine EEZ edge',
    coords: [-58.5, -45.5],
    species: 'argentine shortfin squid (Illex argentinus)',
  },
  {
    id: 2,
    title: 'Galapagos',
    region: 'Southeast Pacific - near the Galapagos EEZ',
    coords: [-89.5, -1],
    species: 'Jumbo / Humbold squid (Dosidicus gigas)',
  },
  {
    id: 3,
    title: 'West Africa',
    region: 'Nortwest Africa - Senegal / Mauritania EEZ',
    coords: [-17.5, 18.0],
    species: 'sardines?',
  },
  {
    id: 4,
    title: 'The Med',
    region: 'The Med',
    coords: [35, 18],
    species: 'some kind of coral',
  },
]
