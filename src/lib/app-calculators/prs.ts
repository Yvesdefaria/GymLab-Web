// 1RM estimation core copied verbatim from the app's `domain/prs.ts`. The app's
// PR detection and persistence are intentionally out of scope; these two
// functions are the single source used by the copied one-rep-max calculator.

// Máximo de repeticiones donde Brzycki sigue siendo una estimación defendible.
export const MAX_E1RM_REPS = 12

// Núcleo del cálculo: devuelve null cuando el set no permite una estimación honesta.
export const estimate1RMValue = (weightKg: number, reps: number): number | null => {
  if (!Number.isFinite(weightKg) || !Number.isFinite(reps)) return null
  if (reps <= 0 || weightKg <= 0) return null
  if (reps === 1) return weightKg
  if (reps > MAX_E1RM_REPS) return null
  // Brzycki: 1RM = weight × (36 / (37 − reps))
  return Math.round(weightKg * (36 / (37 - reps)) * 10) / 10
}

// Compatibilidad con los consumidores que esperan un número: 0 = sin estimación.
export const estimate1RM = (weightKg: number, reps: number): number =>
  estimate1RMValue(weightKg, reps) ?? 0
