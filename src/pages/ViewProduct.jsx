import React, {useEffect,useState} from "react";
import {Link,useParams} from "react-router-dom";
import {getProductAPI} from "../services/apiService";
function ViewProduct() {
    const { id } =
    useParams();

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

          console.log(error);

        } finally {

          setLoading(false);

        }

      };

    getProduct();

  }, [id]);


  if (loading) {

    return (
      <div className="container my-5 text-center">
        <h3>
          Loading...
        </h3>
      </div>
    );

  }


  if (!product) {

    return (
      <div className="container my-5">
        <h3>
          Product not found
        </h3>
      </div>
    );

  }
  return (
    <div className="container my-5">

      <Link
        to="/products"
        className="text-decoration-none"
      >
        ← Back to Products
      </Link>


      <div className="row mt-4 shadow p-4 rounded">

        <div className="col-lg-5">

          <img
            src={product.image}
            alt={product.name}
            className="img-fluid rounded"
            style={{
              height: "400px",
              width: "100%",
              objectFit: "cover"
            }}
          />

        </div>


        <div className="col-lg-7 p-4">

          <h1>
            {product.name}
          </h1>

          <hr />

          <p>
            <strong>
              Category:
            </strong>{" "}
            {product.category}
          </p>

          <p>
            <strong>
              Price:
            </strong>{" "}
            ₹{product.price}
          </p>

          <p>
            <strong>
              Stock:
            </strong>{" "}
            {product.stock}
          </p>

          <p>
            <strong>
              Rating:
            </strong>{" "}
            ⭐ {product.rating}
          </p>

          <p>
            <strong>
              Sales:
            </strong>{" "}
            {product.sales}
          </p>


          <Link
            to={`/products/edit/${product.id}`}
            className="btn text-light"
            style={{
              backgroundColor:
                "#755846"
            }}
          >
            Edit Product
          </Link>

        </div>

      </div>

    </div>
  )
}

export default ViewProduct