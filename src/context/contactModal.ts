import { createContext, useContext } from 'react'

export interface ContactModalValue {
  open: () => void
}

export const ContactModalContext = createContext<ContactModalValue>({ open: () => {} })

export const useContactModal = () => useContext(ContactModalContext)
