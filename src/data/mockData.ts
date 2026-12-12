// src/data/mockData.ts

export type RoomStatus = 'Occupied' | 'Available' | 'Maintenance' | 'Reserved';

export interface Room {
  id: string;
  number: string;
  type: 'Standard' | 'Deluxe' | 'Premium';
  floor: number;
  price: number;
  status: RoomStatus;
  tenantId: string | null;
  amenities: string[];
  description: string;
  availableDate: string | null;
}

export const ROOMS: Room[] = [
  { id: 'r1', number: '101', type: 'Standard', floor: 1, price: 4500, status: 'Occupied', tenantId: 't1', amenities: ['Bed', 'Desk', 'CR'], description: 'Ground floor corner unit with window.', availableDate: null },
  { id: 'r2', number: '102', type: 'Standard', floor: 1, price: 4500, status: 'Occupied', tenantId: 't2', amenities: ['Bed', 'Desk', 'CR'], description: 'Ground floor near entrance.', availableDate: null },
  { id: 'r3', number: '103', type: 'Deluxe', floor: 1, price: 6000, status: 'Occupied', tenantId: 't3', amenities: ['Bed', 'Desk', 'CR', 'Aircon'], description: 'Ground floor with private T&B.', availableDate: null },
  { id: 'r4', number: '104', type: 'Standard', floor: 1, price: 4500, status: 'Available', tenantId: null, amenities: ['Bed', 'Desk', 'CR'], description: 'Ground floor, recently vacated.', availableDate: '2026-11-15' },
  { id: 'r5', number: '105', type: 'Standard', floor: 1, price: 4500, status: 'Occupied', tenantId: 't4', amenities: ['Bed', 'Desk', 'CR'], description: 'Ground floor quiet side.', availableDate: null },
  { id: 'r6', number: '201', type: 'Deluxe', floor: 2, price: 6000, status: 'Occupied', tenantId: 't5', amenities: ['Bed', 'Desk', 'CR', 'Aircon'], description: 'Second floor spacious.', availableDate: null },
  { id: 'r7', number: '202', type: 'Standard', floor: 2, price: 4500, status: 'Occupied', tenantId: 't6', amenities: ['Bed', 'Desk', 'CR'], description: 'Second floor with balcony.', availableDate: null },
  { id: 'r8', number: '203', type: 'Standard', floor: 2, price: 4500, status: 'Maintenance', tenantId: null, amenities: ['Bed', 'Desk', 'CR'], description: 'Under plumbing repair.', availableDate: '2026-12-05' },
  { id: 'r9', number: '204', type: 'Deluxe', floor: 2, price: 6000, status: 'Occupied', tenantId: 't7', amenities: ['Bed', 'Desk', 'CR', 'Aircon'], description: 'Second floor corner.', availableDate: null },
  { id: 'r10', number: '205', type: 'Standard', floor: 2, price: 4500, status: 'Reserved', tenantId: null, amenities: ['Bed', 'Desk', 'CR'], description: 'Reserved for approved applicant.', availableDate: null },
  { id: 'r11', number: '301', type: 'Premium', floor: 3, price: 7500, status: 'Occupied', tenantId: 't8', amenities: ['Bed', 'Desk', 'CR', 'Aircon', 'Fan'], description: 'Third floor panoramic.', availableDate: null },
  { id: 'r12', number: '302', type: 'Premium', floor: 3, price: 7500, status: 'Occupied', tenantId: 't9', amenities: ['Bed', 'Desk', 'CR', 'Aircon', 'Fan'], description: 'Third floor studio type.', availableDate: null },
  { id: 'r13', number: '303', type: 'Standard', floor: 3, price: 4500, status: 'Available', tenantId: null, amenities: ['Bed', 'Desk', 'CR'], description: 'Third floor recently vacated.', availableDate: '2026-11-20' },
  { id: 'r14', number: '304', type: 'Deluxe', floor: 3, price: 6000, status: 'Occupied', tenantId: 't10', amenities: ['Bed', 'Desk', 'CR', 'Aircon'], description: 'Third floor near stairs.', availableDate: null },
  { id: 'r15', number: '305', type: 'Standard', floor: 3, price: 4500, status: 'Occupied', tenantId: 't11', amenities: ['Bed', 'Desk', 'CR'], description: 'Third floor end unit.', availableDate: null },
];

// Idagdag mo ito sa baba ng ROOMS array sa src/data/mockData.ts

export interface Tenant {
  id: string;
  name: string;
  phone: string;
  email: string;
  roomId: string;
  moveInDate: string;
  status: 'Active' | 'Overdue' | 'Pending';
  balance: number;
}

export const TENANTS: Tenant[] = [
  { id: 't1', name: 'Maria Santos', phone: '09171234567', email: 'maria.s@mail.com', roomId: 'r1', moveInDate: '2025-06-01', status: 'Active', balance: 0 },
  { id: 't2', name: 'Juan Dela Cruz', phone: '09182345678', email: 'juan.dc@mail.com', roomId: 'r2', moveInDate: '2025-07-15', status: 'Overdue', balance: 4500 },
  { id: 't3', name: 'Rosa Garcia', phone: '09193456789', email: 'rosa.g@mail.com', roomId: 'r3', moveInDate: '2025-03-10', status: 'Active', balance: 0 },
  { id: 't4', name: 'Carlos Reyes', phone: '09204567890', email: 'carlos.r@mail.com', roomId: 'r5', moveInDate: '2025-09-01', status: 'Active', balance: 0 },
  { id: 't5', name: 'Ana Mendoza', phone: '09215678901', email: 'ana.m@mail.com', roomId: 'r6', moveInDate: '2025-01-20', status: 'Active', balance: 0 },
  { id: 't6', name: 'Miguel Torres', phone: '09226789012', email: 'miguel.t@mail.com', roomId: 'r7', moveInDate: '2025-08-05', status: 'Pending', balance: 2250 },
  { id: 't7', name: 'Elena Villanueva', phone: '09237890123', email: 'elena.v@mail.com', roomId: 'r9', moveInDate: '2025-04-12', status: 'Active', balance: 0 },
  { id: 't8', name: 'Roberto Cruz', phone: '09248901234', email: 'roberto.c@mail.com', roomId: 'r11', moveInDate: '2024-11-01', status: 'Active', balance: 0 },
  { id: 't9', name: 'Patricia Lim', phone: '09259012345', email: 'patricia.l@mail.com', roomId: 'r12', moveInDate: '2025-02-14', status: 'Active', balance: 0 },
  { id: 't10', name: 'Antonio Ramos', phone: '09260123456', email: 'antonio.r@mail.com', roomId: 'r14', moveInDate: '2025-05-20', status: 'Active', balance: 0 },
  { id: 't11', name: 'Sofia Aquino', phone: '09271234567', email: 'sofia.a@mail.com', roomId: 'r15', moveInDate: '2025-10-01', status: 'Active', balance: 0 },
];

// Helper para sa formatting ng pera
export const formatCurrency = (amount: number) => {
  return '₱' + amount.toLocaleString('en-PH');
};