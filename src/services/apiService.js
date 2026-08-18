import axiosService from "../api/axiosService";

// GET ALL PRODUCTS
export const getAllProductsAPI = async () => {
  return await axiosService("GET", "/products", {});
};

// GET SINGLE PRODUCT
export const getProductAPI = async (productId) => {
  return await axiosService(
    "GET",
    `/products/${productId}`,
    {}
  );
};

// ADD PRODUCT
export const addProductAPI = async (productDetails) => {
  return await axiosService(
    "POST",
    "/products",
    productDetails
  );
};

// EDIT PRODUCT
export const editProductAPI = async (
  productId,
  productDetails
) => {
  return await axiosService(
    "PUT",
    `/products/${productId}`,
    productDetails
  );
};

// DELETE PRODUCT
export const deleteProductAPI = async (productId) => {
  return await axiosService(
    "DELETE",
    `/products/${productId}`,
    {}
  );
};

// GET ALL ORDERS
export const getAllOrdersAPI = async () => {
  return await axiosService("GET", "/orders", {});
};

// GET SINGLE ORDER
export const getOrderAPI = async (orderId) => {
  return await axiosService(
    "GET",
    `/orders/${orderId}`,
    {}
  );
};