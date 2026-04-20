"use client"

import { useEffect, useMemo, useState } from "react"
import { toast } from "sonner"
import { AlertTriangleIcon, MoreHorizontalIcon, PencilIcon, SearchIcon, Trash2Icon, UserCheckIcon, UserXIcon, UsersIcon } from "lucide-react"

import {
  type PlanType,
  type UserRecord,
  type UserRole,
  type UserStatus,
  usersSeed,
} from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { EmptyState } from "@/components/ui/empty-state"
import { ErrorState } from "@/components/ui/error-state"
import { TableSkeleton } from "@/components/ui/table-skeleton"

const roleOptions: Array<"all" | UserRole> = ["all", "Admin", "Instructor", "Student"]
const statusOptions: Array<"all" | UserStatus> = ["all", "Active", "Invited", "Suspended"]
const planOptions: PlanType[] = ["Basico", "Pro", "Enterprise"]

function statusBadgeVariant(status: UserStatus): "secondary" | "outline" | "destructive" {
  if (status === "Active") return "secondary"
  if (status === "Suspended") return "destructive"
  return "outline"
}

type UserFormState = {
  name: string
  email: string
  role: UserRole
  status: UserStatus
  plan: PlanType
}

export function UsersManager() {
  const [users, setUsers] = useState<UserRecord[]>(usersSeed)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [query, setQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState<"all" | UserRole>("all")
  const [statusFilter, setStatusFilter] = useState<"all" | UserStatus>("all")
  const [editingUserId, setEditingUserId] = useState<string | null>(null)
  const [deletingUser, setDeletingUser] = useState<UserRecord | null>(null)
  const [formState, setFormState] = useState<UserFormState | null>(null)

  const filteredUsers = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return users.filter((user) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        user.name.toLowerCase().includes(normalizedQuery) ||
        user.email.toLowerCase().includes(normalizedQuery)

      const matchesRole = roleFilter === "all" || user.role === roleFilter
      const matchesStatus = statusFilter === "all" || user.status === statusFilter

      return matchesQuery && matchesRole && matchesStatus
    })
  }, [users, query, roleFilter, statusFilter])

  const activeCount = users.filter((user) => user.status === "Active").length
  const invitedCount = users.filter((user) => user.status === "Invited").length
  const suspendedCount = users.filter((user) => user.status === "Suspended").length

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setIsLoading(false)
    }, 650)

    return () => window.clearTimeout(timeout)
  }, [])

  function openEditDialog(user: UserRecord) {
    setEditingUserId(user.id)
    setFormState({
      name: user.name,
      email: user.email,
      role: user.role,
      status: user.status,
      plan: user.plan,
    })
  }

  function closeEditDialog() {
    setEditingUserId(null)
    setFormState(null)
  }

  function saveUserChanges() {
    if (!editingUserId || !formState) return

    setUsers((current) =>
      current.map((user) => {
        if (user.id !== editingUserId) return user
        return {
          ...user,
          ...formState,
        }
      })
    )

    toast.success("Usuario actualizado")
    closeEditDialog()
  }

  function toggleSuspension(user: UserRecord) {
    const nextStatus: UserStatus = user.status === "Suspended" ? "Active" : "Suspended"

    setUsers((current) =>
      current.map((item) => (item.id === user.id ? { ...item, status: nextStatus } : item))
    )

    toast.success(
      nextStatus === "Suspended"
        ? `Usuario ${user.name} suspendido`
        : `Usuario ${user.name} reactivado`
    )
  }

  function deleteUser() {
    if (!deletingUser) return

    setUsers((current) => current.filter((user) => user.id !== deletingUser.id))
    toast.success(`Usuario ${deletingUser.name} eliminado`)
    setDeletingUser(null)
  }

  function retryLoad() {
    setHasError(false)
    setIsLoading(true)

    window.setTimeout(() => {
      setIsLoading(false)
    }, 550)
  }

  return (
    <div className="page-enter space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Usuarios</h1>
          <p className="text-sm text-muted-foreground">
            Gestiona cuentas, roles y estado de acceso con datos mock
          </p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <UsersIcon className="size-3" />
          {users.length} cuentas
        </Badge>
      </div>

      <div className="flex items-center justify-end">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setHasError((current) => !current)}
          aria-label="Alternar estado de error mock"
        >
          Estado error mock
        </Button>
      </div>

      {hasError ? (
        <ErrorState
          title="No se pudo cargar el modulo de usuarios"
          description="Ocurrio un fallo temporal al recuperar la informacion mock."
          icon={<AlertTriangleIcon className="size-5" />}
          onAction={retryLoad}
        />
      ) : null}

      {!hasError && isLoading ? (
        <Card>
          <CardHeader>
            <CardTitle>Cargando usuarios</CardTitle>
          </CardHeader>
          <CardContent>
            <TableSkeleton />
          </CardContent>
        </Card>
      ) : null}

      {!hasError && !isLoading ? (
        <>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Activos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{activeCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Invitados</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{invitedCount}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Suspendidos</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{suspendedCount}</p>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader className="gap-3">
          <CardTitle>Listado de usuarios</CardTitle>
          <div className="grid gap-3 md:grid-cols-[1fr_180px_180px]">
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
              <Input
                placeholder="Buscar por nombre o correo"
                className="pl-8"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            <Select
              value={roleFilter}
              onValueChange={(value) => setRoleFilter(value as "all" | UserRole)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Rol" />
              </SelectTrigger>
              <SelectContent>
                {roleOptions.map((role) => (
                  <SelectItem key={role} value={role}>
                    {role === "all" ? "Todos los roles" : role}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value as "all" | UserStatus)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Estado" />
              </SelectTrigger>
              <SelectContent>
                {statusOptions.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status === "all" ? "Todos los estados" : status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardHeader>

        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nombre</TableHead>
                <TableHead>Rol</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Ultima actividad</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="space-y-0.5">
                      <p className="font-medium">{user.name}</p>
                      <p className="text-xs text-muted-foreground">{user.email}</p>
                    </div>
                  </TableCell>
                  <TableCell>{user.role}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{user.plan}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadgeVariant(user.status)}>{user.status}</Badge>
                  </TableCell>
                  <TableCell>{user.lastActive}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label="Acciones">
                          <MoreHorizontalIcon className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem onClick={() => openEditDialog(user)}>
                          <PencilIcon className="size-4" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => toggleSuspension(user)}>
                          {user.status === "Suspended" ? (
                            <>
                              <UserCheckIcon className="size-4" />
                              Reactivar
                            </>
                          ) : (
                            <>
                              <UserXIcon className="size-4" />
                              Suspender
                            </>
                          )}
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => setDeletingUser(user)}
                        >
                          <Trash2Icon className="size-4" />
                          Eliminar
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

        </CardContent>
      </Card>

      {filteredUsers.length === 0 ? (
        <EmptyState
          title="Sin resultados"
          description="Prueba limpiar filtros o buscar otro usuario."
          actionLabel="Restablecer filtros"
          onAction={() => {
            setQuery("")
            setRoleFilter("all")
            setStatusFilter("all")
          }}
        />
      ) : null}

      </>
      ) : null}

      <Dialog open={Boolean(editingUserId && formState)} onOpenChange={(open) => !open && closeEditDialog()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar usuario</DialogTitle>
            <DialogDescription>
              Actualiza los datos del perfil y su estado en la plataforma.
            </DialogDescription>
          </DialogHeader>

          {formState && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Nombre</Label>
                <Input
                  id="edit-name"
                  value={formState.name}
                  onChange={(event) =>
                    setFormState((current) =>
                      current ? { ...current, name: event.target.value } : current
                    )
                  }
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="edit-email">Correo</Label>
                <Input
                  id="edit-email"
                  type="email"
                  value={formState.email}
                  onChange={(event) =>
                    setFormState((current) =>
                      current ? { ...current, email: event.target.value } : current
                    )
                  }
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label>Rol</Label>
                  <Select
                    value={formState.role}
                    onValueChange={(value) =>
                      setFormState((current) =>
                        current ? { ...current, role: value as UserRole } : current
                      )
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Admin">Admin</SelectItem>
                      <SelectItem value="Instructor">Instructor</SelectItem>
                      <SelectItem value="Student">Student</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Estado</Label>
                  <Select
                    value={formState.status}
                    onValueChange={(value) =>
                      setFormState((current) =>
                        current ? { ...current, status: value as UserStatus } : current
                      )
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Invited">Invited</SelectItem>
                      <SelectItem value="Suspended">Suspended</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Plan</Label>
                  <Select
                    value={formState.plan}
                    onValueChange={(value) =>
                      setFormState((current) =>
                        current ? { ...current, plan: value as PlanType } : current
                      )
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {planOptions.map((plan) => (
                        <SelectItem key={plan} value={plan}>
                          {plan}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={closeEditDialog}>
              Cancelar
            </Button>
            <Button onClick={saveUserChanges}>Guardar cambios</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={Boolean(deletingUser)} onOpenChange={(open) => !open && setDeletingUser(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Eliminar usuario</AlertDialogTitle>
            <AlertDialogDescription>
              Esta accion elimina la cuenta seleccionada de la lista mock.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeletingUser(null)}>Cancelar</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={deleteUser}>
              Eliminar
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
