import { useState } from 'react'

export function useUiShowcase() {
  const [dialogOpen, setDialogOpen] = useState(false)
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [page, setPage] = useState(3)

  return {
    confirmOpen,
    dialogOpen,
    page,
    setConfirmOpen,
    setDialogOpen,
    setPage,
  }
}
