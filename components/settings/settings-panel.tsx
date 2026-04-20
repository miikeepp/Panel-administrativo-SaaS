"use client"

import { useState } from "react"
import { useTheme } from "next-themes"
import { toast } from "sonner"
import { CogIcon, ShieldCheckIcon } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Textarea } from "@/components/ui/textarea"

export function SettingsPanel() {
  const { theme, resolvedTheme, setTheme } = useTheme()

  const [brandName, setBrandName] = useState("Academia Virtual Pro")
  const [supportEmail, setSupportEmail] = useState("soporte@academia.com")
  const [timezone, setTimezone] = useState("America/Bogota")
  const [notes, setNotes] = useState(
    "Escuela enfocada en programas de tecnologia y negocios digitales."
  )

  const [emailReports, setEmailReports] = useState(true)
  const [studentInvites, setStudentInvites] = useState(true)
  const [twoFactorAuth, setTwoFactorAuth] = useState(false)
  const [isSaving, setIsSaving] = useState(false)

  const enableDarkMode = resolvedTheme === "dark"

  function onThemeToggle(checked: boolean) {
    setTheme(checked ? "dark" : "light")
  }

  function saveSettings() {
    setIsSaving(true)

    window.setTimeout(() => {
      setIsSaving(false)
      toast.success("Preferencias guardadas", {
        description: "Cambios aplicados en el entorno mock.",
      })
    }, 700)
  }

  return (
    <div className="page-enter space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Configuracion</h1>
          <p className="text-sm text-muted-foreground">
            Personaliza preferencias operativas, apariencia y seguridad
          </p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <CogIcon className="size-3" />
          Entorno mock
        </Badge>
      </div>

      <section className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Preferencias generales</CardTitle>
            <CardDescription>Datos base para operacion interna</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="brandName">Nombre de marca</Label>
                <Input
                  id="brandName"
                  value={brandName}
                  onChange={(event) => setBrandName(event.target.value)}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="supportEmail">Correo de soporte</Label>
                <Input
                  id="supportEmail"
                  type="email"
                  value={supportEmail}
                  onChange={(event) => setSupportEmail(event.target.value)}
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label>Zona horaria</Label>
              <Select value={timezone} onValueChange={setTimezone}>
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="America/Bogota">America/Bogota</SelectItem>
                  <SelectItem value="America/Mexico_City">America/Mexico_City</SelectItem>
                  <SelectItem value="America/Lima">America/Lima</SelectItem>
                  <SelectItem value="Europe/Madrid">Europe/Madrid</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="notes">Descripcion corta</Label>
              <Textarea
                id="notes"
                rows={4}
                value={notes}
                onChange={(event) => setNotes(event.target.value)}
              />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Apariencia</CardTitle>
            <CardDescription>Modo claro/oscuro y experiencia</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-3">
              <div>
                <p className="text-sm font-medium">Modo oscuro</p>
                <p className="text-xs text-muted-foreground">Activa tema dark para el panel</p>
              </div>
              <Switch checked={enableDarkMode} onCheckedChange={onThemeToggle} />
            </div>

            <Separator />

            <div className="space-y-2">
              <Label>Tema base</Label>
              <Select
                value={theme ?? "system"}
                onValueChange={(value) => setTheme(value)}
              >
                <SelectTrigger className="w-full">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="light">Claro</SelectItem>
                  <SelectItem value="dark">Oscuro</SelectItem>
                  <SelectItem value="system">Sistema</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheckIcon className="size-4" />
            Seguridad y notificaciones
          </CardTitle>
          <CardDescription>
            Ajustes para accesos y comunicaciones administrativas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="text-sm font-medium">Reportes por correo</p>
              <p className="text-xs text-muted-foreground">Recibir resumen semanal de KPI</p>
            </div>
            <Switch checked={emailReports} onCheckedChange={setEmailReports} />
          </div>

          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="text-sm font-medium">Invitaciones automaticas</p>
              <p className="text-xs text-muted-foreground">Enviar acceso al crear estudiantes</p>
            </div>
            <Switch checked={studentInvites} onCheckedChange={setStudentInvites} />
          </div>

          <div className="flex items-center justify-between rounded-lg border p-3">
            <div>
              <p className="text-sm font-medium">Autenticacion en dos pasos</p>
              <p className="text-xs text-muted-foreground">Proteccion extra para administradores</p>
            </div>
            <Switch checked={twoFactorAuth} onCheckedChange={setTwoFactorAuth} />
          </div>

          <div className="flex justify-end">
            <Button onClick={saveSettings} disabled={isSaving}>
              {isSaving ? "Guardando..." : "Guardar configuracion"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
