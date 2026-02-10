
import React from 'react';
import { ShoppingCart, Package, Truck, FileText, BarChart3, Users, Settings } from 'lucide-react';
import { UserRole, Product } from './types';

export const NAVIGATION_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: <BarChart3 className="w-5 h-5" />, roles: [UserRole.HO_MANAGER, UserRole.RDC_STAFF] },
  { id: 'orders', label: 'Order Portal', icon: <ShoppingCart className="w-5 h-5" />, roles: [UserRole.RETAILER, UserRole.HO_MANAGER, UserRole.RDC_STAFF] },
  { id: 'inventory', label: 'Inventory', icon: <Package className="w-5 h-5" />, roles: [UserRole.RDC_STAFF, UserRole.HO_MANAGER] },
  { id: 'logistics', label: 'Logistics', icon: <Truck className="w-5 h-5" />, roles: [UserRole.LOGISTICS, UserRole.HO_MANAGER, UserRole.RDC_STAFF] },
  { id: 'billing', label: 'Billing & Payments', icon: <FileText className="w-5 h-5" />, roles: [UserRole.RETAILER, UserRole.HO_MANAGER, UserRole.RDC_STAFF] },
  { id: 'admin', label: 'User Admin', icon: <Users className="w-5 h-5" />, roles: [UserRole.HO_MANAGER] },
];

export const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', name: 'Island Pure Bottled Water (500ml)', category: 'Beverages', price: 0.50, unit: 'Bottle', image: 'https://picsum.photos/seed/water/200/200' },
  { id: 'p2', name: 'Crispy Rice Crackers (Pack)', category: 'Packaged Foods', price: 2.20, unit: 'Pack', image: 'https://picsum.photos/seed/rice/200/200' },
  { id: 'p3', name: 'UltraClean Dishwash Liquid', category: 'Home Cleaning', price: 4.50, unit: 'Bottle', image: 'https://picsum.photos/seed/clean/200/200' },
  { id: 'p4', name: 'Silky Touch Shampoo (250ml)', category: 'Personal Care', price: 6.75, unit: 'Bottle', image: 'https://picsum.photos/seed/shampoo/200/200' },
  { id: 'p5', name: 'Mountain Blend Ground Coffee', category: 'Beverages', price: 12.00, unit: 'Canister', image: 'https://picsum.photos/seed/coffee/200/200' },
  { id: 'p6', name: 'Morning Glow Cereal', category: 'Packaged Foods', price: 5.50, unit: 'Box', image: 'https://picsum.photos/seed/cereal/200/200' },
];

export const RDCs = ['North', 'South', 'East', 'West', 'Central'];
