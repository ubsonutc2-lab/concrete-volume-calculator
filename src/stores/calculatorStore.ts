import { create } from 'zustand'

export type Dimensions = {
  length: string
  width: string
  height: string
}

type CalculatorState = {
  dimensions: Dimensions
  volume: number | null
  error: string | null
  setDimension: (field: keyof Dimensions, value: string) => void
  calculate: () => void
  reset: () => void
  loadExample: () => void
}

const initialDimensions: Dimensions = {
  length: '',
  width: '',
  height: '',
}

export const useCalculatorStore = create<CalculatorState>((set, get) => ({
  dimensions: initialDimensions,
  volume: null,
  error: null,
  setDimension: (field, value) =>
    set((state) => ({
      dimensions: { ...state.dimensions, [field]: value },
      volume: null,
      error: null,
    })),
  calculate: () => {
    const { length, width, height } = get().dimensions
    const values = [length, width, height].map((value) =>
      Number(value.replace(',', '.')),
    )

    if (values.some((value) => !Number.isFinite(value) || value <= 0)) {
      set({
        volume: null,
        error: 'Vui lòng nhập đầy đủ các kích thước lớn hơn 0.',
      })
      return
    }

    const volume = values[0] * values[1] * values[2]
    if (!Number.isFinite(volume)) {
      set({ volume: null, error: 'Kích thước quá lớn để tính thể tích.' })
      return
    }

    set({ volume, error: null })
  },
  reset: () =>
    set({ dimensions: initialDimensions, volume: null, error: null }),
  loadExample: () =>
    set({
      dimensions: { length: '5', width: '4', height: '0.15' },
      volume: null,
      error: null,
    }),
}))
