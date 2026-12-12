import { ROOMS, type Room } from './mockData'

export type { Room }

const ROOMS_KEY = 'abhms-rooms'
const TENANTS_KEY = 'abhms-tenants'

export function loadRooms(): Room[] {
  try {
    const raw = localStorage.getItem(ROOMS_KEY)
    return raw ? JSON.parse(raw) : ROOMS
  } catch {
    return ROOMS
  }
}

export function saveRooms(rooms: Room[]) {
  localStorage.setItem(ROOMS_KEY, JSON.stringify(rooms))
}

export type Tenant = {
  id: string
  name: string
  phone: string
  email: string
  roomId: string
  moveInDate: string
  status: 'Active' | 'Overdue' | 'Pending'
  balance: number
}

export const SEED_TENANTS: Tenant[] = [
  { id: 't1', name: 'Maria Santos', phone: '09171234567', email: 'maria.s@mail.com', roomId: 'r1', moveInDate: '2025-06-01', status: 'Active', balance: 0 },
  { id: 't2', name: 'Juan Dela Cruz', phone: '09182345678', email: 'juan.dc@mail.com', roomId: 'r2', moveInDate: '2025-07-15', status: 'Overdue', balance: 4500 },
  { id: 't3', name: 'Rosa Garcia', phone: '09193456789', email: 'rosa.g@mail.com', roomId: 'r3', moveInDate: '2025-03-10', status: 'Active', balance: 0 },
  { id: 't4', name: 'Carlos Reyes', phone: '09204567890', email: 'carlos.r@mail.com', roomId: 'r5', moveInDate: '2025-09-01', status: 'Active', balance: 0 },
  { id: 't5', name: 'Ana Mendoza', phone: '09215678901', email: 'ana.m@mail.com', roomId: 'r6', moveInDate: '2025-01-20', status: 'Active', balance: 0 },
]

export function loadTenants(): Tenant[] {
  try {
    const raw = localStorage.getItem(TENANTS_KEY)
    return raw ? JSON.parse(raw) : SEED_TENANTS
  } catch {
    return SEED_TENANTS
  }
}

export function saveTenants(tenants: Tenant[]) {
  localStorage.setItem(TENANTS_KEY, JSON.stringify(tenants))
}