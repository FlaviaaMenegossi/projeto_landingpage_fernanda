import { configureStore } from '@reduxjs/toolkit'
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux'
import cartReducer, { CartState } from './reducers/cart'
import api from '../services/api'

const CHAVE = 'menegossi:proposta'

const carregarCarrinho = (): CartState | undefined => {
  try {
    const salvo = localStorage.getItem(CHAVE)
    return salvo ? { items: JSON.parse(salvo), isOpen: false } : undefined
  } catch {
    return undefined
  }
}

const cartSalvo = carregarCarrinho()

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    [api.reducerPath]: api.reducer
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(api.middleware),
  preloadedState: cartSalvo ? { cart: cartSalvo } : undefined
})

store.subscribe(() => {
  localStorage.setItem(CHAVE, JSON.stringify(store.getState().cart.items))
})

export type RootReducer = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export const useAppDispatch: () => AppDispatch = useDispatch
export const useAppSelector: TypedUseSelectorHook<RootReducer> = useSelector
