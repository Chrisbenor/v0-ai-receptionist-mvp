import type React from "react"
import { Suspense } from "react"
import DashboardLayoutClient from "./dashboard-layout"

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <Suspense>
      <DashboardLayoutClient>{children}</DashboardLayoutClient>
    </Suspense>
  )
}
