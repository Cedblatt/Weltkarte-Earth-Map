// Minimal types for restoration

export interface MapState {
  center: [number, number];
  zoom: number;
  rotation: number;
  view: 'ae' | 'globe' | 'columbus';
}

export interface Marker {
  id: string;
  position: [number, number];
  type: string;
}
