"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { MenuIcon, PanelsTopLeftIcon } from "lucide-react"

import { adminNavItems } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"

function SidebarContent() {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col bg-card">
      <div className="flex items-center gap-2 px-4 py-4">
        <div className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
          <PanelsTopLeftIcon className="size-4" />
        </div>
        <div>
          <p className="text-sm font-semibold">SaaS Admin</p>
          <p className="text-xs text-muted-foreground">Academia Virtual</p>
        </div>
      </div>
      <Separator />
      <nav className="flex-1 space-y-1 p-2">
        {adminNavItems.map((item) => {
          const isActive = pathname === item.href
          return (
            <Button
              key={item.href}
              asChild
              variant={isActive ? "secondary" : "ghost"}
              className="w-full justify-start"
            >
              <Link href={item.href}>{item.title}</Link>
            </Button>
          )
        })}
      </nav>
      <div className="border-t p-4">
        <div className="flex items-center justify-between rounded-lg bg-muted/50 p-3">
          <div>
            <p className="text-xs font-medium">Plan actual</p>
            <p className="text-xs text-muted-foreground">Pro mensual</p>
          </div>
          <Badge variant="outline">Activo</Badge>
        </div>
      </div>
    </div>
  )
}

export function AdminSidebar() {
  return (
    <aside className="hidden w-64 border-r lg:block">
      <SidebarContent />
    </aside>
  )
}

export function AdminSidebarMobile() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Abrir menu">
          <MenuIcon className="size-4" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className={cn("w-72 p-0")}>
        <SheetHeader className="sr-only">
          <SheetTitle>Navegacion principal</SheetTitle>
        </SheetHeader>
        <SidebarContent />
      </SheetContent>
    </Sheet>
  )
}
