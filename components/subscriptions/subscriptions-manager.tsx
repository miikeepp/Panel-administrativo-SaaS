"use client"

import { useEffect, useMemo, useState } from "react"
import { toast } from "sonner"
import { AlertTriangleIcon, CreditCardIcon, MoreHorizontalIcon, PencilIcon, SearchIcon, Trash2Icon } from "lucide-react"

import {
  type PlanType,
  type SubscriptionRecord,
  type SubscriptionStatus,
  subscriptionsSeed,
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

const planOptions: Array<"all" | PlanType> = ["all", "Basico", "Pro", "Enterprise"]
const statusOptions: Array<"all" | SubscriptionStatus> = [
  "all",
  "Active",
  "Trial",
  "PastDue",
  "Canceled",
]

function statusBadgeVariant(status: SubscriptionStatus): "secondary" | "outline" | "destructive" {
  if (status === "Active") return "secondary"
  if (status === "PastDue") return "destructive"
  return "outline"
}

type SubscriptionForm = {
  plan: PlanType
  status: SubscriptionStatus
  seats: number
}

export function SubscriptionsManager() {
  const [subscriptions, setSubscriptions] = useState<SubscriptionRecord[]>(subscriptionsSeed)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  const [query, setQuery] = useState("")
  const [planFilter, setPlanFilter] = useState<"all" | PlanType>("all")
  const [statusFilter, setStatusFilter] = useState<"all" | SubscriptionStatus>("all")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [deletingItem, setDeletingItem] = useState<SubscriptionRecord | null>(null)
  const [formState, setFormState] = useState<SubscriptionForm | null>(null)

  const filteredSubscriptions = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return subscriptions.filter((subscription) => {
      const matchesQuery =
        normalizedQuery.length === 0 ||
        subscription.customer.toLowerCase().includes(normalizedQuery)

      const matchesPlan = planFilter === "all" || subscription.plan === planFilter
      const matchesStatus = statusFilter === "all" || subscription.status === statusFilter

      return matchesQuery && matchesPlan && matchesStatus
    })
  }, [subscriptions, query, planFilter, statusFilter])

  const planCounts = useMemo(() => {
    return {
      Basico: subscriptions.filter((subscription) => subscription.plan === "Basico").length,
      Pro: subscriptions.filter((subscription) => subscription.plan === "Pro").length,
      Enterprise: subscriptions.filter((subscription) => subscription.plan === "Enterprise").length,
    }
  }, [subscriptions])

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setIsLoading(false)
    }, 650)

    return () => window.clearTimeout(timeout)
  }, [])

  function openEditDialog(item: SubscriptionRecord) {
    setEditingId(item.id)
    setFormState({
      plan: item.plan,
      status: item.status,
      seats: item.seats,
    })
  }

  function closeEditDialog() {
    setEditingId(null)
    setFormState(null)
  }

  function saveChanges() {
    if (!editingId || !formState) return

    setSubscriptions((current) =>
      current.map((item) => {
        if (item.id !== editingId) return item

        return {
          ...item,
          ...formState,
          amount:
            formState.plan === "Enterprise" ? 199 : formState.plan === "Pro" ? 49 : 19,
        }
      })
    )

    toast.success("Suscripcion actualizada")
    closeEditDialog()
  }

  function cancelSubscription() {
    if (!deletingItem) return

    setSubscriptions((current) =>
      current.map((item) =>
        item.id === deletingItem.id ? { ...item, status: "Canceled", nextBilling: "-" } : item
      )
    )

    toast.success(`Suscripcion de ${deletingItem.customer} cancelada`)
    setDeletingItem(null)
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
          <h1 className="text-2xl font-semibold tracking-tight">Suscripciones</h1>
          <p className="text-sm text-muted-foreground">
            Gestion de planes Basico, Pro y Enterprise con datos mock
          </p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <CreditCardIcon className="size-3" />
          {subscriptions.length} cuentas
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
          title="No se pudo cargar el modulo de suscripciones"
          description="Ocurrio un fallo temporal al obtener la lista mock."
          icon={<AlertTriangleIcon className="size-5" />}
          onAction={retryLoad}
        />
      ) : null}

      {!hasError && isLoading ? (
        <Card>
          <CardHeader>
            <CardTitle>Cargando suscripciones</CardTitle>
          </CardHeader>
          <CardContent>
            <TableSkeleton columns={7} />
          </CardContent>
        </Card>
      ) : null}

      {!hasError && !isLoading ? (
        <>

      <section className="grid gap-4 sm:grid-cols-3">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Basico</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{planCounts.Basico}</p>
            <p className="text-xs text-muted-foreground">$19 / mes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Pro</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{planCounts.Pro}</p>
            <p className="text-xs text-muted-foreground">$49 / mes</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm text-muted-foreground">Enterprise</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-semibold">{planCounts.Enterprise}</p>
            <p className="text-xs text-muted-foreground">$199 / mes</p>
          </CardContent>
        </Card>
      </section>

      <Card>
        <CardHeader className="gap-3">
          <CardTitle>Listado de suscripciones</CardTitle>
          <div className="grid gap-3 md:grid-cols-[1fr_180px_180px]">
            <div className="relative">
              <SearchIcon className="pointer-events-none absolute top-2.5 left-2.5 size-4 text-muted-foreground" />
              <Input
                placeholder="Buscar cliente"
                className="pl-8"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </div>

            <Select
              value={planFilter}
              onValueChange={(value) => setPlanFilter(value as "all" | PlanType)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Plan" />
              </SelectTrigger>
              <SelectContent>
                {planOptions.map((plan) => (
                  <SelectItem key={plan} value={plan}>
                    {plan === "all" ? "Todos los planes" : plan}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select
              value={statusFilter}
              onValueChange={(value) => setStatusFilter(value as "all" | SubscriptionStatus)}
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
                <TableHead>Cliente</TableHead>
                <TableHead>Plan</TableHead>
                <TableHead>Estado</TableHead>
                <TableHead>Asientos</TableHead>
                <TableHead>Facturacion</TableHead>
                <TableHead>Proximo cobro</TableHead>
                <TableHead className="text-right">Acciones</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSubscriptions.map((subscription) => (
                <TableRow key={subscription.id}>
                  <TableCell className="font-medium">{subscription.customer}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{subscription.plan}</Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant={statusBadgeVariant(subscription.status)}>
                      {subscription.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{subscription.seats}</TableCell>
                  <TableCell>
                    {subscription.cycle} - ${subscription.amount}
                  </TableCell>
                  <TableCell>{subscription.nextBilling}</TableCell>
                  <TableCell className="text-right">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm" aria-label="Acciones">
                          <MoreHorizontalIcon className="size-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-44">
                        <DropdownMenuItem onClick={() => openEditDialog(subscription)}>
                          <PencilIcon className="size-4" />
                          Editar
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => setDeletingItem(subscription)}
                        >
                          <Trash2Icon className="size-4" />
                          Cancelar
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

      {filteredSubscriptions.length === 0 ? (
        <EmptyState
          title="Sin suscripciones coincidentes"
          description="Prueba limpiar filtros o buscar otro cliente."
          actionLabel="Restablecer filtros"
          onAction={() => {
            setQuery("")
            setPlanFilter("all")
            setStatusFilter("all")
          }}
        />
      ) : null}

      </>
      ) : null}

      <Dialog open={Boolean(editingId && formState)} onOpenChange={(open) => !open && closeEditDialog()}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar suscripcion</DialogTitle>
            <DialogDescription>
              Ajusta plan, estado y cantidad de asientos.
            </DialogDescription>
          </DialogHeader>

          {formState && (
            <div className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-2">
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
                      <SelectItem value="Basico">Basico</SelectItem>
                      <SelectItem value="Pro">Pro</SelectItem>
                      <SelectItem value="Enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label>Estado</Label>
                  <Select
                    value={formState.status}
                    onValueChange={(value) =>
                      setFormState((current) =>
                        current ? { ...current, status: value as SubscriptionStatus } : current
                      )
                    }
                  >
                    <SelectTrigger className="w-full">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Active">Active</SelectItem>
                      <SelectItem value="Trial">Trial</SelectItem>
                      <SelectItem value="PastDue">PastDue</SelectItem>
                      <SelectItem value="Canceled">Canceled</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="seats">Asientos</Label>
                <Input
                  id="seats"
                  type="number"
                  min={1}
                  value={formState.seats}
                  onChange={(event) =>
                    setFormState((current) =>
                      current
                        ? {
                            ...current,
                            seats: Math.max(1, Number(event.target.value || 1)),
                          }
                        : current
                    )
                  }
                />
              </div>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={closeEditDialog}>
              Cancelar
            </Button>
            <Button onClick={saveChanges}>Guardar cambios</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={Boolean(deletingItem)} onOpenChange={(open) => !open && setDeletingItem(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Cancelar suscripcion</AlertDialogTitle>
            <AlertDialogDescription>
              Se marcara la suscripcion como cancelada y se quitara el proximo cobro.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setDeletingItem(null)}>Volver</AlertDialogCancel>
            <AlertDialogAction variant="destructive" onClick={cancelSubscription}>
              Confirmar cancelacion
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
