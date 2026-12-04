import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import type { ReactNode } from 'react'

export type CartExtra = { name: string; price: number }

export type CartItem = {
  id: string
  productId: string
  name: string
  quantity: number
  basePrice: number
  unitPrice: number
  kind: 'acai' | 'lanche'
  image?: string
  notes?: string
  freeOptions?: string[]
  paidExtras?: CartExtra[]
}

type CartContextValue = {
  items: CartItem[]
  totalItems: number
  subtotal: number
  isCartOpen: boolean
  openCart: () => void
  closeCart: () => void
  addItem: (item: Omit<CartItem, 'quantity'>, quantity?: number) => void
  updateQuantity: (id: string, quantity: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
}

const STORAGE_KEY = 'lanches-da-su:cart'
const CartContext = createContext<CartContextValue | null>(null)

function getInitialCart(): CartItem[] {
  try {
    const savedCart = window.localStorage.getItem(STORAGE_KEY)
    return savedCart ? (JSON.parse(savedCart) as CartItem[]) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(getInitialCart)
  const [isCartOpen, setIsCartOpen] = useState(false)

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>, quantity = 1) => {
    setItems((current) => [...current, { ...item, quantity }])
  }, [])

  const updateQuantity = useCallback((id: string, quantity: number) => {
    setItems((current) => quantity <= 0
      ? current.filter((item) => item.id !== id)
      : current.map((item) => item.id === id ? { ...item, quantity } : item),
    )
  }, [])

  const removeItem = useCallback((id: string) => setItems((current) => current.filter((item) => item.id !== id)), [])
  const clearCart = useCallback(() => setItems([]), [])
  const openCart = useCallback(() => setIsCartOpen(true), [])
  const closeCart = useCallback(() => setIsCartOpen(false), [])

  const value = useMemo(() => ({
    items,
    totalItems: items.reduce((total, item) => total + item.quantity, 0),
    subtotal: items.reduce((total, item) => total + item.unitPrice * item.quantity, 0),
    isCartOpen,
    openCart,
    closeCart,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  }), [items, isCartOpen, addItem, updateQuantity, removeItem, clearCart, openCart, closeCart])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const context = useContext(CartContext)
  if (!context) throw new Error('useCart deve ser usado dentro de CartProvider')
  return context
}

