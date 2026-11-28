// Minimal type surface used by the copied app calculators. The app's full
// domain types live in `ProyectoGymLab/gymlab-app/src/domain/types.ts`; only the
// fields consumed by these pure functions are reproduced here.
export type Sex = 'male' | 'female'

export type SkinfoldSite =
  | 'triceps'
  | 'subescapular'
  | 'suprailiaco'
  | 'abdominal'
  | 'muslo'
  | 'pectoral'
  | 'axilar'

export interface BodyWeightEntry {
  localDate: string
  weightKg: number
}

export interface SkinfoldEntry {
  localDate: string
  sex: Sex
  age: number
  weightKg: number | null
  sites: Partial<Record<SkinfoldSite, number>>
}

export type BodyZone = 'cintura' | 'caderas'

export interface BodyMeasurementEntry {
  localDate: string
  values: Partial<Record<BodyZone, number>>
}
