
export enum UserRole {
  RETAILER = 'RETAILER',
  RDC_STAFF = 'RDC_STAFF',
  LOGISTICS = 'LOGISTICS',
  HO_MANAGER = 'HO_MANAGER'
}

export interface User {
  id: string;
  name: string;
  role: UserRole;
  region: 'North' | 'South' | 'East' | 'West' | 'Central';
}

export interface Product {
  id: string;
  name: string;
  category: 'Packaged Foods' | 'Beverages' | 'Home Cleaning' | 'Personal Care';
  price: number;
  unit: string;
  image: string;
}

export interface InventoryItem {
  productId: string;
  rdc: string;
  quantity: number;
  lastUpdated: string;
}

export interface Order {
  id: string;
  retailerId: string;
  items: { productId: string; quantity: number }[];
  totalAmount: number;
  status: 'Pending' | 'Confirmed' | 'Shipped' | 'Delivered' | 'Cancelled';
  orderDate: string;
  estimatedDelivery: string;
  paymentStatus: 'Unpaid' | 'Paid';
}

export interface Delivery {
  id: string;
  orderId: string;
  driverName: string;
  vehicleId: string;
  status: 'Loading' | 'En Route' | 'Arrived' | 'Completed';
  currentLocation?: { lat: number; lng: number };
  route: string[];
}
