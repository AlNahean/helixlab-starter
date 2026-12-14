"use client"

import { ViewTransition } from "react"

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <ViewTransition
      enter={{
        default: "animate-in fade-in duration-300",
      }}
      exit={{
        default: "animate-out fade-out duration-200",
      }}
    >
      {children}
    </ViewTransition>
  )
}
