import type { SupplierProduct, SupplierOrderResult } from "@omni-drop/shared-types";

export interface SupplierAdapter {
  readonly name: string;
  fetchProducts(): Promise<SupplierProduct[]>;
  createOrder(items: OrderItem[]): Promise<SupplierOrderResult>;
}

export interface OrderItem {
  supplierSku: string;
  quantity: number;
}

export interface SupplierAdapterConfig {
  apiUrl: string;
  apiKey?: string;
}