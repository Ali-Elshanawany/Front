export interface  ProductDto {
  id: number;
  name: string;
  productCode: string;
  imageData: Uint8Array;
  category: string;
  minQuantity: number;
  stock: number;
  discountRate: number;
  price: number;
}

