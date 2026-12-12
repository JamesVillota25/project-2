export type MaintenanceStatus = 'Open' | 'In progress' | 'Resolved'
export type MaintenancePriority = 'Low' | 'Normal' | 'Urgent'

export interface MaintenanceRequest {
  id: string
  tenantName: string
  roomNumber: string
  category: string
  priority: MaintenancePriority
  description: string
  status: MaintenanceStatus
  createdAt: string
  updatedAt: string | null
}

const KEY = 'abhms-maintenance'

const SEED: MaintenanceRequest[] = [
  {
    id: 'm1',
    tenantName: 'Juan Dela Cruz',
    roomNumber: '102',
    category: 'Plumbing',
    priority: 'Urgent',
    description: 'Leaking faucet in the bathroom. Water drips continuously even when closed.',
    status: 'Open',
    createdAt: '2026-12-10',
    updatedAt: null,
  },
  {
    id: 'm2',
    tenantName: 'Juan Dela Cruz',
    roomNumber: '102',
    category: 'Electrical',
    priority: 'Normal',
    description: 'One outlet near the desk is not working.',
    status: 'In progress',
    createdAt: '2026-12-04',
    updatedAt: '2026-12-06',
  },
  {
    id: 'm3',
    tenantName: 'Maria Santos',
    roomNumber: '101',
    category: 'Furniture',
    priority: 'Low',
    description: 'Desk chair is wobbly and needs tightening.',
    status: 'Resolved',
    createdAt: '2026-11-22',
    updatedAt: '2026-11-25',
  },
]

export function loadRequests(): MaintenanceRequest[] {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) return JSON.parse(raw) as MaintenanceRequest[]
  } catch {
    /* fall through to seed */
  }
  return SEED
}

export function saveRequests(requests: MaintenanceRequest[]) {
  localStorage.setItem(KEY, JSON.stringify(requests))
}

export const CATEGORIES = ['Plumbing', 'Electrical', 'Furniture', 'Aircon', 'Pest control', 'Other']

export const LEASE = {
  contractNo: 'ABHMS-2025-0102',
  tenantName: 'Juan Dela Cruz',
  roomNumber: '102',
  roomType: 'Standard',
  floor: 1,
  monthlyRent: 4500,
  deposit: 4500,
  startDate: '2025-07-15',
  endDate: '2027-07-15',
  dueDay: 15,
  status: 'Active',
  terms: [
    'Rent is due every 15th of the month. A grace period of five (5) days applies before a late fee is charged.',
    'One (1) month security deposit is held for the duration of the lease and is refundable upon move-out, less any damages or unpaid balances.',
    'Utilities (electricity and water) are billed separately based on actual sub-meter consumption.',
    'Subletting or transferring the unit to another person is not permitted without written consent from the owner.',
    'Quiet hours are observed from 10:00 PM to 6:00 AM. Visitors must be logged at the front desk.',
    'Either party may terminate this agreement with thirty (30) days written notice.',
  ],
}

export function peso(n: number) {
  return '₱' + n.toLocaleString('en-PH')
}

export function prettyDate(iso: string) {
  return new Date(iso).toLocaleDateString('en-PH', { year: 'numeric', month: 'short', day: 'numeric' })
}