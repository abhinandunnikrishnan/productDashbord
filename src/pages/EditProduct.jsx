import React, {useEffect,useState} from "react";
import {useNavigate,useParams} from "react-router-dom";
import ProductForm from "../components/ProductForm";
import {getProductAPI,editProductAPI} from "../services/apiService";
import { toast } from "react-toastify";
function EditProduct() {
    const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [product, setProduct] =
    useState(null);

  const [loading, setLoading] =
    useState(true);


  useEffect(() => {

    const getProduct =
      async () => {

        try {

          const response =
            await getProductAPI(id);

          if (
            response.status === 200
          ) {

            setProduct(
              response.data
            );

          }

        } catch (error) {

          toast.error(
            "Product not found"
          );

        } finally {

          setLoading(false);

        }

      };

    getProduct();

  }, [id]);


  const handleUpdate =
    async (updatedProduct) => {

      try {

        const response =
          await editProductAPI(
            id,
            updatedProduct
          );

        if (
          response.status === 200
        ) {

          toast.success(
            "Product updated successfully"
          );

          navigate(
            "/products"
          );

        }

      } catch (error) {

        toast.error(
          "Failed to update product"
        );

      }

    };


  if (loading) {

    return (
      <div className="container my-5 text-center">
        <h3>
          Loading...
        </h3>
      </div>
    );

  }
  return (
    <div className="container my-5">

      <h1>
        Edit Product
      </h1>

      <p className="mb-4">
        Update product information.
      </p>

      {product && (

        <ProductForm
          initialData={product}
          onSubmit={
            handleUpdate
          }
        />

      )}

    </div>
  )
}

export default EditProduct