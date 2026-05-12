export interface SupplierProduct {
  supplierId: string;
  supplierSku: string;
  name: string;
  description?: string;
  price: number; // cents
  imageUrl?: string;
  inStock: boolean;
}

export interface SupplierOrderResult {
  orderId: string;
  status: "pending" | "confirmed" | "failed";
  message?: string;
}

export interface CatalogProduct {
  id: number;
  supplierId: string;
  supplierSku: string;
  name: string;
  description?: string;
  price: number; // cents
  imageUrl?: string;
  inStock: boolean;
  createdAt: Date;
  updatedAt: Date;
}