import type { ReactNode } from "react"
import { BellIcon } from "lucide-react"

import { AdminSidebar, AdminSidebarMobile } from "@/components/admin-sidebar"
import { ThemeToggle } from "@/components/theme-toggle"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"

type AdminLayoutProps = {
  children: ReactNode
}

export default function AdminLayout({ children }: AdminLayoutProps) {
  return (
    <div className="min-h-svh bg-muted/30">
      <a href="#main-content" className="skip-link">
        Saltar al contenido principal
      </a>
      <div className="flex min-h-svh">
        <AdminSidebar />

        <div className="flex min-h-svh flex-1 flex-col">
          <header className="sticky top-0 z-20 border-b bg-background/95 backdrop-blur">
            <div className="flex h-14 items-center gap-3 px-4 lg:px-6">
              <div className="lg:hidden">
                <AdminSidebarMobile />
              </div>
              <Separator orientation="vertical" className="hidden h-6 lg:block" />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm text-muted-foreground">
                  Panel administrativo SaaS
                </p>
              </div>
              <Button variant="outline" size="icon" aria-label="Notificaciones">
                <BellIcon className="size-4" />
              </Button>
              <ThemeToggle />
            </div>
          </header>

          <main id="main-content" role="main" className="flex-1 p-4 lg:p-6">
            {children}
          </main>
        </div>
      </div>
    </div>
  )
}
