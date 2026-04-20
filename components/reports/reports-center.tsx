"use client"

import { useEffect, useState } from "react"
import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, XAxis } from "recharts"
import { AlertTriangleIcon, BarChart3Icon } from "lucide-react"

import {
  conversionSeries,
  engagementSeries,
  planDistribution,
  revenueSeries,
} from "@/lib/mock-data"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { EmptyState } from "@/components/ui/empty-state"
import { ErrorState } from "@/components/ui/error-state"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

const revenueConfig = {
  revenue: {
    label: "Ingresos",
    color: "var(--color-chart-2)",
  },
  newUsers: {
    label: "Nuevos usuarios",
    color: "var(--color-chart-4)",
  },
} satisfies ChartConfig

const engagementConfig = {
  completionRate: {
    label: "Finalizacion (%)",
    color: "var(--color-chart-3)",
  },
  avgSessionMinutes: {
    label: "Sesion media (min)",
    color: "var(--color-chart-5)",
  },
} satisfies ChartConfig

const conversionConfig = {
  leads: {
    label: "Leads",
    color: "var(--color-chart-4)",
  },
  paid: {
    label: "Pagos",
    color: "var(--color-chart-2)",
  },
  customers: {
    label: "Clientes",
    color: "var(--color-chart-3)",
  },
} satisfies ChartConfig

export function ReportsCenter() {
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setIsLoading(false)
    }, 700)

    return () => window.clearTimeout(timeout)
  }, [])

  function retryLoad() {
    setHasError(false)
    setIsLoading(true)

    window.setTimeout(() => {
      setIsLoading(false)
    }, 550)
  }

  const hasData =
    revenueSeries.length > 0 &&
    engagementSeries.length > 0 &&
    conversionSeries.length > 0 &&
    planDistribution.length > 0

  return (
    <div className="page-enter space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Reportes</h1>
          <p className="text-sm text-muted-foreground">
            Analitica mock segmentada por ingresos, engagement y conversion
          </p>
        </div>
        <Badge variant="secondary" className="gap-1">
          <BarChart3Icon className="size-3" />
          Actualizacion diaria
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
          title="No se pudieron cargar los reportes"
          description="Intenta nuevamente para recuperar la analitica mock."
          icon={<AlertTriangleIcon className="size-5" />}
          onAction={retryLoad}
        />
      ) : null}

      {!hasError && isLoading ? (
        <Card>
          <CardHeader>
            <CardTitle>Cargando reportes</CardTitle>
            <CardDescription>Preparando visualizaciones del periodo actual</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[320px] animate-pulse rounded-lg bg-muted" />
          </CardContent>
        </Card>
      ) : null}

      {!hasError && !isLoading && !hasData ? (
        <EmptyState
          title="Sin datos de reportes"
          description="No hay informacion disponible para el rango seleccionado."
          actionLabel="Reintentar"
          onAction={retryLoad}
        />
      ) : null}

      {!hasError && !isLoading && hasData ? (

      <Tabs defaultValue="ingresos" className="space-y-4">
        <TabsList>
          <TabsTrigger value="ingresos">Ingresos</TabsTrigger>
          <TabsTrigger value="engagement">Engagement</TabsTrigger>
          <TabsTrigger value="conversion">Conversion</TabsTrigger>
        </TabsList>

        <TabsContent value="ingresos" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Ingreso mensual y adquisicion</CardTitle>
              <CardDescription>
                Evolucion de facturacion y nuevos usuarios por mes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={revenueConfig} className="h-[320px] w-full">
                <LineChart data={revenueSeries} margin={{ left: 8, right: 8 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                  <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="var(--color-revenue)"
                    strokeWidth={2}
                    dot={false}
                  />
                  <Line
                    type="monotone"
                    dataKey="newUsers"
                    stroke="var(--color-newUsers)"
                    strokeWidth={2}
                    dot={false}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="engagement" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Participacion de estudiantes</CardTitle>
              <CardDescription>
                Tasa de finalizacion y duracion media de sesion
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={engagementConfig} className="h-[320px] w-full">
                <BarChart data={engagementSeries} margin={{ left: 8, right: 8 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="month" tickLine={false} axisLine={false} tickMargin={8} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar dataKey="completionRate" fill="var(--color-completionRate)" radius={6} />
                  <Bar dataKey="avgSessionMinutes" fill="var(--color-avgSessionMinutes)" radius={6} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="conversion" className="grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Embudo por canal</CardTitle>
              <CardDescription>
                Leads captados vs conversion a pago por origen
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={conversionConfig} className="h-[320px] w-full">
                <BarChart data={conversionSeries} margin={{ left: 8, right: 8 }}>
                  <CartesianGrid vertical={false} />
                  <XAxis dataKey="source" tickLine={false} axisLine={false} tickMargin={8} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <ChartLegend content={<ChartLegendContent />} />
                  <Bar dataKey="leads" fill="var(--color-leads)" radius={6} />
                  <Bar dataKey="paid" fill="var(--color-paid)" radius={6} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Distribucion de planes</CardTitle>
              <CardDescription>Composicion actual de clientes</CardDescription>
            </CardHeader>
            <CardContent>
              <ChartContainer config={conversionConfig} className="h-[320px] w-full">
                <PieChart>
                  <Pie
                    data={planDistribution}
                    dataKey="customers"
                    nameKey="plan"
                    innerRadius={55}
                    outerRadius={88}
                  />
                  <ChartTooltip content={<ChartTooltipContent hideIndicator />} />
                  <ChartLegend content={<ChartLegendContent nameKey="plan" />} />
                </PieChart>
              </ChartContainer>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      ) : null}
    </div>
  )
}
