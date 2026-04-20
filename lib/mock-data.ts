export type Metric = {
  id: string
  label: string
  value: string
  delta: string
}

export type RevenuePoint = {
  month: string
  revenue: number
  newUsers: number
}

export type NavItem = {
  title: string
  href: string
}

export type UserRole = "Admin" | "Instructor" | "Student"
export type UserStatus = "Active" | "Invited" | "Suspended"
export type PlanType = "Basico" | "Pro" | "Enterprise"

export type UserRecord = {
  id: string
  name: string
  email: string
  role: UserRole
  status: UserStatus
  plan: PlanType
  lastActive: string
}

export type SubscriptionStatus = "Active" | "Trial" | "PastDue" | "Canceled"
export type BillingCycle = "Monthly" | "Yearly"

export type SubscriptionRecord = {
  id: string
  customer: string
  plan: PlanType
  status: SubscriptionStatus
  cycle: BillingCycle
  seats: number
  amount: number
  nextBilling: string
}

export type EngagementPoint = {
  month: string
  completionRate: number
  avgSessionMinutes: number
}

export type ConversionPoint = {
  source: string
  leads: number
  paid: number
}

export type PlanDistribution = {
  plan: PlanType
  customers: number
}

export const adminNavItems: NavItem[] = [
  { title: "Dashboard", href: "/dashboard" },
  { title: "Usuarios", href: "/usuarios" },
  { title: "Suscripciones", href: "/suscripciones" },
  { title: "Reportes", href: "/reportes" },
  { title: "Configuracion", href: "/configuracion" },
]

export const dashboardMetrics: Metric[] = [
  { id: "mrr", label: "MRR", value: "$24,980", delta: "+12.4%" },
  { id: "clientes", label: "Clientes activos", value: "1,284", delta: "+8.1%" },
  { id: "churn", label: "Churn mensual", value: "2.9%", delta: "-0.6%" },
  { id: "nuevos", label: "Nuevos usuarios", value: "324", delta: "+16.2%" },
]

export const revenueSeries: RevenuePoint[] = [
  { month: "Ene", revenue: 12400, newUsers: 120 },
  { month: "Feb", revenue: 13120, newUsers: 148 },
  { month: "Mar", revenue: 14560, newUsers: 174 },
  { month: "Abr", revenue: 15980, newUsers: 192 },
  { month: "May", revenue: 17200, newUsers: 214 },
  { month: "Jun", revenue: 18940, newUsers: 236 },
]

export const usersSeed: UserRecord[] = [
  {
    id: "usr_01",
    name: "Laura Mendez",
    email: "laura@academia.com",
    role: "Admin",
    status: "Active",
    plan: "Enterprise",
    lastActive: "Hoy, 09:14",
  },
  {
    id: "usr_02",
    name: "Marco Rios",
    email: "marco@academia.com",
    role: "Instructor",
    status: "Active",
    plan: "Pro",
    lastActive: "Hoy, 08:32",
  },
  {
    id: "usr_03",
    name: "Ana Valencia",
    email: "ana@academia.com",
    role: "Student",
    status: "Invited",
    plan: "Basico",
    lastActive: "Ayer",
  },
  {
    id: "usr_04",
    name: "Diego Pineda",
    email: "diego@academia.com",
    role: "Student",
    status: "Suspended",
    plan: "Basico",
    lastActive: "Hace 4 dias",
  },
  {
    id: "usr_05",
    name: "Camila Torres",
    email: "camila@academia.com",
    role: "Instructor",
    status: "Active",
    plan: "Pro",
    lastActive: "Hoy, 07:50",
  },
]

export const subscriptionsSeed: SubscriptionRecord[] = [
  {
    id: "sub_01",
    customer: "Academia Orion",
    plan: "Basico",
    status: "Trial",
    cycle: "Monthly",
    seats: 12,
    amount: 19,
    nextBilling: "2026-05-01",
  },
  {
    id: "sub_02",
    customer: "Campus Nova",
    plan: "Pro",
    status: "Active",
    cycle: "Monthly",
    seats: 34,
    amount: 49,
    nextBilling: "2026-05-04",
  },
  {
    id: "sub_03",
    customer: "Edu Prime",
    plan: "Enterprise",
    status: "Active",
    cycle: "Yearly",
    seats: 140,
    amount: 199,
    nextBilling: "2027-01-12",
  },
  {
    id: "sub_04",
    customer: "Aprende Plus",
    plan: "Pro",
    status: "PastDue",
    cycle: "Monthly",
    seats: 20,
    amount: 49,
    nextBilling: "2026-04-20",
  },
  {
    id: "sub_05",
    customer: "Aula Uno",
    plan: "Basico",
    status: "Canceled",
    cycle: "Monthly",
    seats: 8,
    amount: 19,
    nextBilling: "-",
  },
]

export const engagementSeries: EngagementPoint[] = [
  { month: "Ene", completionRate: 58, avgSessionMinutes: 24 },
  { month: "Feb", completionRate: 61, avgSessionMinutes: 26 },
  { month: "Mar", completionRate: 63, avgSessionMinutes: 29 },
  { month: "Abr", completionRate: 66, avgSessionMinutes: 31 },
  { month: "May", completionRate: 68, avgSessionMinutes: 30 },
  { month: "Jun", completionRate: 71, avgSessionMinutes: 34 },
]

export const conversionSeries: ConversionPoint[] = [
  { source: "Organico", leads: 420, paid: 88 },
  { source: "Ads", leads: 360, paid: 76 },
  { source: "Referidos", leads: 140, paid: 41 },
  { source: "Afiliados", leads: 120, paid: 27 },
]

export const planDistribution: PlanDistribution[] = [
  { plan: "Basico", customers: 46 },
  { plan: "Pro", customers: 33 },
  { plan: "Enterprise", customers: 12 },
]
