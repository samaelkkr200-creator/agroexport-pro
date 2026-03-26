import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Inquiry {
    name: string;
    email: string;
    company: string;
    message: string;
    timestamp: bigint;
}
export interface Product {
    name: string;
    description: string;
    category: ProductCategory;
}
export enum ProductCategory {
    spice = "spice",
    grain = "grain",
    pulse = "pulse"
}
export interface backendInterface {
    getAllInquiries(): Promise<Array<Inquiry>>;
    getAllProducts(): Promise<Array<Product>>;
    getInquiryCount(): Promise<bigint>;
    submitInquiry(name: string, email: string, company: string, message: string): Promise<void>;
}
