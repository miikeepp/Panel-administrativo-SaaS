"use client"

import { Area, AreaChart, CartesianGrid, XAxis } from "recharts"

import { MetricCard } from "@/components/metric-card"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { dashboardMetrics, revenueSeries } from "@/lib/mock-data"

const chartConfig = {
  revenue: {
    label: "Ingresos",
    color: "var(--color-chart-2)",
  },
  newUsers: {
    label: "Nuevos usuarios",
    color: "var(--color-chart-4)",
  },
} satisfies ChartConfig

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
          <p className="text-sm text-muted-foreground">
            Vista general de la plataforma con datos mock
          </p>
        </div>
        <Badge variant="outline">Actualizado hoy</Badge>
      </div>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {dashboardMetrics.map((metric) => (
          <MetricCard key={metric.id} metric={metric} />
        ))}
      </section>

      <section className="grid gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Ingresos y crecimiento</CardTitle>
            <CardDescription>
              Evolucion de ingresos y nuevos usuarios por mes
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-[280px] w-full">
              <AreaChart data={revenueSeries} margin={{ left: 8, right: 8 }}>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
                <ChartLegend content={<ChartLegendContent />} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="var(--color-revenue)"
                  fill="var(--color-revenue)"
                  fillOpacity={0.12}
                  strokeWidth={2}
                />
                <Area
                  type="monotone"
                  dataKey="newUsers"
                  stroke="var(--color-newUsers)"
                  fill="var(--color-newUsers)"
                  fillOpacity={0.06}
                  strokeWidth={2}
                />
              </AreaChart>
            </ChartContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Ultimos movimientos</CardTitle>
            <CardDescription>Actividad reciente de cuentas</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Usuario</TableHead>
                  <TableHead>Plan</TableHead>
                  <TableHead className="text-right">MRR</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                <TableRow>
                  <TableCell>Laura M.</TableCell>
                  <TableCell>Pro</TableCell>
                  <TableCell className="text-right">$49</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Marco R.</TableCell>
                  <TableCell>Basico</TableCell>
                  <TableCell className="text-right">$19</TableCell>
                </TableRow>
                <TableRow>
                  <TableCell>Ana V.</TableCell>
                  <TableCell>Enterprise</TableCell>
                  <TableCell className="text-right">$199</TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
