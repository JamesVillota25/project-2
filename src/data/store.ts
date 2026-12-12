import { useSyncExternalStore } from 'react'
import { ROOMS, TENANTS } from './mockData'

export type RoomStatus = 'Occupied' | 'Available' | 'Maintenance' | 'Reserved'
export type TenantStatus = 'Active' | 'Overdue' | 'Pending'
export type PaymentStatus = 'Paid' | 'Due' | 'Overdue'
export type ApplicationStatus = 'Pending' | 'Approved' | 'Rejected'
export type MaintenanceStatus = 'Open' | 'In progress' | 'Resolved'
export type MaintenancePriority = 'Low' | 'Normal' | 'Urgent'

export interface Room {
  id: string
  number: string
  type: 'Standard' | 'Deluxe' | 'Premium'
  floor: number
  price: number
  status: RoomStatus
  tenantId: string | null
  amenities: string[]
  description: string
  availableDate: string | null
}

export interface Tenant {
  id: string
  name: string
  phone: string
  email: string
  roomId: string
  moveInDate: string
  status: TenantStatus
  balance: number
}

export interface Payment {
  id: string
  tenantId: string
  tenantName: string
  roomNumber: string
  period: string
  amount: number
  dueDate: string
  paidDate: string | null
  method: string | null
  status: PaymentStatus
}

export interface Application {
  id: string
  name: string
  email: string
  phone: string
  roomId: string
  moveInDate: string
  occupants: number
  message: string
  status: ApplicationStatus
  submittedAt: string
  decidedAt: string | null
  note: string | null
}

export interface MaintenanceRequest {
  id: string
  tenantId: string
  tenantName: string
  roomNumber: string
  category: string
  priority: MaintenancePriority
  description: string
  status: MaintenanceStatus
  createdAt: string
  updatedAt: string | null
}

interface StoreState {
  rooms: Room[]
  tenants: Tenant[]
  payments: Payment[]
  applications: Application[]
  maintenance: MaintenanceRequest[]
}

const KEY = 'abhms-store-v1'
const LINK_KEY = 'abhms-tenant-link'
export const CATEGORIES = ['Plumbing', 'Electrical', 'Furniture', 'Aircon', 'Pest control', 'Other']

const today = () => new Date().toISOString().slice(0, 10)

function readLegacy<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    if (raw) return JSON.parse(raw) as T
  } catch {
    /* ignore malformed legacy data */
  }
  return fallback
}

function seedPayments(tenants: Tenant[], rooms: Room[]): Payment[] {
  const rows: Payment[] = []
  const periods = [
    { period: 'October 2026', dueDate: '2026-10-15', paidDate: '2026-10-14' },
    { period: 'November 2026', dueDate: '2026-11-15', paidDate: '2026-11-12' },
    { period: 'December 2026', dueDate: '2026-12-15', paidDate: '2026-12-11' },
  ]
  tenants.forEach((tenant) => {
    const room = rooms.find((item) => item.id === tenant.roomId)
    const amount = room?.price ?? 4500
    periods.forEach((period, index) => {
      const isCurrent = index === periods.length - 1
      const unpaid = isCurrent && tenant.balance > 0
      rows.push({
        id: `pay-${tenant.id}-${index}`,
        tenantId: tenant.id,
        tenantName: tenant.name,
        roomNumber: room?.number ?? '—',
        period: period.period,
        amount: isCurrent && tenant.balance > 0 ? tenant.balance : amount,
        dueDate: period.dueDate,
        paidDate: unpaid ? null : period.paidDate,
        method: unpaid ? null : index % 2 === 0 ? 'GCash' : 'Cash',
        status: unpaid ? (tenant.status === 'Overdue' ? 'Overdue' : 'Due') : 'Paid',
      })
    })
  })
  return rows
}

function seed(): StoreState {
  const rooms = readLegacy<Room[]>('abhms-rooms', ROOMS as Room[])
  const tenants = readLegacy<Tenant[]>('abhms-tenants', TENANTS as Tenant[])
  const legacyJobs = readLegacy<Omit<MaintenanceRequest, 'tenantId'>[]>('abhms-maintenance', [
    { id: 'm1', tenantName: 'Juan Dela Cruz', roomNumber: '102', category: 'Plumbing', priority: 'Urgent', description: 'Leaking faucet in the bathroom. Water drips continuously even when closed.', status: 'Open', createdAt: '2026-12-10', updatedAt: null },
    { id: 'm2', tenantName: 'Juan Dela Cruz', roomNumber: '102', category: 'Electrical', priority: 'Normal', description: 'One outlet near the desk is not working.', status: 'In progress', createdAt: '2026-12-04', updatedAt: '2026-12-06' },
    { id: 'm3', tenantName: 'Maria Santos', roomNumber: '101', category: 'Furniture', priority: 'Low', description: 'Desk chair is wobbly and needs tightening.', status: 'Resolved', createdAt: '2026-11-22', updatedAt: '2026-11-25' },
  ])
  const maintenance: MaintenanceRequest[] = legacyJobs.map((request) => ({
    ...request,
    tenantId: tenants.find((tenant) => tenant.name === request.tenantName)?.id ?? '',
  }))
  const applications: Application[] = [
    { id: 'a1', name: 'Diego Fernandez', email: 'diego.f@mail.com', phone: '09282345678', roomId: 'r4', moveInDate: '2026-12-20', occupants: 1, message: 'Working nearby, looking for a quiet ground-floor unit. Can move in before Christmas.', status: 'Pending', submittedAt: '2026-12-09', decidedAt: null, note: null },
    { id: 'a2', name: 'Grace Bautista', email: 'grace.b@mail.com', phone: '09293456789', roomId: 'r13', moveInDate: '2027-01-05', occupants: 2, message: 'Transferring from another boarding house with my sister. Prefer third floor.', status: 'Pending', submittedAt: '2026-12-10', decidedAt: null, note: null },
    { id: 'a3', name: 'Ramon Perez', email: 'ramon.p@mail.com', phone: '09304567890', roomId: 'r10', moveInDate: '2026-12-18', occupants: 1, message: 'Reserved unit follow-up. Already paid the reservation fee last week.', status: 'Pending', submittedAt: '2026-12-11', decidedAt: null, note: null },
    { id: 'a4', name: 'Liza Moreno', email: 'liza.m@mail.com', phone: '09315678901', roomId: 'r8', moveInDate: '2026-12-14', occupants: 1, message: 'Asked about the unit under repair. Will wait until plumbing is fixed.', status: 'Rejected', submittedAt: '2026-12-02', decidedAt: '2026-12-05', note: 'Unit still under maintenance until January.' },
  ]
  return { rooms, tenants, payments: seedPayments(tenants, rooms), applications, maintenance }
}

function normalize(store: StoreState): StoreState {
  const tenantById = new Map(store.tenants.map((tenant) => [tenant.id, tenant]))
  const roomById = new Map(store.rooms.map((room) => [room.id, room]))
  const payments = store.payments.map((payment) => {
    const tenant = tenantById.get(payment.tenantId)
    const room = tenant ? roomById.get(tenant.roomId) : undefined
    return { ...payment, tenantName: tenant?.name ?? payment.tenantName, roomNumber: room?.number ?? payment.roomNumber }
  })
  const unpaid = new Map<string, Payment[]>()
  payments.filter((payment) => payment.status !== 'Paid').forEach((payment) => {
    unpaid.set(payment.tenantId, [...(unpaid.get(payment.tenantId) ?? []), payment])
  })
  const tenants = store.tenants.map((tenant) => {
    const bills = unpaid.get(tenant.id) ?? []
    const balance = bills.reduce((sum, payment) => sum + payment.amount, 0)
    const status: TenantStatus = bills.some((payment) => payment.status === 'Overdue')
      ? 'Overdue'
      : bills.length > 0 ? 'Pending' : 'Active'
    return { ...tenant, balance, status }
  })
  const maintenance = store.maintenance.map((request) => {
    const tenant = tenantById.get(request.tenantId) ?? tenants.find((item) => item.name === request.tenantName)
    const room = tenant ? roomById.get(tenant.roomId) : undefined
    return {
      ...request,
      tenantId: tenant?.id ?? request.tenantId ?? '',
      tenantName: tenant?.name ?? request.tenantName,
      roomNumber: room?.number ?? request.roomNumber,
    }
  })
  return { ...store, tenants, payments, maintenance }
}

function load(): StoreState {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as StoreState
      if (parsed.rooms && parsed.tenants && parsed.payments && parsed.applications && parsed.maintenance) return normalize(parsed)
    }
  } catch {
    /* rebuild from seed */
  }
  const fresh = normalize(seed())
  localStorage.setItem(KEY, JSON.stringify(fresh))
  return fresh
}

let state: StoreState = load()
const listeners = new Set<() => void>()

function commit(next: StoreState) {
  state = normalize(next)
  localStorage.setItem(KEY, JSON.stringify(next))
  listeners.forEach((listener) => listener())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => { listeners.delete(listener) }
}

function getSnapshot() { return state }

export function useStore(): StoreState {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}

export function linkTenant(id: string) { localStorage.setItem(LINK_KEY, id) }
export function clearTenantLink() { localStorage.removeItem(LINK_KEY) }

export function resolveTenant(user: { name?: string; email?: string } | null, tenants: Tenant[]): Tenant | null {
  if (tenants.length === 0) return null
  const linked = localStorage.getItem(LINK_KEY)
  const byLink = linked ? tenants.find((tenant) => tenant.id === linked) : undefined
  if (byLink) return byLink
  const byEmail = user?.email ? tenants.find((tenant) => tenant.email.toLowerCase() === user.email?.toLowerCase()) : undefined
  if (byEmail) return byEmail
  const byName = user?.name ? tenants.find((tenant) => tenant.name.toLowerCase() === user.name?.toLowerCase()) : undefined
  if (byName) return byName
  return tenants.find((tenant) => tenant.id === 't2') ?? tenants[0]
}

export function addRoom(input: Omit<Room, 'id' | 'status' | 'tenantId' | 'availableDate'>) {
  const room: Room = { ...input, id: 'r' + Date.now(), status: 'Available', tenantId: null, availableDate: today() }
  commit({ ...state, rooms: [...state.rooms, room] })
}

export function updateRoom(id: string, patch: Partial<Omit<Room, 'id' | 'status' | 'tenantId'>>) {
  commit({ ...state, rooms: state.rooms.map((room) => (room.id === id ? { ...room, ...patch } : room)) })
}

export function setRoomStatus(id: string, status: RoomStatus) {
  commit({ ...state, rooms: state.rooms.map((room) => (room.id === id ? { ...room, status } : room)) })
}

export function deleteRoom(id: string) {
  commit({ ...state, rooms: state.rooms.filter((room) => room.id !== id) })
}

export function addTenant(input: Omit<Tenant, 'id' | 'status' | 'balance'>) {
  const tenant: Tenant = { ...input, id: 't' + Date.now(), status: 'Pending', balance: 0 }
  const room = state.rooms.find((item) => item.id === tenant.roomId)
  const rooms = state.rooms.map((item) => (item.id === tenant.roomId ? { ...item, status: 'Occupied' as RoomStatus, tenantId: tenant.id } : item))
  const payment: Payment = {
    id: 'pay-' + tenant.id,
    tenantId: tenant.id,
    tenantName: tenant.name,
    roomNumber: room?.number ?? '—',
    period: 'December 2026',
    amount: room?.price ?? 0,
    dueDate: '2026-12-15',
    paidDate: null,
    method: null,
    status: 'Due',
  }
  commit({ ...state, tenants: [...state.tenants, tenant], rooms, payments: [payment, ...state.payments] })
}

export function updateTenant(id: string, patch: { name: string; email: string; phone: string; roomId: string; moveInDate: string }) {
  const current = state.tenants.find((tenant) => tenant.id === id)
  if (!current) return
  const moved = patch.roomId !== current.roomId
  const rooms = moved
    ? state.rooms.map((room) => {
        if (room.id === current.roomId) return { ...room, status: 'Available' as RoomStatus, tenantId: null, availableDate: today() }
        if (room.id === patch.roomId) return { ...room, status: 'Occupied' as RoomStatus, tenantId: id }
        return room
      })
    : state.rooms
  commit({ ...state, tenants: state.tenants.map((tenant) => (tenant.id === id ? { ...tenant, ...patch } : tenant)), rooms })
}

export function updateTenantProfile(id: string, patch: { name: string; email: string; phone: string }) {
  commit({ ...state, tenants: state.tenants.map((tenant) => (tenant.id === id ? { ...tenant, ...patch } : tenant)) })
}

export function deleteTenant(id: string) {
  const tenant = state.tenants.find((item) => item.id === id)
  commit({
    ...state,
    tenants: state.tenants.filter((item) => item.id !== id),
    rooms: state.rooms.map((room) => (room.tenantId === id ? { ...room, status: 'Available' as RoomStatus, tenantId: null, availableDate: today() } : room)),
    payments: state.payments.filter((payment) => payment.tenantId !== id),
    applications: state.applications.map((application) => (application.name === tenant?.name && application.status === 'Approved' ? { ...application, status: 'Pending' as ApplicationStatus, decidedAt: null, note: null } : application)),
  })
}

export function markPaid(paymentId: string, method: string) {
  commit({
    ...state,
    payments: state.payments.map((payment) =>
      payment.id === paymentId
        ? { ...payment, status: 'Paid' as PaymentStatus, paidDate: today(), method }
        : payment
    ),
  })
}

export function addApplication(input: Omit<Application, 'id' | 'status' | 'submittedAt' | 'decidedAt' | 'note'>) {
  const application: Application = { ...input, id: 'a' + Date.now(), status: 'Pending', submittedAt: today(), decidedAt: null, note: null }
  commit({ ...state, applications: [application, ...state.applications] })
}

export function approveApplication(id: string, roomId: string) {
  const application = state.applications.find((item) => item.id === id)
  if (!application) return
  const room = state.rooms.find((item) => item.id === roomId)
  const tenant: Tenant = {
    id: 't' + Date.now(),
    name: application.name,
    email: application.email,
    phone: application.phone,
    roomId,
    moveInDate: application.moveInDate,
    status: 'Pending',
    balance: 0,
  }
  commit({
    ...state,
    applications: state.applications.map((item) => (item.id === id ? { ...item, status: 'Approved', decidedAt: today(), roomId, note: 'Approved and moved into the tenant directory.' } : item)),
    tenants: [...state.tenants, tenant],
    rooms: state.rooms.map((item) => (item.id === roomId ? { ...item, status: 'Occupied' as RoomStatus, tenantId: tenant.id } : item)),
    payments: [
      { id: 'pay-' + tenant.id, tenantId: tenant.id, tenantName: tenant.name, roomNumber: room?.number ?? '—', period: 'December 2026', amount: room?.price ?? 0, dueDate: '2026-12-15', paidDate: null, method: null, status: 'Due' },
      ...state.payments,
    ],
  })
}

export function rejectApplication(id: string, note: string) {
  commit({ ...state, applications: state.applications.map((application) => (application.id === id ? { ...application, status: 'Rejected', decidedAt: today(), note } : application)) })
}

export function addMaintenance(input: { tenantId: string; category: string; priority: MaintenancePriority; description: string }) {
  const tenant = state.tenants.find((item) => item.id === input.tenantId)
  const room = state.rooms.find((item) => item.id === tenant?.roomId)
  const request: MaintenanceRequest = {
    id: 'm' + Date.now(),
    tenantId: input.tenantId,
    tenantName: tenant?.name ?? 'Unknown tenant',
    roomNumber: room?.number ?? '—',
    category: input.category,
    priority: input.priority,
    description: input.description,
    status: 'Open',
    createdAt: today(),
    updatedAt: null,
  }
  commit({ ...state, maintenance: [request, ...state.maintenance] })
}

export function setMaintenanceStatus(id: string, status: MaintenanceStatus) {
  commit({ ...state, maintenance: state.maintenance.map((request) => (request.id === id ? { ...request, status, updatedAt: today() } : request)) })
}

export function peso(n: number) { return '₱' + n.toLocaleString('en-PH') }
export function prettyDate(iso: string | null) {
  if (!iso) return '—'
  return new Date(iso).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })
}
export function resetStore() {
  localStorage.removeItem(KEY)
  clearTenantLink()
  commit(seed())
}
