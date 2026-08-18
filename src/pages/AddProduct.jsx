import React from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import {addProductAPI} from "../services/apiService";
import { toast } from "react-toastify";
function AddProduct() {
    const navigate =
    useNavigate();


  const handleAddProduct =
    async (product) => {

      try {

        const response =
          await addProductAPI(
            product
          );

        if (response.status === 201) {

          toast.success(
            "Product added successfully"
          );

          navigate(
            "/products"
          );

        }

      } catch (error) {

        toast.error(
          "Failed to add product"
        );

      }

    };

  return (
    <div className="container my-5">

      <h1 className="mb-2">
        Add Product
      </h1>

      <p className="mb-4">
        Add a new product to your store.
      </p>

      <ProductForm
        onSubmit={
          handleAddProduct
        }
      />

    </div>
  )
}

export default AddProduct