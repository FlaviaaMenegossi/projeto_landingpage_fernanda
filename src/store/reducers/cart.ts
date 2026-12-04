import { createSlice, PayloadAction } from '@reduxjs/toolkit'
import type { Area } from '../../services/api'

export type CartState = {
  items: Area[]
  isOpen: boolean
}

const initialState: CartState = {
  items: [],
  isOpen: false
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    add: (state, action: PayloadAction<Area>) => {
      if (!state.items.find((item) => item.id === action.payload.id)) {
        state.items.push(action.payload)
      }
    },
    remove: (state, action: PayloadAction<number>) => {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    toggle: (state, action: PayloadAction<Area>) => {
      const existe = state.items.some((item) => item.id === action.payload.id)
      state.items = existe
        ? state.items.filter((item) => item.id !== action.payload.id)
        : [...state.items, action.payload]
    },
    clear: (state) => {
      state.items = []
    },
    open: (state) => {
      state.isOpen = true
    },
    close: (state) => {
      state.isOpen = false
    }
  }
})

export const { add, remove, toggle, clear, open, close } = cartSlice.actions
export default cartSlice.reducer
