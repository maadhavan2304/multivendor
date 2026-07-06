import api from "./api";

// Get vendor products
export const getVendorProducts = () => {
    return api.get("/products/list");
};

// Create product
export const createProduct = (data) => {
    return api.post("/products/", data);
};

// Update product
export const updateProduct = (productId, data) => {
    return api.put(`/products/${productId}`, data);
};

// Delete product
export const deleteProduct = (productId) => {
    return api.delete(`/products/${productId}`);
};

export const getVendorOrders = () => {
    return api.get("/vendor/orders");
};