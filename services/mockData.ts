
import { User, UserRole, InventoryItem } from '../types';

export const mockUsers: User[] = [
  { id: '1', username: 'admin', fullName: 'System Administrator', role: UserRole.ADMIN, email: 'admin@nexus.com' },
  { id: '2', username: 'manager1', fullName: 'Warehouse Manager', role: UserRole.MANAGER, email: 'manager@nexus.com' },
  { id: '3', username: 'staff1', fullName: 'Staff Member', role: UserRole.STAFF, email: 'staff@nexus.com' },
];

export const mockInventory: InventoryItem[] = [
  { id: '1', sku: 'NX-1001', name: 'MacBook Pro 14', category: 'Electronics', quantity: 45, minStock: 10, unit: 'pcs', lastUpdated: '2024-05-15' },
  { id: '2', sku: 'NX-1002', name: 'Logitech MX Master 3', category: 'Accessories', quantity: 120, minStock: 25, unit: 'pcs', lastUpdated: '2024-05-14' },
  { id: '3', sku: 'NX-1003', name: 'Dell UltraSharp 27', category: 'Electronics', quantity: 8, minStock: 15, unit: 'pcs', lastUpdated: '2024-05-16' },
  { id: '4', sku: 'NX-1004', name: 'Keychron K2 V2', category: 'Accessories', quantity: 60, minStock: 20, unit: 'pcs', lastUpdated: '2024-05-10' },
  { id: '5', sku: 'NX-1005', name: 'Steelcase Gesture Chair', category: 'Furniture', quantity: 4, minStock: 5, unit: 'pcs', lastUpdated: '2024-05-12' },
];
